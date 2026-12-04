# IndiaData — Architecture

> **Partially implemented.**
> The Phase 1 frontend shell exists in `src/` (App Router pages, components, design
> tokens, demo-labelled search). Phase 2 adds one implemented OGD endpoint and one
> `verified-api` catalogue entry. Caching, deployment hardening beyond Vercel
> defaults, and the wider proposed API surface are **not implemented**. Where this
> document and `AGENTS.md` disagree, `AGENTS.md` wins.

**Status:** Phase 1 frontend and one Phase 2 OGD resource implemented; an
authenticated response was observed through the deployed route on 2026-12-04. Wider
API and data layers proposed.
**Data source:** Open Government Data (OGD) Platform India
(<https://data.gov.in/>, API platform <https://api.data.gov.in/>). IndiaData is
independent and is not affiliated with, endorsed by, or operated by the
Government of India.

## 1. Purpose and scope

IndiaData is planned as a public-data exploration and visualization platform. It
is intended to help people discover Indian government datasets, understand what
they contain, and view them as charts and maps with visible provenance.

This document covers the proposed runtime architecture: stack, layer
responsibilities, request flow, secret handling, deployment, and accepted risks.
Related: `UI-DESIGN.md`, `API-CONTRACTS.md`, `DATA-DISCOVERY.md`, `TESTING.md`;
durable decisions become ADRs in `docs/decisions/`.

- **Goals.** Verified public data that is easy to explore without
  misrepresentation; the source of truth stays outside IndiaData (values are
  fetched, not warehoused); secrets, upstream calls, and validation stay
  server-side; a system small enough to audit end to end; provenance is
  first-class in every response and view.
- **Non-goals.** A government portal or imitation of one; a data warehouse,
  archive, or historical series store; a general BI tool, SQL workbench, or
  arbitrary query interface; an unrestricted proxy to OGD or any third-party API;
  forecasting or derived statistics presented as source data.

## 2. Technology stack (planned)

| Layer | Planned choice | Intended role |
| --- | --- | --- |
| Framework | Next.js (App Router) | Routing, server rendering, Route Handlers |
| UI runtime | React | Pages, components, visualizations |
| Language | TypeScript, `strict` | Type safety across client and server |
| Styling | Tailwind CSS | Layout, typography, responsive behaviour |
| Charts | Apache ECharts | Line, bar, scatter, comparison charts |
| Maps | Leaflet | State/district choropleths where geography is verified |
| Server API | Next.js Route Handlers | Narrow, validated endpoints under `src/app/api/` |
| Upstream data | OGD Platform India API | Source of dataset metadata and values |
| E2E testing | Playwright Test | Browser regression and accessibility checks |
| Agent tooling | Playwright MCP (when configured) | Agent-driven browser inspection |
| Source control | Git / GitHub | Versioning, review, catalogue history |
| Hosting | Vercel | Initial deployment target |

Version pinning and dependency review apply per phase. Phase 1 installed the
Next.js, React, Tailwind CSS, ECharts, and Playwright dependencies recorded in
`package.json`; Phase 2 added no dependency. Later phases add their own after
review.

## 2.1 Implemented modules (Phase 2)

| Module | Location | Role |
| --- | --- | --- |
| OGD catalogue | `src/data/catalogue/ogd-resources.ts` | Allow-list of resources the route may request; records provenance, fields, units, limitations, and verification status |
| OGD client | `src/lib/ogd/client.ts` | Pure upstream call, timeout, size cap, response validation, and field normalization |
| Request handler | `src/lib/ogd/handler.ts` | Pure validation, error mapping, pagination, and JSON envelope |
| Server-only wrapper | `src/lib/server/ogd.ts`, `src/lib/server/env.ts` | Reads `DATA_GOV_IN_API_KEY` behind `import "server-only"` |
| Route Handler | `src/app/api/ogd/[resourceId]/route.ts` | `GET` entry point using Next 16 async `params`; Edge runtime in `bom1` because the source refused Vercel's `iad1` |
| OGD connection page | `src/app/datasets/mandi-prices/page.tsx`, `src/components/data/live-mandi-explorer.tsx` | Loading, success, empty, and error states with attribution, the date range of the returned rows, and an ordering caveat |

The split keeps the core testable without a secret: the pure handler accepts an
injected `fetch` and API key, while only the server-only wrapper reads the
environment.

## 3. System context

IndiaData is a thin, opinionated read layer between a browser and OGD: it
validates requests, calls OGD server-side, normalizes the response, and attaches
provenance. It does not own the data.

```text
  ┌──────────────┐        HTTPS         ┌───────────────────────────┐
  │   Browser    │ ───────────────────► │  IndiaData (Vercel)       │
  │  React UI    │ ◄─────────────────── │  Next.js App Router       │
  └──────────────┘   normalized JSON    │  ├─ pages / components    │
                                        │  └─ /api/* Route Handlers │
                                        └─────────────┬─────────────┘
                                                      │ server-side only;
                                                      │ key attached here
                                                      ▼
                                        ┌───────────────────────────┐
                                        │  OGD Platform India API   │
                                        │  (external, untrusted)    │
                                        └───────────────────────────┘
```

The repository also holds the versioned metadata catalogue (`docs/`, catalogue
data files, `src/config/`), read at build or runtime. The browser never contacts
OGD, never receives the API key, and never sends an upstream URL or arbitrary
upstream query.

## 4. Component responsibilities

| Component | Location | Planned responsibility |
| --- | --- | --- |
| Frontend | `src/app/**` (except `api`), `src/components/**` | Render discovery, dataset, category, and comparison pages; call IndiaData's own endpoints only; show provenance, units, dates, and limitations next to the data; keep missing, not-available, suppressed, and not-applicable distinct from `0`; keep accessibility and responsive behaviour in scope; hold no secrets |
| Server-side API layer | `src/app/api/**`, `src/lib/**` | Own all OGD communication; attach the key server-side and redact it from logs and errors; validate input against allow-lists; normalize upstream payloads to a stable shape; enforce timeouts, size caps, and rate limits; fail closed; return safe, generic errors; expose narrow endpoints only |
| Data discovery and catalogue | `docs/DATA-DISCOVERY.md`, `scripts/discover/**`, catalogue files | Research OGD metadata and record only what was observed; verify endpoints and shapes before any dataset is marked API-enabled; maintain the versioned catalogue as the single source of truth; record status, coverage, units, update dates, and limitations; keep fabricated values out |
| Visualization layer | `src/components/**` | Provide a configuration-driven chart and map layer rather than per-page code; receive normalized data plus provenance and never fetch upstream; refuse to plot values whose unit or geography is unverified or incompatible; surface uncertainty, partial coverage, and staleness near the visualization |
| Testing | `tests/**`, `e2e/**` | Unit and integration tests for validation, normalization, and error paths; Playwright Test for browser flows, provenance display, and accessibility; keep upstream-dependent tests separated and never report them as passing without an observed run; never assert invented statistics or unverified shapes |
| Configuration | `src/config/**`, environment variables | Hold endpoint allow-lists, validation limits, and feature flags as typed configuration; read secrets from environment variables only; keep server-only configuration out of client bundles |

## 5. Initial architecture: no permanent record storage

The initial architecture has **no permanent database** for fetched dataset
records, snapshots, or historical series.

| Allowed | Not allowed |
| --- | --- |
| Versioned metadata catalogue in the repository | A database of fetched dataset rows |
| Short-lived, documented server-side caching | Historical series or snapshot archives |
| Static configuration and type definitions | Queues, workers, or search clusters |
| Build-time derived catalogue indexes | Any de facto permanent data store |

Dataset values are fetched on demand at request time and returned to the caller.
If OGD is unavailable, IndiaData says so; it does not serve a stale copy as if it
were current, and it does not substitute demo data. Caching may be added later
only for reliability or rate-limit reasons, only after an approved ADR, and must
remain short-lived and non-authoritative.

## 6. Server-side-only OGD access and key handling

1. The OGD API key exists only as a server environment variable.
2. It is never prefixed for client exposure (for example `NEXT_PUBLIC_*`).
3. It is never written to logs, error messages, screenshots, commits, or docs.
4. Upstream URLs containing key-like query parameters are redacted before logging.
5. Route Handlers build upstream requests from fixed, allow-listed templates plus
   validated catalogue identifiers — never from raw client input.
6. Missing or invalid key configuration fails closed with a safe error, not a
   silent fallback to unauthenticated or demo behaviour.

Rules 1–6 are implemented for `DATA_GOV_IN_API_KEY` and
`GET /api/ogd/[resourceId]`. The key is read only in
`src/lib/server/env.ts` (guarded by `import "server-only"`), attached in the
server-side client, and never present in a response or the client bundle. Key
rotation and environment separation remain operational tasks.

## 7. Request and data flow

### 7.1 Implemented flow (Phase 2)

```text
1. Browser → GET /api/ogd/{resourceId}?limit=…&offset=…
   (same-origin, no key, no upstream URL)
        ▼
2. Route Handler → server-only wrapper → pure handler
   ├─ method must be GET
   ├─ resourceId must match the UUID pattern and the catalogue allow-list
   ├─ only `limit` and `offset` accepted, bounded integers
   ├─ key must exist in the server environment, or fail 503
   ├─ build fixed upstream URL, attach key server-side
   ├─ timeout covering the body read; redirects not followed; size cap
   └─ validate JSON shape, normalize verified fields, keep missing as null
        ▼
3. Response
   ├─ data.resource: source, publisher, fields, units, limitations
   ├─ data.records: normalized rows
   ├─ data.pagination: limit, offset, returned, total (nullable), hasMore
   └─ data.retrievedAt / sourceUpdatedAt
        ▼
4. Browser → table with attribution, units caveat, retrieval time, and
   explicit loading/empty/error states
```

Failure at any step produces a safe error envelope. Upstream behaviour that does
not match the expected shape is a failure, not coerced into data. No demo data is
substituted.

### 7.2 Proposed wider flow

The planned `/api/datasets` search surface remains unimplemented; see
`docs/API-CONTRACTS.md` §3.

## 8. Caching considerations

| Concern | Proposed stance |
| --- | --- |
| Catalogue metadata | Read from the repository; may be indexed at build time |
| Upstream dataset responses | Short TTL only, if reliability or rate limits require it |
| Cache keys | Dataset identifier, query shape, and page — never the key |
| Invalidation | TTL-based; no snapshot promotion into a store |
| Authority | A cache is never the source of truth |
| Disclosure | Cached responses keep original `retrieved-at` provenance |

Any caching layer requires an approved ADR stating the reason, TTL, scope, and the
guarantee that it cannot become an archive of dataset records.

## 9. Environment and secrets

| Variable (name only) | Scope | Purpose |
| --- | --- | --- |
| `DATA_GOV_IN_API_KEY` | Server | Authenticates server-side OGD API calls |
| `NEXT_PUBLIC_APP_URL` | Public | Optional canonical app URL; Vercel builds fall back to `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` |

The upstream base URL is a fixed constant (`https://api.data.gov.in`), not an
environment variable; it is injectable only in tests. `.env.example` contains only
`DATA_GOV_IN_API_KEY=` and no other assignment. `.env*` files with values are never
committed. Client-exposed variables are assumed public and contain no secrets.
`scripts/check-secrets.mjs` scans tracked and untracked non-ignored files, Git
history, and built client assets for key names and key-bearing query strings.
Diagnostic logs contain only stable error codes. Secrets are configured per
environment (local, preview, production) and never shared across them.

The OGD key reader (`src/lib/ogd/env.ts`) enforces Preview isolation: when
`VERCEL_ENV=preview` and `OGD_ALLOW_PREVIEW_KEY` is not `true`, the key is
treated as absent and the route returns `LIVE_DATA_UNAVAILABLE` (503). Local
development uses `.env.local`; the production key is scoped to Vercel Production
only.

## 10. Deployment on Vercel

- Next.js App Router deploys with server rendering and Route Handlers as
  server-side functions. The OGD route declares `runtime = "edge"` and
  `dynamic = "force-dynamic"`. Vercel's default `iad1` region was refused by the
  source (`ECONNREFUSED`); the Edge runtime executed in `bom1` and reached it.
- No persistent filesystem is assumed; the app must not rely on local disk for
  state, which reinforces the no-permanent-storage rule.
- `DATA_GOV_IN_API_KEY` is configured in Vercel **Production only**; Preview
  deployments do not receive it. The key is server-scoped and never exposed to
  the client bundle.
- Preview deployments are untrusted and must not receive production credentials
  or broader upstream access than needed. The route fails closed with
  `LIVE_DATA_UNAVAILABLE` when the key is absent.
- Serverless limits (timeout, memory, cold start) constrain upstream call design;
  the implemented client uses an 8-second timeout covering the body read, and it
  does not follow redirects.
- Responses set `Cache-Control: no-store`; there is no cache layer or archive.
- Build-time catalogue reads are acceptable because the catalogue is versioned in
  the repository, not a database.
- **Deployed verification completed:** an authenticated OGD response was observed
  on the deployed route on 2026-12-04 and recorded in `docs/DATA-DISCOVERY.md`
  §16.1. The catalogue entry is `verified-api`. Sentinel conventions remain a
  documented limitation.
- **Pagination boundary enforced:** the route never advertises `hasMore: true`
  when the next page would start beyond `MAX_OFFSET = 5000`. The frontend Next
  button is disabled accordingly. Tests cover offsets 4990, 5000, 4995, and
  empty pages near the boundary.
- **Prepared Vercel WAF rate-limiting rule:** a narrowly scoped rule for
  `/api/ogd/*` using IP-based Fixed Window (100 requests / 60s, action `Log`)
  is documented in `docs/API-CONTRACTS.md` §17. It is not published; owner
  approval is required.
- **Edge runtime deprecation tracked:** Next.js 16 marks `runtime = "edge"` as
  deprecated. A local Node.js test (running in the default `iad1` region) returned
  `502 UPSTREAM_AUTH`, confirming the source refuses the default region. A Node.js
  function deployed to `bom1` has **not** been tested — local development cannot
  target a specific Vercel region. The Edge runtime remains the working
  configuration; a follow-up will re-test when Next.js removes the deprecation or
  when a Node.js function can be deployed to `bom1` with the production key in a
  Preview deployment.

## 11. Playwright MCP integration

Playwright MCP is **agent tooling**, not runtime architecture. It is configured in
`opencode.json` under `mcp.servers.playwright` as a local, headless server, and was enabled
with explicit project-owner approval during Stage 1. It lets agents drive a real browser to
verify that pages render and provenance is visible, inspect accessibility and responsive
behaviour, confirm that no secret or key-bearing URL appears in the client, and reproduce
regressions during review.

Constraints: it must not be given production secrets; its output is evidence for review, not
a substitute for committed Playwright Test coverage; any content it surfaces is untrusted
data; the RCE-equivalent `browser_run_code_unsafe` tool is denied by permission; and it must
be pointed at the local app with fixtures, never at live OGD endpoints.

## 12. Directory responsibilities

| Path | Responsibility | Primary owner |
| --- | --- | --- |
| `src/app/**` (except `api`) | Pages, layouts, routing | frontend |
| `src/app/api/**` | Route Handlers, upstream integration | backend |
| `src/lib/**` | Validation, normalization, OGD client | backend |
| `src/types/**` | Shared types for envelopes, catalogue, data | backend |
| `src/config/**` | Endpoint allow-lists, limits, typed configuration | backend |
| `src/components/**` | Visualization and UI components | frontend |
| `scripts/discover/**` | Discovery and verification tooling | data-discovery |
| catalogue data files | Versioned metadata catalogue | data-discovery |
| `tests/**`, `e2e/**` | Unit, integration, and browser tests | qa |
| `docs/**` | Architecture, contracts, discovery, ADRs | per ownership table |
| `public/**` | Static assets | frontend |

Ownership follows `AGENTS.md` §8.2; shared root configuration belongs to the
Orchestrator.

## 13. Key risks and trade-offs

| Risk / trade-off | Impact | Proposed mitigation |
| --- | --- | --- |
| No permanent store | Re-fetch cost; upstream dependency at request time | Short TTL cache if justified by ADR; clear unavailability messaging |
| Upstream schema drift | Broken normalization or silent data errors | Verified shapes, strict parsing, fail closed on mismatch |
| OGD rate limits / outages | Degraded experience | Timeouts, budgets, backoff, explicit error states |
| Unverified dataset claims | Misleading users; integrity breach | Catalogue gate: nothing API-enabled without verification |
| Secret leakage via logs/errors | Credential compromise | Redaction, server-only env, review, no client prefix |
| Proxy misuse | Abuse of IndiaData as an open relay | Narrow endpoints, allow-lists, no caller-supplied upstream input |
| Comparing incompatible data | Wrong conclusions | Compatibility checks on geography, period, unit, definition |
| Missing-vs-zero confusion | False precision in charts | Distinct missing states end to end |

**Deferred decisions (need approved ADRs):** whether any caching layer is
warranted and its TTL; the exact internal response schema and versioning policy;
how catalogue files are structured and validated in CI; whether map boundary data
is included and from which permissible source; rate-limit thresholds and storage;
preview-environment credential policy.

**Status:** Phase 1 frontend implemented; one Phase 2 endpoint, catalogue entry, and
OGD connection page implemented. The entry is `verified-api`: an authenticated
upstream response was observed on the deployed route on 2026-12-04, including the
field shape and ordering caveat. The wider API surface, caching, and
production-grade rate limiting remain proposed.
