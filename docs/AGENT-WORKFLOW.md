# IndiaData — Agent Workflow

> **Operating model in use from Phase 1 onward.**
> Phase 1 frontend work is implemented and awaiting owner acceptance; no other phase has
> started. This document describes how agents divide, coordinate, review, and report work
> once a phase is explicitly authorized. `AGENTS.md` is canonical and may never be relaxed
> here, especially its security (§6) and data-integrity (§4) rules.

**Status:** Phase 1 implemented, acceptance pending; Phase 2 implemented and verified
for one `verified-api` resource; later phases not started.

---

## 1. Workflow overview

```text
  Project owner ── authorizes phase · approves plans · resolves escalations
        │ authorization + goal
        ▼
  ORCHESTRATOR ── scope · plan · contracts · assign · integrate · verify
        │
        ├──► frontend ────────┐
        ├──► backend ─────────┤  contracts frozen before parallel work
        ├──► data-discovery ──┤
        └──► qa ──────────────┘
                              │ work reported
                              ▼
                 security-reviewer  (independent, read-only)
                              │ findings + verdict
                              ▼
                 ORCHESTRATOR ── verify · gate decision · report
```

A task moves **assigned → in progress → reported → reviewed → verified → closed**, or to **blocked**
with a stated reason. Nothing jumps from "reported" to "closed".

## 2. Orchestrator

Accountable for the whole result, not just coordination.

- Turn an authorized goal into scoped, non-overlapping tasks.
- Freeze interfaces and data contracts **before** parallel work starts, and assign each task to
  exactly one owning agent.
- Own shared files: root config, `package.json`, lockfiles, `AGENTS.md`, `opencode.json`, `.env*`.
- Integrate completed work and verify it personally against the approved plan.
- Decide when a phase gate is met, keep `docs/TASKS.md` and the ADR index current, and escalate
  anything beyond its authority.
- Reject unverified claims, unlabelled demo data, and unexplained scope growth, and never quietly
  implement another agent's area — reassign or escalate instead.

## 3. Agent responsibilities

| Agent | Owns the "what" | Must not |
| --- | --- | --- |
| `orchestrator` | Planning, contracts, assignment, integration, verification, gates | Bypass a gate or fabricate verification |
| `frontend` | Pages, components, layout, accessibility, chart and map UI | Call OGD or hold a key; edit `src/app/api/**` |
| `backend` | Route Handlers, OGD adapter, validation, server libs, types, config | Build an unrestricted proxy; log secrets; leak upstream detail |
| `data-discovery` | Dataset research, endpoint verification, catalogue metadata | Mark a dataset verified without evidence; invent fields or IDs |
| `qa` | Unit, integration, and E2E tests; regression; accessibility checks | Claim a pass without running; edit product code to force a pass |
| `security-reviewer` | Independent security, quality, and data-integrity review | Edit code; approve its own fixes |

- **frontend** — accessible, responsive UI from the approved design; renders only backend-supplied
  data; shows provenance, units, and missing-value states; charts and maps get text alternatives and
  keyboard paths.
- **backend** — narrow, allow-listed handlers; key server-side only with `api-key` redacted from logs
  and errors; input validated and upstream surprises failing closed; no permanent record store.
- **data-discovery** — verifies endpoints and shapes against the source before recording; captures
  provenance (name, URL, dataset/resource ID, retrieval timestamp, licence, units, coverage,
  limitations); labels partial or estimated data; provides verified sample responses to `qa` for
  fixtures, without exposing keys.
- **qa** — owns the suites and `docs/TESTING.md`; enforces executed-vs-written (`docs/TESTING.md`
  §14); reports skipped and unrun suites; escalates integrity gaps rather than encoding bugs.
- **security-reviewer** — reviews secret exposure, open-proxy patterns, unvalidated input, injection
  via untrusted content, fabricated values, coerced zeros, lost units, and missing attribution;
  reports evidence and never patches; a blocking finding stops the gate.

## 4. Task assignment

A task is assignable only with: one owning agent; a scope and explicit out-of-scope list; named
inputs (docs, contracts, fixtures); observable acceptance criteria; and a stated verification
method.

