# IndiaData — Architecture

> **Proposed architecture — not implemented.**
> This describes the intended shape of IndiaData during Stage 1 (foundation
> only). No application code, API integration, dependency, or deployment exists
> yet. Every statement is a plan, not observed behaviour. Where this document and
> `AGENTS.md` disagree, `AGENTS.md` wins.

**Status:** Proposed. Stage 1 foundation.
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

Version pinning and dependency review are deferred to the phase that introduces
them. No dependencies are installed during Stage 1.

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

Key rotation, environment separation, and least-privilege review are planned for
the phase that first enables live calls.

## 7. Request and data flow (proposed)

```text
1. Browser → GET /api/datasets?query=…&page=1   (validated, same-origin, no key)
        ▼
2. Route Handler (server)
   ├─ validate + normalize input against allow-lists
   ├─ check rate limit / request budget
   ├─ resolve catalogue entry (metadata, verification status)
   ├─ if not verified → clear "not available" response
   ├─ build fixed upstream request from config + verified identifiers
   ├─ attach API key (server env); call OGD with timeout + size cap
   └─ normalize payload → internal shape
        ▼
3. Response envelope
   ├─ data: normalized records or search results
   ├─ provenance: source, dataset reference, retrieved-at, licence if known
   ├─ pagination: page, pageSize, hasMore, total if known
   └─ warnings: coverage gaps, stale data, transformation notes
        ▼
4. Browser → render table / chart / map with provenance visible
```

Failure at any step produces the standard error envelope. Upstream behaviour that
does not match the verified shape is treated as a failure, not coerced.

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
| `OGD_API_KEY` | Server | Authenticates server-side OGD API calls |
| `OGD_API_BASE_URL` | Server | Allow-listed upstream base, from configuration |
| `NEXT_PUBLIC_APP_URL` | Public | Canonical app URL for metadata and links |

`.env.example` lists names and comments only — never values. `.env*` files with
values are never committed. Client-exposed variables are assumed public and
contain no secrets. Diagnostic logs redact keys and key-bearing query parameters.
Secrets are configured per environment (local, preview, production) and never
shared across them.

## 10. Deployment on Vercel (planned)

- Next.js App Router deploys with server rendering and Route Handlers as
  server-side functions.
- No persistent filesystem is assumed; the app must not rely on local disk for
  state, which reinforces the no-permanent-storage rule.
- Environment variables are set per environment; the OGD key is server-scoped and
  never exposed to the client bundle.
- Preview deployments are untrusted and must not receive production credentials
  or broader upstream access than needed.
- Serverless limits (timeout, memory, cold start) constrain upstream call design;
  endpoints set explicit timeouts shorter than platform limits.
- Build-time catalogue reads are acceptable because the catalogue is versioned in
  the repository, not a database.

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

## 12. Directory responsibilities (proposed)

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

**Status:** proposed architecture — not implemented. No stack component is
installed, no endpoint exists, no dataset is connected, and no catalogue entry is
verified. All statements describe intended design for review, not observed
behaviour.
