# Source and adaptation record

## Upstream

| Item | Value |
| --- | --- |
| Skill | `playwright-best-practices` |
| Repository | `currents-dev/playwright-best-practices-skill` |
| Path | `playwright-best-practices` |
| URL | <https://github.com/currents-dev/playwright-best-practices-skill> |
| Registry page | <https://www.skills.sh/currents-dev/playwright-best-practices-skill/playwright-best-practices> |
| Retrieved | 2026-11-28 |
| Commit | `0b75b5835a87de1fdd202ba965f3bc5a27738fdf` |
| Licence | MIT (full text in `LICENSE.md`) |
| Security audits | Gen Agent Trust Hub, Socket, Snyk - all passed at review time |

## Contents installed

- `SKILL.md` (adapted, see below)
- 59 Markdown reference files across `advanced/`, `architecture/`, `browser-apis/`,
  `core/`, `debugging/`, `frameworks/`, `infrastructure-ci-cd/`, and
  `testing-patterns/`
- `LICENSE.md` (upstream, unmodified)

All files are Markdown. No scripts, binaries, network calls, or install steps.

## Review performed

- Full `SKILL.md` read and reviewed; reference structure inspected.
- Prompt-injection scan for "ignore previous instructions", system-prompt references,
  exfiltration, and destructive shell commands: no matches.
- Licence verified as MIT and retained unmodified.

## Changes made for IndiaData

1. Renamed the skill to `playwright-testing` to match the planned slot in
   `docs/AGENT-WORKFLOW.md`.
2. Rewrote the frontmatter `name` and `description` for the IndiaData context.
3. Added an "IndiaData rules" block at the top of `SKILL.md` that overrides the
   upstream guidance where they conflict. It requires:
   - deterministic, offline tests with mocked network - never live OGD calls;
   - committed fixtures, with synthetic data clearly labelled;
   - no assertion that a fabricated value is a real statistic;
   - explicit coverage of missing / suppressed / not-applicable / not-loaded states
     (missing is not zero);
   - assertions that provenance and original units are visible;
   - assertions for the independence note and no official-affiliation signals;
   - accessibility checks (axe-core, keyboard, focus) at WCAG 2.2 AA;
   - no secrets in tests, traces, screenshots, or reports;
   - server-only boundary checks where relevant;
   - reporting only executed results, distinguishing written from executed.
4. Left the 59 upstream reference files intact so their Playwright mechanics remain
   available.

The upstream MIT licence and copyright notice are preserved in `LICENSE.md`.