```text
Task ID · Owner · Goal
In scope:                 Out of scope:
Inputs (docs, contracts):
Acceptance criteria:      Verification method:
Dependencies / blockers:
```

Tasks without acceptance criteria go back to the Orchestrator, not to a guess.

## 5. Parallel task boundaries

Parallel only across **disjoint file sets** and **settled contracts**.

| Safe in parallel | Not safe in parallel |
| --- | --- |
| `frontend` on `src/components/**` while `backend` works in `src/lib/**`, once the response shape is frozen in `docs/API-CONTRACTS.md` | Two agents on one file, or code and its test edited in conflicting ways |
| `data-discovery` verifying a dataset while `qa` tests existing formatters | Frontend and backend against an interface still being designed |

Rule: **freeze the contract, then parallelize.** Shared config, `package.json`, and `.env*` stay
with the Orchestrator; if a contract changes mid-flight, pause dependents.

## 6. Coordination

One writer per file at a time; announce intent before touching a boundary file. Contracts are written
down, never agreed verbally, and cross-agent questions go through the Orchestrator. Disagreement
becomes an ADR proposal, not two implementations; blockers are raised immediately, and out-of-scope
work is reported rather than done.

## 7. File ownership

Mirrors `AGENTS.md` §8.2. If the two disagree, `AGENTS.md` wins.

| Agent | Role | Owns (write) |
| --- | --- | --- |
| `orchestrator` | Architecture, planning, coordination, integration, verification | `AGENTS.md`, `opencode.json`, `docs/PROJECT.md`, `docs/ROADMAP.md`, `docs/AGENT-WORKFLOW.md`, `docs/TASKS.md`, `docs/decisions/**`, root config files |
| `frontend` | UI, components, layout, accessibility, visualization UI | `src/app/**` (except `src/app/api/**`), `src/components/**`, `public/**`, `docs/UI-DESIGN.md` |
| `backend` | Route Handlers, OGD integration, validation, server libs | `src/app/api/**`, `src/lib/**`, `src/types/**`, `src/config/**`, `tests/unit/server/**`, `docs/API-CONTRACTS.md` |
| `data-discovery` | Dataset research, verification, catalogue metadata | `docs/DATA-DISCOVERY.md`, `scripts/discover/**`, catalogue data files |
| `qa` | Tests, E2E, regression, accessibility checks | `tests/**` (except `tests/unit/server/**`), `e2e/**`, `docs/TESTING.md` |
| `security-reviewer` | Independent security, quality, and data-integrity review | Read-only by default; reports findings, does not edit code |

Initial versions of all documentation were created by the Orchestrator during Stage 1; ongoing
ownership follows the table above. Shared files (root config, `package.json`, lockfiles,
`AGENTS.md`, `opencode.json`, `.env*`) belong to the Orchestrator; others propose changes through it.

## 8. Review process

1. **Self-check** — author confirms scope, docs, and that any test claim was actually run.
2. **Ownership check** — only owned files changed, diff focused.
3. **Technical review** — the adjacent agent reviews the contract boundary where relevant.
4. **Independent review** — `security-reviewer`; mandatory for security, data, or architecture changes.
5. **Verification and gate** — Orchestrator reproduces the claim, then accepts, returns, or escalates.

Findings are **blocking**, **should-fix**, or **note**. An author cannot waive a blocking finding.

## 9. Testing in the workflow

Authors test behaviour they change; `qa` owns suite structure and quality and runs the suite,
reporting observed results only. No agent writes "tests pass" without quoting the run, and a suite
that cannot run is reported as a limitation. Changes touching values, units, or provenance require
data-integrity assertions (`docs/TESTING.md`).

## 10. Handoff and report template

Every task ends with this block, which is the handoff to the Orchestrator.

```text
Task:
Owner:
Status: done | blocked | partial

Summary:
Changed files:          (exact paths; nothing else touched)
Verification performed: (commands run / reviews / manual checks)
Verification results:   (observed output, including failures)
Not verified:           (what was not run, and why)

Assumptions:
Risks / follow-ups:
Blockers:               (specific decision or input needed)
Suggested next task:
```

`Status: done` requires every acceptance criterion to have been observed met. `Not verified` is
mandatory whenever anything was skipped — a blank field implies verification happened. File lists are
exact; "minor changes elsewhere" is a reporting failure.

