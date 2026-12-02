# 0001 — Phase 1 frontend stack and dependencies

- **Status:** accepted
- **Date:** 2026-11-28
- **Deciders:** Orchestrator, project owner
- **Supersedes:** none
- **Superseded by:** none

## Context

Phase 1 requires a working Next.js App Router application with TypeScript strict mode,
Tailwind CSS, a design system, reusable components, route shells, demo-only data, and
Playwright tests. The repository currently has no `package.json` and no installed
dependencies. `AGENTS.md` §7 says to avoid unnecessary dependencies and to record
meaningful ones; `docs/ARCHITECTURE.md` fixes the intended stack.

The project owner explicitly authorized Phase 1 and named the stack: Next.js, React,
TypeScript, App Router, Tailwind, Apache ECharts, Leaflet if justified, Playwright Test,
and Playwright MCP where available.

## Options considered

1. **Next.js 16 + React 19 + Tailwind 4 + ECharts 6 + Playwright Test** — current stable
   releases; CSS-first Tailwind config; ECharts imported through `echarts/core` to keep
   the client bundle smaller. Pros: matches the intended stack, minimal dependency count,
   no chart wrapper package. Cons: newest majors, so some tooling may need adjustment.
2. **Older pinned majors (Next 14/15, Tailwind 3, TypeScript 5.4)** — more familiar.
   Pros: well-trodden. Cons: unnecessary downgrade with no project constraint requiring
   it, and extra migration work later.
3. **Add `echarts-for-react`, `clsx`, `lucide-react`, and Leaflet now** — Pros: less
   hand-written glue. Cons: four extra dependencies with no Phase 1 need; Leaflet requires
   verified boundary data that does not exist yet.

## Decision

Use option 1. Phase 1 installs exactly: `next`, `react`, `react-dom`, `echarts`;
development: `typescript`, `@types/node`, `@types/react`, `@types/react-dom`,
`tailwindcss`, `@tailwindcss/postcss`, `eslint`, `eslint-config-next`, `@playwright/test`.

No `clsx` (a four-line `cn` helper suffices), no chart wrapper (direct ECharts with a
`ResizeObserver`), no icon package (inline SVGs), and no Leaflet in Phase 1. The map
section is a clearly labelled preview; a real map waits for verified boundary data and an
approved Phase 5 decision.

## Consequences

- Fewer dependencies to audit, and no duplicate libraries for one purpose.
- ECharts is loaded client-side only and tree-shaken via `echarts/core`.
- Tailwind 4 uses `@theme` in `globals.css` instead of `tailwind.config.ts`.
- The map preview is honest about not being interactive yet; Phase 5 must revisit it.
- Dependency versions are pinned in `package.json`; upgrades need a review.

## Compliance notes

- `AGENTS.md` §5: no database, no fetched-record storage; demo data is static and labelled.
- `AGENTS.md` §6: no secrets, no upstream calls, no client-exposed keys.
- `AGENTS.md` §4: demo data is visibly labelled and never presented as a real statistic.
- `AGENTS.md` §12: Phase 1 only; no API integration or Phase 2 work.
- `docs/ARCHITECTURE.md` §2: stack matches the proposed architecture.

## References

- `docs/ROADMAP.md` §4 (Phase 1)
- `docs/ARCHITECTURE.md` §2, §11
- `docs/UI-DESIGN.md`
- `docs/TESTING.md`
