# IndiaData — Roadmap

**Status:** Stage 1 — project foundation setup. Every phase below is **planned**.
No phase has started, and no deliverable listed here exists yet.

Each phase begins only after explicit authorization from the project owner and an
approved plan, per the stage gates in [`AGENTS.md`](../AGENTS.md).

## 1. How to read this roadmap

- Phases are sequential in intent, not strictly in time; some work may overlap once
  contracts are agreed.
- "Deliverables" describe intended outputs, not completed work.
- "Exit criteria" are the conditions that must be demonstrably met before the next
  phase is authorized.
- Anything not listed is out of scope until added through an approved change.

## 2. Status table

| Phase | Title | Status |
| --- | --- | --- |
| Foundation | Project foundation setup (Stage 1) | Complete (pending owner review) |
| 1 | UI foundation and responsive layout | Not started |
| 2 | OGD API integration and secure API layer | Not started |
| 3 | Dataset discovery and verified metadata catalogue | Not started |
| 4 | Dataset exploration and detail pages | Not started |
| 5 | Reusable dynamic visualization engine | Not started |
| 6 | Category dashboards | Not started |
| 7 | State dashboards and geographic exploration | Not started |
| 8 | Insights, rankings, comparisons, trends and maps | Not started |
| 9 | Homepage refinement and data-driven content | Not started |
| 10 | Reliability, performance, testing, SEO and deployment | Not started |

No phase in this table is complete. Status values change only when work has actually
been performed and verified.

## 3. Foundation setup (Stage 1) — Complete (pending owner review)

**Goal:** Establish the rules, documentation, and configuration that every later phase
depends on. **Depends on:** Nothing.

**Key deliverables:**
- `AGENTS.md` as the canonical rules file.
- Project overview, roadmap, and UI design documents.
- OpenCode configuration, agent definitions, and command definitions.
- Repository layout and environment variable naming conventions.

**Exit criteria:** Foundation documents reviewed and accepted; stage gates and file
ownership agreed; no application code, dependencies, or integrations introduced.

**Status:** Deliverables exist and were validated during Stage 1. Owner review and
acceptance are still pending, so the foundation is not marked fully closed.

## 4. Phase 1 — UI foundation and responsive layout

**Status:** **[x]** Complete and verified.

**Goal:** Create an accessible application shell with design tokens and layout
primitives, using no real data. **Depends on:** Foundation setup complete.

**Key deliverables:**
- [x] Next.js App Router project with TypeScript strict mode and Tailwind CSS configured.
- [x] Colour, type, spacing, and elevation tokens implemented as shared styles (src/app/globals.css).
- [x] Global layout: header, primary navigation, footer, content container, skip link (src/app/layout.tsx, src/components/layout/).
- [x] Responsive grid and breakpoints documented and applied to the shell pages (mobile/tablet/desktop tested).
- [x] Initial route shells for /, /explore, /states, /categories, /insights, /about, /sources, /how-it-works, /disclaimer, /privacy, /contact; 404 page.
- [x] Reusable components: buttons, cards, badges, containers, category/dataset/state cards, search, chart frame, demo label, states (loading/empty/error).
- [x] Homepage sections: hero, category shortcuts, map preview, featured visualization, states preview, featured datasets, insights preview.
- [x] Demo-labelled search over a static demonstration catalogue (no OGD connection).
- [x] Accessibility baseline: landmarks, heading hierarchy, focus states, keyboard navigation, labels, skip link.
- [x] SEO metadata and robots.txt (noindex while preview).
- [x] Playwright E2E tests: 78/78 passing across desktop and mobile viewports.
- [x] Type checking and linting pass; production build succeeds.

**Exit criteria:** App builds and runs locally; layout verified at mobile, tablet, and
desktop widths; keyboard navigation and focus states verified; no data fetching present.
All criteria met. No Phase 2 work started.

## 5. Phase 2 — OGD API integration and secure API layer

**Goal:** Provide a narrow, secure, server-side path to the OGD API without exposing
secrets or building an open proxy. **Depends on:** Phase 1; agreed API contracts;
verified access to the OGD API.

**Key deliverables:**
- Server-only OGD client with timeouts, response-size limits, and error handling.
- Route Handlers exposing purpose-built endpoints with allow-listed parameters.
- Environment variable handling (`.env.example` names only) and secret redaction.
- Rate limiting and safe, generic client-facing error responses.
- API contract documentation and verification notes for each endpoint.

**Exit criteria:** No secret reaches the client bundle or logs; arbitrary upstream URLs
and query strings are rejected; endpoints documented and exercised against the live
source, with results recorded.

## 6. Phase 3 — Dataset discovery and verified metadata catalogue

**Goal:** Make it possible to find datasets through a curated, verified catalogue.
**Depends on:** Phase 2; data-discovery process and verification criteria.

**Key deliverables:**
- Versioned catalogue schema: identifiers, titles, source URLs, fields, units,
  coverage, update dates, verification status, limitations.
- Verified entries for an initial set of datasets, each checked against the source.
- Discovery UI with search, filters, and clear verification status indicators.
- Catalogue validation tooling that fails on missing or inconsistent metadata.

**Exit criteria:** Every catalogue entry is verified and traceable; no unverified
dataset appears as available; search and filters behave correctly on catalogue data.