## 11. Conflict prevention

| Risk | Prevention |
| --- | --- |
| Two agents on one file | One-writer rule; announce boundary edits |
| Contract drift | Freeze interfaces in docs before parallel work; re-sync on change |
| Duplicate work | Orchestrator checks `docs/TASKS.md` before assigning |
| Competing architecture | Becomes an ADR proposal, decided by Orchestrator/owner |
| Silent scope growth | Out-of-scope list per task; extra work is reported, not done |
| Overlapping skills | Check `.opencode/skills/` for overlap before adding one |
| Stale branches | Small focused diffs; resync before resuming paused work |

## 12. Phase gates

From `AGENTS.md` §12; only the project owner may waive one.

- **Stage 1 (complete, pending owner review):** foundation — docs, structure, configuration, two reviewed skills (`frontend-design`, `playwright-testing`), and Playwright MCP as agent tooling.
- **Phase 1 (implemented, acceptance pending):** frontend foundation and UI only. No OGD API integration, real dataset, or database exists.
- **Phases 2–10:** Phase 2 is implemented and verified for one `verified-api` resource;
  Phases 3–10 are not started. Each requires explicit authorization and an approved
  plan.
- **Phases 1–10:** per `docs/ROADMAP.md`; each starts only after explicit authorization and an approved plan.

A gate passes only when: an approved plan exists and scope was respected; the definition of done
(`AGENTS.md` §11) is met item by item; data integrity is reviewed; security review has no blocking
findings; existing tests were executed and results quoted, with gaps stated; docs and the ADR index
are updated; and the Orchestrator has verified the result. Requests that would cross a gate are
escalated and paused, never absorbed.

## 13. Skills integration

Skills live in `.opencode/skills/<skill-id>/SKILL.md` and rank below `AGENTS.md`. A skill adds
detail; it may never override security, data-integrity, or scope rules.

**Two skills are active** and were reviewed, security-audited, and approved by the project
owner. The other four remain placeholders — directories without `SKILL.md` — and must not be
registered until they pass the same process.

| Directory | Status | Purpose |
| --- | --- | --- |
| `frontend-design` | **Active** | Adapted from `anthropics/skills` (Apache-2.0). Craft guidance for typography, layout, hierarchy, motion, and interface copy, constrained by `docs/UI-DESIGN.md` and the data-integrity rules. See `SOURCE.md`. |
| `playwright-testing` | **Active** | Adapted from `currents-dev/playwright-best-practices-skill` (MIT). Playwright guidance with IndiaData rules: offline fixtures, no live OGD calls, missing ≠ zero, provenance and unit assertions, executed-vs-written reporting. See `SOURCE.md`. |
| `ogd-api-integration` | Placeholder | OGD API conventions: resource and field access, pagination, rate limits, error handling, server-side key handling. Hardening added: Preview isolation via `OGD_ALLOW_PREVIEW_KEY`, pagination boundary at `MAX_OFFSET = 5000`, prepared Vercel WAF rule, Edge runtime deprecation tracked. |
| `data-discovery` | Placeholder | Structured dataset research: endpoint checks, metadata capture, provenance recording, catalogue entry format |
| `data-visualization` | Placeholder | ECharts and Leaflet practice: encodings, missing values, axis and unit honesty, accessibility |
| `india-data-quality` | Placeholder | Indian statistical context: lakh/crore, fiscal vs calendar years, state/UT and district changes, comparability warnings |

For each remaining placeholder, per `AGENTS.md` §9: review source and contents, check OpenCode
compatibility, assess security and prompt-injection risk, check for overlap, adapt to IndiaData, and
get explicit approval before writing `SKILL.md`. A skill may never override `AGENTS.md`; the
adaptation notes in each `SOURCE.md` record what changed from upstream.

## 14. Escalation

To the Orchestrator: an ambiguous contract, a task crossing its scope, a blocker needing a decision,
or a security/integrity concern. To the project owner: crossing a stage gate, a needed architectural
decision, a blocking finding unresolvable within the phase, or two approved documents in conflict.
Escalation states the situation, the options, and a recommendation — never a guess acted on silently.
