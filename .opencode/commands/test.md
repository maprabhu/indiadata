---
description: Identify and run relevant tests, then report actual results and coverage limits.
agent: qa
subagent: false
---

Test the following for IndiaData:

$ARGUMENTS

## Required process

1. Read `AGENTS.md`, `docs/TESTING.md`, and the relevant contract.
2. Identify the affected behaviour and the smallest sufficient test set.
3. Run existing tests first; add tests only for uncovered risk.
4. Use Playwright for browser flows; use Playwright MCP (configured) for
   agent-driven exploration and evidence, not as a substitute for committed tests.
5. Check error, empty, loading, and missing-data states.
6. Check responsive and accessibility basics where UI is involved.
7. Record exact commands, environment, and results.

## Rules

- Distinguish tests actually executed from tests merely written.
- Never report a pass without observed output.
- Do not use live OGD calls in default CI; use labelled fixtures.
- Do not change product code to force a pass; report the defect.

## Output

Test scope, commands run, results (pass/fail/skip), failures with evidence, coverage
limitations, and recommended follow-ups.
