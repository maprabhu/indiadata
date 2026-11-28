---
description: Execute an approved plan, integrate changes, and verify the result.
agent: orchestrator
subagent: false
---

Implement the approved plan for:

$ARGUMENTS

## Required process

1. Read `AGENTS.md` and the approved plan.
2. If there is no approved plan for a complex task, stop and run `/plan` first.
3. Confirm scope and file ownership; assign independent work to specialist agents.
4. Fix interfaces and contracts before parallel frontend/backend work.
5. Integrate changes and resolve conflicts.
6. Run type checks, lint, and relevant tests; record the actual output.
7. Review for security, data integrity, and scope violations.
8. Update `docs/TASKS.md` and any affected documentation.

## Rules

- No fabricated data, endpoints, or results.
- No unapproved phase work.
- No secrets in code, logs, or documentation.
- Do not mark work complete until verification is done.

## Output

Changed files, implementation notes, verification commands and results, remaining
work, and risks.
