# TASKS — IndiaData

Live task tracker. Update status only after the work is actually done and verified.

**Legend:** `[ ]` pending · `[~]` in progress · `[x]` done and verified · `[!]` blocked
**Last updated:** 2026-12-04
**Current stage:** Foundation complete (pending owner review). Phase 1 —
frontend foundation implemented and verified; acceptance pending owner sign-off.
Phase 2 — one OGD endpoint and one `verified-api` catalogue entry implemented;
an authenticated response was observed through the deployed route. Later phases not
started.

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

## Phase 1 — Frontend Foundation & UI

Status: **Implemented — acceptance pending.** Implementation and technical checks are
complete; formal owner acceptance has not been recorded, so Phase 1 is not marked
"done" yet.

### Implemented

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
- [x] Verify responsive behaviour at mobile/tablet/desktop.
- [x] Add SEO metadata and robots.txt (noindex for preview).

### Verified (commands actually run, results observed)

- [x] `npm run typecheck` — exit 0.
- [x] `npm run lint` — exit 0.
- [x] `npm run build` — production build succeeds (14/14 static pages).
- [x] `npm run test:e2e` — 90 passed, 0 failed, 0 skipped, exit 0.
- [x] Playwright coverage added for chart canvas rendering, the chart data-table
      fallback, heading-order, label association, and a no-horizontal-overflow sweep
      across all routes at 375px and 768px.
- [x] Lighthouse accessibility audit: `/`, `/states`, and a no-results `/explore`
      view each score 1.0 with no failures.
- [x] Fixed genuine accessibility defects found during acceptance: `text-muted-500`
      contrast raised to ≥4.5:1 (was 4.05:1), and state/empty headings changed from
      h3 to h2 to remove an h1→h3 skip.
- [x] Security review completed by `security-reviewer` agent. Findings fixed:
      `npm audit` now reports 0 vulnerabilities (dev-only `cross-spawn` advisory
      resolved); security headers added and `X-Powered-By` disabled; privacy copy
      corrected to describe server-processed search URLs; invalid `category` values
      capped and no longer echoed; Playwright MCP docs pinned to the configured
      version. Deployment-time canonical URL validation was added; Vercel builds
      fall back to its own deployment domain when `NEXT_PUBLIC_APP_URL` is unset. A
      zero-dependency `npm run check:secrets` check now guards against committed env
      files and non-empty secret assignments in tracked files and history.
- [x] QA review completed by the `qa` agent: PASS WITH GAPS; the reported gaps
      (chart fallback untested, overflow only on one route, weak label assertion)
      were addressed with new tests.

### Pending acceptance

- [ ] Owner review and formal acceptance of Phase 1.
- [ ] Rotate the `DATA_GOV_IN_API_KEY` exposed during the Phase 1 conversation. The
      old value was removed from `.env.local`, but it remains in the local OpenCode
      session database until that session is deleted. Treat it as compromised.
- [ ] Optional: broaden the browser matrix beyond Chromium (deferred to Phase 10).

---

## Phase 2 — OGD API Integration

Status: **Implemented and verified (one catalogue-listed resource, `verified-api`).**
Authorized by the project owner. Scope was one resource and the secure server-side
path, not the wider catalogue. An authenticated HTTP 200 response was observed
through the deployed route on 2026-12-04.

### Implemented

- [x] Define the implemented server API contract in `docs/API-CONTRACTS.md` §16.
- [x] Read `DATA_GOV_IN_API_KEY` only in `src/lib/server/env.ts` behind `import "server-only"`.
- [x] Build the server-side OGD client with an 8s timeout that covers the body read, a response-size cap, and no redirect following.
- [x] Add allow-listed resource validation, `limit`/`offset` bounds, and unknown-parameter rejection.
- [x] Normalize verified fields; keep missing values `null`, never `0`.
- [x] Record the resource as `verified-api` after an authenticated response was observed, with the observed shape and ordering caveat recorded.
- [x] Return provenance (source, fields, units, limitations, retrieval time).
- [x] Map upstream failures to safe error codes and messages.
- [x] Add `/api/ogd/[resourceId]` (GET only, `no-store`) and keep the key server-side.
- [x] Add the OGD connection page and link it from Explore.
- [x] Add unit/API contract tests with mocked upstream responses.
- [x] Add browser tests for loading, success, empty, and error states.
- [x] Scan tracked files, Git history, and client bundles for key material.
- [x] Run the route on the Edge runtime in `bom1`, because Vercel's default `iad1`
      region was refused by the source (`ECONNREFUSED`).

### Not done / follow-ups

- [x] Confirm an authenticated response after deployment. Observed on 2026-12-04:
      HTTP 200, `records` and `total` present, fields matching the published list,
      no update-time field, `Arrival_Date` in `DD/MM/YYYY`.
- [ ] Add production-grade rate limiting. No shared limiter exists; an in-memory
      fake was deliberately rejected. A Vercel WAF rate-limiting rule is prepared
      and documented in `docs/API-CONTRACTS.md` §17 (owner review required; not
      published). The endpoint is documented as abuse-exposed until a shared
      limiter exists.
- [x] Independent security review of the Phase 2 changes completed. Findings
      addressed: status/copy demoted while unconfirmed, streamed response cap added,
      extra error/redirect/oversize tests added, and docs/ADR reconciled. The
      connection has since been promoted after the deployed observation.
- [x] Record the authenticated response shape once observed (`docs/DATA-DISCOVERY.md` §16.1).
- [ ] Exhaustively observe source missing-value sentinels; only `null`/empty strings
      have been observed so far, and the limitation is shown in the UI.
