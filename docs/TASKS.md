# TASKS — IndiaData

Live task tracker. Update status only after the work is actually done and verified.

**Legend:** `[ ]` pending · `[~]` in progress · `[x]` done and verified · `[!]` blocked
**Last updated:** 2026-11-29
**Current stage:** Stage 1 — foundation complete, pending owner review. Phase 1 — frontend foundation implemented and verified.

---

## Stage 1 — Project foundation

| # | Task | Status | Notes |
| --- | --- | --- | --- |
| F1 | Inspect environment and preserve existing work | `[x]` | No existing IndiaData project found |
| F2 | Create directory structure | `[x]` | Application folders contain placeholders only |
| F3 | Write root `AGENTS.md` rules | `[x]` | Canonical rules |
| F4 | Create six agent definitions | `[x]` | V2 Markdown agents |
| F5 | Create four project commands | `[x]` | `/plan`, `/implement`, `/review`, `/test` |
| F6 | Prepare six skill directories | `[x]` | Two active (`frontend-design`, `playwright-testing`); four placeholders |
| F7 | Write core documentation | `[x]` | Written and reviewed for consistency |
| F8 | Write ADR process | `[x]` | Written; no ADRs invented |
| F9 | Write `README.md`, `opencode.json`, `.gitignore`, `.env.example` | `[x]` | |
| F10 | Cross-file consistency review | `[x]` | Ownership, env names, and status wording aligned |
| F11 | Structure and configuration validation | `[x]` | JSON parse, OpenCode `debug agents/config`, frontmatter checks |
| F12 | Scope-violation review | `[x]` | No implementation, dependencies, or secrets; only the two approved skills installed |
| F13 | Configure Playwright MCP as agent tooling | `[x]` | Owner-approved Stage 1 exception; local headless server; RCE tool denied; smoke-tested |

### Foundation exit criteria

- [x] All planned files exist and are internally consistent.
- [x] `opencode.json` parses and conforms to documented V2 fields.
- [x] Agent and command frontmatter uses documented V2 fields only.
- [x] Only the two approved, adapted skills (`frontend-design`, `playwright-testing`) contain `SKILL.md`; the other four directories remain placeholders.
- [x] Each active skill records its upstream source, licence, and adaptation in `SOURCE.md`.
- [x] Playwright MCP is configured, connects, and exposes tools; the RCE-equivalent tool is denied.
- [x] No application dependencies, build output, or implementation files exist.
- [x] No secrets, invented endpoints, or fabricated statistics appear anywhere.
- [x] Task statuses reflect verified work.

Owner review and acceptance of the foundation are still pending; the stage is not
fully closed until then.

---

## Skills integration

Skills are added only after a reviewed `skills.sh` source and explicit approval.

| # | Skill | Status | Notes |
| --- | --- | --- | --- |
| S1 | `frontend-design` | `[x]` | `anthropics/skills`, Apache-2.0. Adapted and active; see `SOURCE.md` |
| S2 | `ogd-api-integration` | `[ ]` | Awaiting source |
| S3 | `data-discovery` | `[ ]` | Awaiting source |
| S4 | `data-visualization` | `[ ]` | Awaiting source |
| S5 | `india-data-quality` | `[ ]` | Awaiting source |
| S6 | `playwright-testing` | `[x]` | `currents-dev/playwright-best-practices-skill`, MIT. Adapted and active; see `SOURCE.md` |

Per-skill checklist before activation:

- [x] Source and full contents reviewed. (S1, S6)
- [x] OpenCode V2 compatibility confirmed. (S1, S6)
- [x] Security and prompt-injection risk assessed. (S1, S6)
- [x] Relevance to IndiaData confirmed; overlap checked. (S1, S6)
- [x] Instructions adapted to `AGENTS.md` and project docs. (S1, S6)
- [x] Approval obtained. (S1, S6)
- [x] Resulting skill verified. (S1, S6 - loaded by OpenCode, 60/60 and 3/3 files present)

**Deferred — security and vulnerability skill.** No dedicated security-testing skill is
installed yet. Current coverage is `AGENTS.md` §6, the `security-reviewer` agent, the
`/review` command, and `playwright-testing/testing-patterns/security-testing.md`. Revisit
at the start of Phase 1, when there are API routes to test: review a source, adapt it to
IndiaData, and obtain approval before activation.

---

## Phase 1 — UI foundation and responsive layout

Status: **[x]** Done and verified (implemented, typechecked, linted, and E2E tested).