## 7. Phase 4 — Dataset exploration and detail pages

**Goal:** Let users understand a single dataset fully before using it.
**Depends on:** Phase 3; API contracts from Phase 2.

**Key deliverables:**
- Dataset detail page: description, provenance, field list, units, coverage, caveats.
- On-demand data retrieval and a basic tabular view with correct missing-value display.
- Source attribution block and retrieval timestamp on every data surface.
- Handling for unavailable, partial, and stale data states.

**Exit criteria:** Detail pages render only catalogue-verified datasets; units and
missing values display correctly; attribution present; unavailable or incompatible
data is explained rather than silently omitted.

## 8. Phase 5 — Reusable dynamic visualization engine

**Goal:** Render charts and maps from configuration, with consistent conventions.
**Depends on:** Phase 4; agreed visualization configuration contract.

**Key deliverables:**
- Configuration-driven chart components (Apache ECharts) with shared theming.
- Map components (Leaflet) for geographic datasets where appropriate.
- Shared rules for axes, units, legends, missing data, and empty states.
- Accessibility support: text alternatives, keyboard access, and data tables.
- Documented component API for later dashboards.

**Exit criteria:** Components render from configuration without per-chart code;
missing data is never plotted as zero; accessibility checks pass; conventions
documented and applied consistently.

## 9. Phase 6 — Category dashboards

**Goal:** Provide focused dashboards for major themes. **Depends on:** Phase 5;
sufficient verified catalogue coverage per category.

**Key deliverables:**
- Proposed categories: economy, health, education, infrastructure, demographics.
- Per-category landing views composed from verified datasets only.
- Cross-dataset compatibility checks with visible limitations.
- Category navigation integrated into the global layout.

**Exit criteria:** Each published dashboard uses only verified datasets; comparisons
pass compatibility checks; categories without adequate data are clearly marked as
pending rather than filled with substitutes.

## 10. Phase 7 — State dashboards and geographic exploration

**Goal:** Support state-level exploration and map-based navigation.
**Depends on:** Phase 5; verified state-level datasets; agreed geographic boundaries.

**Key deliverables:**
- State index and per-state views built from verified datasets.
- Geographic exploration with maps, including accessible non-map alternatives.
- Consistent geography naming and matching against source data.
- Explicit handling of datasets that do not cover all states.

**Exit criteria:** State views show only verified data; unmatched or missing regions
are visible, not blank-by-default; maps have text equivalents and keyboard support.

## 11. Phase 8 — Insights, rankings, comparisons, trends and maps

**Goal:** Turn verified datasets into explainable comparative views.
**Depends on:** Phases 6 and 7; documented derivation rules.

**Key deliverables:**
- Ranking views with stated methodology and period.
- Comparison views restricted to compatible datasets.
- Trend views with period and revision caveats.
- Insight pages that cite sources and state limitations inline.

**Exit criteria:** Every ranking, comparison, and trend is reproducible from its stated
inputs; incompatible comparisons are blocked or explained; no derived metric appears
without a documented transformation.

## 12. Phase 9 — Homepage refinement and data-driven content

**Goal:** Make the homepage a trustworthy entry point built from verified data.
**Depends on:** Phases 3–8; approved content and editorial rules.

**Key deliverables:**
- Final homepage sections: introduction, entry points, featured verified datasets.
- Homepage content driven only by catalogue entries with verification status.
- Clear independence statement and source attribution near the top of the page.
- Performance and accessibility pass on the homepage.

**Exit criteria:** No fabricated or demonstration figures appear as real; every
homepage data element traces to a catalogue entry; independence statement present;
accessibility and performance checks pass.

## 13. Phase 10 — Reliability, performance, testing, SEO and deployment

**Goal:** Harden the platform and ship it responsibly.
**Depends on:** Phases 1–9 complete and reviewed.

**Key deliverables:**
- Playwright Test end-to-end coverage for primary journeys; Playwright MCP configured for agent-driven browser checks.
- Unit and integration tests for validation, the API layer, and data handling.
- Performance work: budgets, loading and error states, image and bundle discipline.
- SEO: metadata, structured data, canonical URLs, sitemap, and robots rules.
- Deployment to Vercel with documented environment configuration and monitoring.

**Exit criteria:** Tests written and actually executed with results recorded; security
and data-integrity review completed; performance budgets met; deployment documented and
reproducible; no secrets in the repository or client bundles.

## 14. Cross-cutting rules for every phase

1. No phase begins without explicit authorization and an approved plan.
2. No fabricated datasets, identifiers, endpoints, statistics, or units at any stage.
3. Demonstration data, if used, is labelled and never the default experience.
4. Missing values are never coerced to zero.
5. Secrets stay server-side; endpoints remain narrow and purpose-built.
6. Accessibility, responsive behaviour, and provenance are in scope from day one.
7. Tests are reported only when actually run and observed.
8. Changes to phase order, scope, or exit criteria require Orchestrator approval and a note here.

## 15. Related documents

| Document | Purpose |
| --- | --- |
| [`AGENTS.md`](../AGENTS.md) | Canonical rules and stage gates |
| [`PROJECT.md`](./PROJECT.md) | Vision, scope, principles, and non-goals |
| [`UI-DESIGN.md`](./UI-DESIGN.md) | Proposed brand, components, and display rules |