- [ ] Revisit the Edge runtime if Next.js removes it (currently deprecated) or move
      the route to a region the source accepts on the Node runtime. A local Node.js
      test (running in the default `iad1` region) returned `502 UPSTREAM_AUTH`,
      confirming the source refuses the default region. A Node.js function deployed
      to `bom1` has **not** been tested — local development cannot target a specific
      Vercel region. Edge remains the working configuration.
- [x] Production key isolation: Preview deployments fail closed with
      `LIVE_DATA_UNAVAILABLE` (503) unless explicitly opted in with
      `OGD_ALLOW_PREVIEW_KEY=true` (not recommended). Local development uses
      `.env.local`. The key reader in `src/lib/ogd/env.ts` enforces this.
- [x] Pagination boundary fix: `MAX_OFFSET = 5000` enforced in handler and
      frontend. `hasMore` never advertises a page the route would reject. Unit tests
      cover offsets 4990, 5000, 4995, and empty pages near the boundary. E2E test
      verifies the Next button is disabled at the boundary.
- [ ] Rotate the exposed Phase 1 key (owner action, tracked above).
- [ ] Owner: confirm the old OGD key has been revoked or invalidated in the OGD
      account. Remove the sensitive OpenCode session that retained the old value.
      Verify the replacement key works in Production.

### Verified (commands actually run, results observed)

- [x] `npm run typecheck` — exit 0.
- [x] `npm run lint` — exit 0.
- [x] `npm run build` — exit 0; `/api/ogd/[resourceId]` listed as a dynamic route.
- [x] `npm run test:unit` — 27 passed, exit 0.
- [x] `npm run test:e2e` — 100 passed, 0 failed, exit 0 (48 tests × 2 projects + 4 new tests).
- [x] `npm run check:secrets` — passed with 187 tracked files scanned.
- [x] Deployed route, authenticated: `GET /api/ogd/35985678-...?limit=3&offset=0`
      returned HTTP 200 on 2026-12-04 with `records`, normalized fields,
      `pagination.total = 83,500,032`, `sourceUpdatedAt = null`, and
      `Cache-Control: no-store`. The response contained no `api-key` value or
      key-bearing URL, and the temporary diagnostic fields were absent.
- [x] Deployed page, real browser: `/datasets/mandi-prices` rendered the
      authenticated label, rows, and the date caveat ("Rows on this page span
      21 Mar 2006 to 1 Jun 2006" for the first page). The browser made no request
      to `api.data.gov.in`, logged no console errors, and the HTML contained no key
      name or key-bearing URL.
- [x] Production-server smoke check on the real route (no key configured): 503
      `LIVE_DATA_UNAVAILABLE`, 400 for invalid pagination/resource/query, 404 for an
      unknown resource, and `Cache-Control: no-store` observed. No upstream call was
      made because the key is absent.

---

## Phase 3 — Dataset Discovery

Status: **Pending**

- [ ] Implement discovery/verification scripts.
- [ ] Define the catalogue schema and status vocabulary.
- [ ] Discover candidate datasets and record evidence.
- [ ] Verify API availability for candidates.
- [ ] Populate the initial catalogue with verified entries only.
- [ ] Document limitations and unsupported resources.
- [ ] Review catalogue accuracy and attribution.

---

## Phase 4 — Dataset Exploration

Status: **Pending**

- [ ] Build dataset listing and search/filter UI.
- [ ] Build dataset detail pages with metadata and provenance.
- [ ] Add data table with pagination.
- [ ] Add empty, error, partial, and missing-data states.
- [ ] Add source attribution and retrieval date display.
- [ ] Verify accessibility and responsive behaviour.

---

## Phase 5 — Visualization Engine

Status: **Pending**

- [ ] Define a typed chart configuration schema.
- [ ] Build the ECharts wrapper and chart registry.
- [ ] Handle missing and partial data honestly.
- [ ] Add accessible text alternatives and data tables.
- [ ] Add responsive chart behaviour and cleanup.
- [ ] Document chart selection guidance.

---

## Phase 6 — Category Dashboards

Status: **Pending**

- [ ] Select priority categories from the verified catalogue.
- [ ] Build category landing pages.
- [ ] Add category indicators and charts.
- [ ] Add provenance and limitations per category.
- [ ] Test data integrity and responsive layouts.

---

## Phase 7 — State Exploration

Status: **Pending**

- [ ] Build states index and state detail pages.
- [ ] Add Leaflet map with verified geographic data.
- [ ] Handle state/UT naming and boundary changes.
- [ ] Add district-level views where data permits.
- [ ] Verify map accessibility and fallbacks.

---

## Phase 8 — Insights

Status: **Pending**

- [ ] Build ranking views with explicit methodology.
- [ ] Build comparison views with compatibility checks.
- [ ] Build trend views with period and unit labels.
- [ ] Add insight pages generated from verified data.
- [ ] Add caveats for incomparable or partial data.
- [ ] Test calculations and edge cases.

---

## Phase 9 — Homepage Refinement

Status: **Pending**

- [ ] Build homepage sections from verified catalogue data.
- [ ] Add featured datasets and entry points.
- [ ] Add clear independence and source disclaimers.
- [ ] Refine visual hierarchy and performance.
- [ ] Verify no placeholder statistics are presented as real.

---

## Phase 10 — Production Readiness

Status: **Pending**

- [ ] Complete unit, integration, and E2E coverage for critical flows.
- [ ] Run accessibility audit and fix issues.
- [ ] Add performance budgets and verify.
- [ ] Add SEO metadata, sitemap, and structured data.
- [ ] Configure CI checks.
- [ ] Configure Vercel deployment and environment variables.
- [ ] Run a final security and data-integrity review.
- [ ] Update documentation and release notes.
