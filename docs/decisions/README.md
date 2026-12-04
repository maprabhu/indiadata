# Architecture Decision Records

> ADRs are recorded below. `AGENTS.md` outranks any ADR, and a `proposed` ADR is not
> binding until accepted.

**Status:** Two ADRs recorded; the Phase 2 ADR is accepted for implementation with a
tracked abuse-risk follow-up.

An ADR records one decision: the context that forced it, the options considered, the choice, and
the consequences. ADRs rank below `AGENTS.md` (`AGENTS.md` §1) and above the descriptive docs
(`docs/ARCHITECTURE.md`, `docs/TESTING.md`, and similar).

## Purpose

- Make decisions reviewable instead of implicit.
- Preserve the reasoning, not just the outcome, so a later agent does not silently reverse it.
- Give reviewers a place to challenge a decision before it hardens into code.
- Keep the project's real constraints (no permanent data store, server-side-only keys, no
  unrestricted proxy) traceable to a recorded rationale.

## When to write one

Write an ADR when a decision:

- Is hard or expensive to reverse (storage, caching, hosting, auth).
- Chooses between credible alternatives (test runner, charting approach, catalogue format).
- Adds a dependency with meaningful footprint or risk.
- Defines a boundary others build against (client/server split, API response shape).
- Changes or departs from a rule in `AGENTS.md` — these also need project-owner approval.
- Would otherwise be re-litigated because its reasoning is undocumented.

Do not write one for routine implementation detail, naming preferences, or anything already fixed
by `AGENTS.md`. Small reversible choices belong in code comments or the pull request.

## Status values

| Status | Meaning |
| --- | --- |
| `proposed` | Written, under review. Not binding. |
| `accepted` | Approved and in effect. Code and docs must follow it. |
| `superseded` | Replaced by a later ADR; kept for history and names its successor. |
| `rejected` | Considered and declined; kept so the option is not silently revived. |

Accepted ADRs are not edited to change their decision. Write a new ADR that supersedes the old one,
and update the old ADR's status and `Superseded by` field.

## File naming

```text
docs/decisions/NNNN-short-title.md
```

`NNNN` is zero-padded, sequential, four digits (`0001`, `0002`). `short-title` is a few lowercase
words joined by hyphens. One decision per file; never reuse or renumber an ID. The next number is
one higher than the highest existing file, whatever its status.

Illustrating the pattern only — these files do not exist: `0001-server-side-ogd-access.md`,
`0002-catalogue-format.md`.

## ADR template

```markdown
# NNNN — Short decision title

- **Status:** proposed
- **Date:** YYYY-MM-DD
- **Deciders:** (roles, not personal names)
- **Supersedes:** (ADR id, or "none")
- **Superseded by:** (ADR id, or "none")

## Context

What situation forces a decision? Constraints from AGENTS.md, the data source, the
stack, or the current phase. State facts; do not argue yet.

## Options considered

1. **Option A** — description. Pros: … Cons: …
2. **Option B** — description. Pros: … Cons: …

## Decision

The chosen option in one or two sentences, active voice.

## Consequences

What becomes easier, what becomes harder, what must now be maintained. Include risks,
follow-ups, and anything this decision rules out.

## Compliance notes

How this interacts with AGENTS.md — security (§6), data integrity (§4), data
architecture (§5), stage gates (§12). State "none" if genuinely unaffected.

## References

Source documentation, related ADRs, or the task that prompted this.
```

## Index

| ADR | Title | Status | Date |
| --- | --- | --- | --- |
| [0001](0001-phase-1-frontend-stack.md) | Phase 1 frontend stack and dependencies | accepted | 2026-11-28 |
| [0002](0002-phase-2-ogd-integration.md) | Phase 2 server-side OGD integration | accepted (implementation) | 2026-12-04 |

Update this table when an ADR is added and when its status changes.

## Process

1. Draft as `proposed` and open for review.
2. Review the reasoning, not only the conclusion; a well-argued rejected option is useful.
3. `security-reviewer` reviews any ADR touching secrets, upstream access, caching, or storage.
4. The Orchestrator accepts, rejects, or returns it. Changes to `AGENTS.md` rules also need
   project-owner approval.
5. On acceptance, update this index and any affected documentation in the same change.
6. Implementation begins only after the ADR is `accepted`.

ADRs are owned by the Orchestrator (`AGENTS.md` §8.2). Other agents may propose one; they do not
merge one unilaterally.
