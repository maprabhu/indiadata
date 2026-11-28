---
description: Analyze a request and produce a scoped implementation plan without writing code.
agent: orchestrator
subagent: false
---

Plan the following request for IndiaData:

$ARGUMENTS

## Required process

1. Read `AGENTS.md`, `docs/TASKS.md`, `docs/ROADMAP.md`, and the documentation
   relevant to the request.
2. Inspect the current repository state.
3. Confirm the request is authorized for the current stage.
4. Restate the goal and define in-scope and out-of-scope work.
5. Identify affected files, owners, and interfaces or contracts to fix first.
6. Break the work into ordered steps with dependencies.
7. Define acceptance criteria and the exact verification commands.
8. Identify risks, unknowns, and decisions needed.

## Rules

- Do not implement or edit files in this command.
- Do not invent data, endpoints, or requirements.
- Do not approve phase work that has not been authorized.
- If the request is ambiguous, list the questions before planning.

## Output

Plan with sections: Goal, Scope, Contracts, Steps, Owners, Acceptance criteria,
Verification, Risks, Open questions.
