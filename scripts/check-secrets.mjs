#!/usr/bin/env node
/**
 * Zero-dependency secret check for IndiaData.
 *
 * Fails when:
 *  - an environment file other than `.env.example` is tracked;
 *  - a tracked file contains a non-empty secret assignment;
 *  - Git history contains a non-empty `OGD_API_KEY` or
 *    `DATA_GOV_IN_API_KEY` assignment;
 *  - `.gitignore` no longer excludes `.env` and `.env.*`;
 *  - `.env.example` contains a value instead of an empty placeholder.
 *
 * It never prints a secret value. Run with `npm run check:secrets`.
 */
import { execFileSync } from "node:child_process";
import {
  existsSync,
  readFileSync,
  readdirSync,
  statSync,
} from "node:fs";
import { join } from "node:path";

const MAX_FILE_BYTES = 1_000_000;
const SECRET_NAME =
  /(?:^|_)(?:SECRET|TOKEN|PASSWORD|PRIVATE_KEY|API_KEY)(?:_|$)/i;
const ASSIGNMENT =
  /^\s*(?:export\s+)?([A-Z0-9_]*(?:SECRET|TOKEN|PASSWORD|PRIVATE_KEY|API_KEY)[A-Z0-9_]*)\s*=\s*(.*)$/;
const PLACEHOLDER =
  /^(?:\.{3}|<[^>]*>|your[-_ ]|example|placeholder|changeme|replace[-_ ]|xxx|\$\{)/i;
const STRONG_SECRET_PREFIX = /^(?:sk[-_]|ghp_|github_pat_|xox[baprs]-|AKIA|AIza|eyJ)/;
const MIN_GENERIC_SECRET_LENGTH = 20;

const failures = [];

function git(args, options = {}) {
  return execFileSync("git", args, {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    ...options,
  });
}

function fail(message) {
  failures.push(message);
}

function isPlaceholder(value) {
  const v = value.replace(/^["']|["']$/g, "").split(/\s+#/)[0].trim();
  return v.length === 0 || PLACEHOLDER.test(v);
}

// 1. No environment file other than `.env.example` may be tracked.
// Include untracked, non-ignored files so a new file cannot hide a secret
// before its first commit.
const tracked = git([
  "ls-files",
  "-z",
  "--cached",
  "--others",
  "--exclude-standard",
])
  .split("\0")
  .filter(Boolean);
for (const file of tracked) {
  if (/(^|\/)\.env(?:\.|$)/.test(file) && file !== ".env.example") {
    fail(`tracked environment file: ${file}`);
  }
}

// 2. No tracked file may contain a non-empty secret assignment.
for (const file of tracked) {
  let stat;
  try {
    stat = statSync(file);
  } catch {
    continue;
  }
  if (!stat.isFile() || stat.size > MAX_FILE_BYTES) continue;

  let text;
  try {
    text = readFileSync(file, "utf8");
  } catch {
    continue;
  }
  if (text.includes("\u0000")) continue;

  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i += 1) {
    const urlMatch = lines[i].match(/[?&]api-key=([^&\s"']+)/i);
    if (urlMatch) {
      const value = urlMatch[1].trim();
      if (
        value.length >= MIN_GENERIC_SECRET_LENGTH &&
        !isPlaceholder(value)
      ) {
        fail(`key-bearing URL: ${file}:${i + 1}`);
      }
    }

    const match = lines[i].match(ASSIGNMENT);
    if (!match || !SECRET_NAME.test(match[1])) continue;
    const value = match[2]
      .replace(/^["']|["']$/g, "")
      .split(/\s+#/)[0]
      .trim();
    if (value.length === 0 || PLACEHOLDER.test(value)) continue;
    // Short example values are common in documentation. The project key is
    // always checked; other names must look like a real credential.
    const isProjectKey = /^(?:OGD_API_KEY|DATA_GOV_IN_API_KEY)$/i.test(
      match[1],
    );
    if (
      !isProjectKey &&
      value.length < MIN_GENERIC_SECRET_LENGTH &&
      !STRONG_SECRET_PREFIX.test(value)
    ) {
      continue;
    }
    fail(`non-empty secret assignment: ${file}:${i + 1}`);
  }
}

// 3. Git history must not contain a populated OGD key or a committed key URL.
const commits = git(["rev-list", "--all"]).split(/\r?\n/).filter(Boolean);
for (const commit of commits) {
  let output;
  try {
    output = git([
      "grep",
      "-I",
      "-l",
      "-E",
      "(^[[:space:]]*(export[[:space:]]+)?(OGD_API_KEY|DATA_GOV_IN_API_KEY)[[:space:]]*=[[:space:]]*[^[:space:]])|([?&]api-key=[^&[:space:]\"']+)",
      commit,
      "--",
    ]);
  } catch (error) {
    if (error.status === 1) continue; // no match
    throw error;
  }
  for (const line of output.split(/\r?\n/).filter(Boolean)) {
    fail(`history contains key material: ${line}`);
  }
}

// 4. `.gitignore` must keep env files out of Git.
if (!existsSync(".gitignore")) {
  fail("missing .gitignore");
} else {
  const rules = readFileSync(".gitignore", "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim());
  for (const rule of [".env", ".env.*"]) {
    if (!rules.includes(rule)) fail(`.gitignore is missing the rule: ${rule}`);
  }
  if (!rules.includes("!.env.example")) {
    fail(".gitignore must re-include .env.example");
  }
}

// 5. `.env.example` must contain only the empty project key placeholder.
if (!existsSync(".env.example")) {
  fail("missing .env.example");
} else {
  const example = readFileSync(".env.example", "utf8");
  const active = example
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith("#"));
  if (
    active.length !== 1 ||
    !/^DATA_GOV_IN_API_KEY\s*=/.test(active[0] ?? "")
  ) {
    fail(
      ".env.example must contain only the DATA_GOV_IN_API_KEY= placeholder",
    );
  } else if (!isPlaceholder(active[0].split("=").slice(1).join("="))) {
    fail(".env.example must not contain a DATA_GOV_IN_API_KEY value");
  }
}

// 6. The client bundle must never contain the server key name or the upstream
//    api-key parameter. The check is skipped when no build output exists.
function scanClientDirectory(directory) {
  if (!existsSync(directory)) return;
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      scanClientDirectory(path);
      continue;
    }
    if (!entry.isFile()) continue;
    let stat;
    try {
      stat = statSync(path);
    } catch {
      continue;
    }
    if (stat.size > MAX_FILE_BYTES) continue;
    let text;
    try {
      text = readFileSync(path, "utf8");
    } catch {
      continue;
    }
    if (text.includes("\u0000")) continue;
    if (
      text.includes("DATA_GOV_IN_API_KEY") ||
      text.includes("NEXT_PUBLIC_DATA_GOV_IN_API_KEY") ||
      /[?&]api-key=/.test(text)
    ) {
      fail(`client bundle contains key material or the upstream param: ${path}`);
    }
  }
}

scanClientDirectory(".next/static");
scanClientDirectory("public");

if (failures.length > 0) {
  console.error("Secret check failed:");
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(`Secret check passed (${tracked.length} tracked files scanned).`);