- [x] Initialize Next.js app with TypeScript strict and Tailwind CSS.
- [x] Establish design tokens from `docs/UI-DESIGN.md`.
- [x] Build the application shell: header, primary navigation, footer.
- [x] Add responsive layout primitives and breakpoints.
- [x] Add base components (buttons, cards, badges, containers, typography).
- [x] Add loading, empty, error, and not-found states.
- [x] Add homepage sections: hero, categories, map preview, visualization, states, datasets, insights.
- [x] Add demo-labelled search over a static demonstration catalogue.
- [x] Add initial route shells for /, /explore, /states, /categories, /insights, /about, /sources, /how-it-works, /disclaimer, /privacy, /contact.
- [x] Establish accessibility baseline (landmarks, focus, keyboard, labels).
- [x] Verify responsive behaviour at mobile/tablet/desktop (E2E tested).
- [x] Add SEO metadata and robots.txt (noindex for preview).
- [x] Add Playwright E2E tests; 78/78 passing.
- [x] Type checking and linting pass.
- [x] Security review completed by security-reviewer agent (PASS, no Critical/High;
      one Low finding — unbounded search input — fixed with `maxLength={200}` and a
      query cap in `src/lib/search.ts`).
- [x] QA review completed directly by the Orchestrator against the Phase 1
      definition of done (the `qa` subagent could not run because the account reached
      its free usage limit). Checks performed: no fabricated statistics in `src/`,
      demo data labelled on every surface, no network calls, no secrets, no
      unrestricted endpoints, noindex/robots disallow, all 11 routes present, E2E and
      static checks re-run after the security fix.
- [ ] Independent `qa` agent sign-off — deferred until the usage limit resets; the
      Orchestrator review above stands in for it meanwhile and is recorded here as
      such.

No Phase 2 work has been started.

---

## Phase 2 — OGD API integration and secure API layer

Status: **Pending**

- [ ] Define the server API contract per `docs/API-CONTRACTS.md`.
- [ ] Add server-side environment validation for the OGD key.
- [ ] Build the server-only OGD client with timeouts and size limits.
- [ ] Add allow-listed request validation.
- [ ] Add response normalization and provenance metadata.
- [ ] Add error mapping and safe client messages.
- [ ] Add rate-limiting and abuse-resistance measures.
- [ ] Add server-side tests for success, failure, and malformed responses.
- [ ] Verify no key reaches the client or logs.

---

## Phase 3 — Dataset discovery and verified metadata catalogue

Status: **Pending**

- [ ] Implement discovery/verification scripts.
- [ ] Define the catalogue schema and status vocabulary.
- [ ] Discover candidate datasets and record evidence.
- [ ] Verify API availability for candidates.
- [ ] Populate the initial catalogue with verified entries only.
- [ ] Document limitations and unsupported resources.
- [ ] Review catalogue accuracy and attribution.

---

## Phase 4 — Dataset exploration and detail pages

Status: **Pending**

- [ ] Build dataset listing and search/filter UI.
- [ ] Build dataset detail pages with metadata and provenance.
- [ ] Add data table with pagination.
- [ ] Add empty, error, partial, and missing-data states.
- [ ] Add source attribution and retrieval date display.
- [ ] Verify accessibility and responsive behaviour.

---

## Phase 5 — Reusable dynamic visualization engine

Status: **Pending**

- [ ] Define a typed chart configuration schema.
- [ ] Build the ECharts wrapper and chart registry.
- [ ] Handle missing and partial data honestly.
- [ ] Add accessible text alternatives and data tables.
- [ ] Add responsive chart behaviour and cleanup.
- [ ] Document chart selection guidance.

---

## Phase 6 — Category dashboards

Status: **Pending**

- [ ] Select priority categories from the verified catalogue.
- [ ] Build category landing pages.
- [ ] Add category indicators and charts.
- [ ] Add provenance and limitations per category.
- [ ] Test data integrity and responsive layouts.

---

## Phase 7 — State dashboards and geographic exploration

Status: **Pending**

- [ ] Build states index and state detail pages.
- [ ] Add Leaflet map with verified geographic data.
- [ ] Handle state/UT naming and boundary changes.
- [ ] Add district-level views where data permits.
- [ ] Verify map accessibility and fallbacks.

---

## Phase 8 — Insights, rankings, comparisons, trends, and maps

Status: **Pending**

- [ ] Build ranking views with explicit methodology.
- [ ] Build comparison views with compatibility checks.
- [ ] Build trend views with period and unit labels.
- [ ] Add insight pages generated from verified data.
- [ ] Add caveats for incomparable or partial data.
- [ ] Test calculations and edge cases.

---

## Phase 9 — Homepage refinement and data-driven content

Status: **Pending**

- [ ] Build homepage sections from verified catalogue data.
- [ ] Add featured datasets and entry points.
- [ ] Add clear independence and source disclaimers.
- [ ] Refine visual hierarchy and performance.
- [ ] Verify no placeholder statistics are presented as real.

---

## Phase 10 — Reliability, performance, testing, SEO, and deployment

Status: **Pending**

- [ ] Complete unit, integration, and E2E coverage for critical flows.
- [ ] Run accessibility audit and fix issues.
- [ ] Add performance budgets and verify.
- [ ] Add SEO metadata, sitemap, and structured data.
- [ ] Configure CI checks.
- [ ] Configure Vercel deployment and environment variables.
- [ ] Run a final security and data-integrity review.
- [ ] Update documentation and release notes.
