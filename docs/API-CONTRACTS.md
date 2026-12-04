# IndiaData — API Contracts

> **Mixed status.** Section 16 documents the one endpoint implemented in Phase 2
> and is authoritative for it. Sections 3–14 remain the proposed wider surface and
> are **not implemented**. No JSON fragment in the proposed sections is a captured
> response.

**Status:** One endpoint implemented (`GET /api/ogd/[resourceId]`); wider surface
proposed.
**Owner:** backend.
**Related:** `docs/ARCHITECTURE.md`, `docs/DATA-DISCOVERY.md`, `AGENTS.md` §5–6.

## 1. Scope

This document defines the planned principles and surface of IndiaData's own
server-side API: the endpoints the frontend calls, the envelope it receives, and
the guarantees those endpoints make.

It does **not** document the OGD platform's API. IndiaData treats OGD as an
external, untrusted dependency whose behaviour must be verified before use (see
`docs/DATA-DISCOVERY.md`).

## 2. Contract principles

1. **Server-side OGD access only.** The browser never calls OGD and never receives
   the key or a key-bearing URL.
2. **Key protection.** The key is read from server environment variables, attached
   server-side, and redacted from logs, errors, and client payloads.
3. **Input validation.** Every query parameter, path segment, and body field is
   untrusted; formats, lengths, and enumerations are allow-listed and the rest is
   rejected.
4. **Response normalization.** Upstream payloads map to a stable internal shape so
   client code never depends on upstream field naming.
5. **Pagination.** Large result sets are paged with explicit limits and no silent
   truncation.
6. **Explicit errors.** Failures return the standard error envelope with safe,
   generic messages.
7. **Rate limiting and abuse prevention.** Endpoints enforce budgets, timeouts,
   and size caps, and fail closed.
8. **Provenance in responses.** Every data response carries source, retrieval
   time, and verification context.
9. **Caching is optional and justified.** Short-lived only, never authoritative,
   never a permanent record store.
10. **No unrestricted proxy.** No caller-supplied upstream URL, path, or arbitrary
    query string is accepted anywhere.

## 3. Proposed endpoint surface

Planned IndiaData routes for later phases. Names may change; none of the routes in
this table is implemented. The implemented endpoint is documented in §16.

| Method | Proposed path | Purpose | Status |
| --- | --- | --- | --- |
| `GET` | `/api/datasets` | Search and filter the verified metadata catalogue | Proposed |
| `GET` | `/api/datasets/{id}` | Fetch one catalogue entry's metadata and limitations | Proposed |
| `GET` | `/api/datasets/{id}/data` | Fetch normalized records for a verified dataset | Proposed |

- `{id}` is an **IndiaData catalogue identifier**, not an upstream resource ID.
  The mapping from catalogue ID to upstream reference lives server-side and is
  never accepted from the caller.
- `/api/datasets/{id}/data` only applies to entries whose verification status
  permits API access; otherwise it returns a clear "not available" outcome (§6).
- Additional endpoints (categories, comparison) are deferred until the core
  surface is reviewed.

## 4. Standard response envelope

Every successful response uses one envelope shape. Fields illustrate structure,
not live values.

```json
{
  "ok": true,
  "data": [],
  "provenance": { },
  "pagination": { },
  "warnings": []
}
```

| Field | Type | Rule |
| --- | --- | --- |
| `ok` | boolean | `true` on success; `false` for the error envelope |
| `data` | array \| object | Normalized payload; empty array is valid and distinct from "unknown" |
| `provenance` | object | Present on every data-bearing response (§7) |
| `pagination` | object \| null | Present for paged collections (§8) |
| `warnings` | string[] | Coverage gaps, stale data, transformation notes |

The envelope shape is stable even when `data` is empty. Missing, not-available,
suppressed, and not-applicable values are represented explicitly — never coerced
to `0`. `warnings` may not hide a failure; failures use the error envelope.
Unknown upstream fields are dropped rather than passed through blindly.

## 5. Error model

Errors use the same envelope with `ok: false` and no `data` payload.

```json
{
  "ok": false,
  "error": {
    "code": "INVALID_PARAMETER",
    "message": "One or more request parameters are not valid.",
    "requestId": "<server-generated-id>"
  }
}
```

| Code | Example HTTP status | Meaning |
| --- | --- | --- |
| `INVALID_PARAMETER` | 400 | Parameter failed format, length, or allow-list checks |
| `NOT_FOUND` | 404 | No catalogue entry matches the identifier |
| `NOT_API_ENABLED` | 409 | Entry exists but is not verified for API access |
| `RATE_LIMITED` | 429 | Request budget exceeded; retry later |
| `UPSTREAM_UNAVAILABLE` | 502 | OGD unreachable, timed out, or returned an unexpected shape |
| `UPSTREAM_REJECTED` | 502 | Upstream refused the server's request (generic message only) |
| `RESPONSE_TOO_LARGE` | 502 | Upstream response exceeded the configured size cap |
| `INTERNAL_ERROR` | 500 | Unclassified server failure |

Messages are generic and safe; no stack traces, upstream URLs, keys, or raw
upstream bodies reach the client. `requestId` supports server-side diagnosis
without exposing detail. A schema mismatch with a verified upstream shape is a
failure, not a partial success, and errors never fall back to demo data.

## 6. Data availability states

The data endpoint distinguishes outcomes that are not errors:

| State | Envelope | Meaning |
| --- | --- | --- |
| Available | `ok: true`, records present | Verified dataset returned |
| Empty result | `ok: true`, `data: []`, warning | Verified dataset, no records for this request |
| Not API-enabled | `ok: false`, `NOT_API_ENABLED` | Catalogue entry is metadata-only |
| Upstream unavailable | `ok: false`, `UPSTREAM_UNAVAILABLE` | Source failed; no substitute served |

## 7. Provenance block

Every data-bearing response includes provenance. Proposed fields:

| Field | Type | Purpose |
| --- | --- | --- |
| `sourceName` | string | Human-readable source (OGD Platform India) |
| `sourceUrl` | string | Canonical source page, no key material |
| `datasetRef` | string | IndiaData catalogue identifier |
| `upstreamRef` | string \| null | Verified upstream reference, if recorded |
| `retrievedAt` | string (ISO 8601) | When IndiaData fetched the values |
| `sourceUpdatedAt` | string \| null | Source-reported update date, if known |
| `licence` | string \| null | Licence or terms, if recorded |
| `verificationStatus` | string | Catalogue status vocabulary value |
| `transformations` | string[] | Documented normalization steps applied |
| `coverage` | object \| null | Geography and period as recorded in the catalogue |

Provenance is derived from the catalogue plus the live fetch, never invented.
Unknown values are `null` with a warning, not a guess.

## 8. Pagination rules

| Rule | Proposal |
| --- | --- |
| Default page size | Small, conservative default (for example 20) |
| Maximum page size | Hard server-side cap; larger requests rejected or clamped |
| Parameters | `page` (1-based) and `pageSize`, both integer and bounded |
| Response block | `page`, `pageSize`, `hasMore`, `total` (nullable if unknown) |
| Total accuracy | `total` may be `null` when the source cannot give a reliable count |
| Truncation | Never silent; produces a warning and `hasMore: true` |
| Deep paging | Bounded; excessive offsets rejected rather than passed upstream |

## 9. Input validation limits

Proposed defaults, to be confirmed in configuration and covered by tests:

| Input | Rule |
| --- | --- |
| `query` | Trimmed string, bounded length, no control characters |
| `{id}` | Opaque catalogue ID with a strict pattern; unknown → `NOT_FOUND` |
| `page`, `pageSize` | Integers within fixed bounds; non-numeric rejected |
| Enum filters (category, geography) | Must match the published enumeration |
| Date filters | Strict ISO format and bounded range, if supported |
| Unknown parameters | Rejected, not ignored |
| Body | Not accepted on read endpoints; reject non-empty bodies |
| Duplicate parameters | Rejected |

Validation failures return `INVALID_PARAMETER` with a generic message. Rejected
input is not echoed back where it could reflect untrusted content.

## 10. Security requirements

- **No secrets client-side.** No key in any response, header, or bundle.
- **No key in logs.** Upstream URLs are redacted before logging.
- **No open proxy.** Upstream requests are built from fixed templates plus
  validated catalogue lookups; caller input never becomes a URL component.
- **Timeouts and size caps.** Every upstream call has an explicit timeout below
  the platform limit, and bodies are bounded; oversized responses fail with
  `RESPONSE_TOO_LARGE`.
- **Content handling.** Upstream content is untrusted data: parsed, not executed;
  no HTML rendered unescaped.
- **Least privilege and CORS.** Endpoints expose only what the UI needs, stay
  same-origin by default, and allow only intended methods.

## 11. Rate limiting and abuse prevention

| Control | Proposal |
| --- | --- |
| Per-client budget | Sliding window per IP/client, conservative default |
| Per-endpoint cost | Data endpoints weighted higher than metadata endpoints |
| Upstream protection | Server-side request budget so IndiaData cannot amplify load on OGD |
| Fail closed | Limit-store failure denies the request rather than allowing it |
| Response | `429` with `RATE_LIMITED` and a retry hint; no internal detail |
| Storage | Minimal, non-permanent; must not become a record store |

Thresholds are placeholders until load characteristics are known and an ADR is
approved.

## 12. Caching and response headers

- Caching is optional; any cache requires an approved ADR with TTL and scope.
- Cached entries retain original `retrievedAt`; they are never re-dated.
- Cache keys exclude secrets and include the dataset reference and normalized
  query shape.
- Proposed headers: explicit `Cache-Control` (short and public for metadata;
  private or no-store for data until justified) plus a request identifier.
- No cache may persist dataset records beyond its TTL or act as an archive.

## 13. Anti-patterns explicitly rejected

- `GET /api/proxy?url=…` or any caller-supplied upstream URL.
- Passing raw query strings through to OGD.
- Accepting upstream resource IDs from the client as authority.
- Returning upstream payloads unmodified with upstream field names.
- Serving demo data on upstream failure, or coercing missing values to `0`.
- Logging full upstream URLs that contain key-like parameters.
- Wildcard CORS on data endpoints.

## 14. Versioning and change policy

The envelope is a contract: breaking changes need a documented decision and a
migration note; additive fields are preferred over renames; error codes are stable
identifiers while messages may change; and contract changes are reflected here
before implementation, not after.

## 15. Status of the proposed surface

**Proposed — not implemented.** None of §3–§14 is built. The implemented endpoint
is described in §16.

## 16. Implemented endpoint — `GET /api/ogd/[resourceId]`

Implemented in Phase 2. It is the only server-side data endpoint, and it accepts
only resources present in the catalogue allow-list
(`src/data/catalogue/ogd-resources.ts`). It is deliberately narrow: a caller
supplies a resource identifier, never an upstream URL, path, host, or query.

### 16.1 Request

| Aspect | Rule |
| --- | --- |
| Method | `GET` only; other methods return `405` with `Allow: GET` |
| Path | `/api/ogd/{resourceId}` where `{resourceId}` must match the UUID pattern |
| Allow-list | The identifier must equal a catalogue resource ID; otherwise `404` |
| Query parameters | Only `limit` and `offset`; anything else returns `400` |
| `limit` | Integer 1–100, default 20; `limit=0`, negatives, fractions, and text rejected |
| `offset` | Integer 0–5000, default 0; negative and out-of-range values rejected |
| Duplicate parameters | Rejected with `400` |
| Body | Not read; the route is read-only |

### 16.2 Upstream call

- Base URL is fixed (`https://api.data.gov.in`); it is not configurable from the
  environment in production and is injectable only in tests.
- The server adds `api-key`, `format=json`, `limit`, and `offset`.
- Timeout: 8 seconds via an explicit `AbortController`; the timeout covers the
  whole exchange, including reading the body.
- Redirects are not followed (`redirect: "manual"`); a redirect response is treated
  as an upstream error so the key is never forwarded to another host. Response
  bodies are capped at 2,000,000 characters. The cap is enforced while the body is
  streamed, so a missing or dishonest `Content-Length` cannot force an unbounded
  buffer.
- The response must be JSON with a `records` (or `data`) array; malformed shapes
  fail instead of producing partial data. The authenticated shape was observed on
  2026-12-04 and matched the published field list; `total` is numeric and no
  update-time field was present.
- The key is read only by `src/lib/server/env.ts` (`import "server-only"`) from
  `DATA_GOV_IN_API_KEY`. It is never logged, returned, or serialized.
- Logging is limited to stable error codes. Upstream URLs, bodies, and headers are
  never logged.

### 16.3 Success response

```json
{
  "data": {
    "resource": { "catalogueId": "…", "resourceId": "…", "sourceUrl": "…", "limitations": [] },
    "fields": [{ "key": "…", "sourceName": "…", "label": "…", "type": "…", "unit": null }],
    "records": [{ "state": "…" }],
    "pagination": { "limit": 20, "offset": 0, "returned": 1, "total": null, "hasMore": false },
    "retrievedAt": "2026-12-04T12:00:00.000Z",
    "sourceUpdatedAt": null
  }
}
```

- Records use IndiaData field keys, mapped from the published source field names.
- Missing, empty, and omitted values are `null`; `0` and `"0"` are preserved.
- No numeric conversion, rounding, aggregation, or unit conversion is applied.
- `total` is `null` when the source does not report a usable count. When `total`
  is unknown, `hasMore` is a provisional heuristic: a full page reports `true`, so
  a full final page costs one extra empty request.
- `Cache-Control: no-store` is always set; nothing is persisted or cached.

### 16.4 Error responses

Errors use `{ "error": { "code": "…", "message": "…" } }` with a safe message.

| Code | HTTP | Cause |
| --- | --- | --- |
| `METHOD_NOT_ALLOWED` | 405 | Non-`GET` method |
| `INVALID_RESOURCE_ID` | 400 | Identifier does not match the UUID pattern |
| `RESOURCE_NOT_FOUND` | 404 | Identifier is valid but not in the allow-list |
| `INVALID_QUERY` | 400 | Unknown or duplicate query parameter |
| `INVALID_PAGINATION` | 400 | `limit`/`offset` outside the allowed range |
| `LIVE_DATA_UNAVAILABLE` | 503 | `DATA_GOV_IN_API_KEY` is not configured |
| `UPSTREAM_AUTH` | 502 | OGD rejected the server credentials |
| `UPSTREAM_TIMEOUT` | 504 | Upstream exceeded the timeout |
| `UPSTREAM_RATE_LIMITED` | 503 | Upstream returned `429` |
| `UPSTREAM_NOT_FOUND` | 502 | Upstream returned `404` |
| `UPSTREAM_UNAVAILABLE` | 502 | Upstream returned another error or was unreachable |
| `UPSTREAM_INVALID_RESPONSE` | 502 | Non-JSON, oversized, or structurally invalid response |
| `INTERNAL_ERROR` | 500 | Unclassified server failure |

No error body contains the key, an upstream URL, an upstream body, or a stack
trace.

### 16.5 Known limitations

- **No published production-grade rate limiting.** No reliable shared limiter is
  available without an external service, and an in-memory counter on serverless
  functions would give a false sense of protection. The endpoint relies on the fixed
  allow-list, bounded paging, timeouts, and size caps, but any anonymous client can
  still drive upstream calls and consume the shared OGD quota. Treat it as
  abuse-exposed until a shared limiter (platform WAF/edge control or external store)
  exists; do not give it broad public exposure before then.
  - **Prepared Vercel WAF rule (not published):** a narrowly scoped rate-limit
    rule for `/api/ogd/*` using IP-based counting with Fixed Window, 100 requests
    per 60-second window, action `Log` for observation. See §17 for exact
    dashboard steps. Hobby projects permit one WAF rate-limiting rule within the
    3-rule custom firewall limit. The rule is documented here for owner review and
    explicit approval before publishing.
- **Pagination boundary enforced at `MAX_OFFSET = 5000`.** The route never
  advertises `hasMore: true` when the next request would start beyond `MAX_OFFSET`.
  The frontend Next button is disabled accordingly. Tests cover offsets 4990, 5000,
  4995, and empty pages near the boundary.
- **An authenticated upstream response was observed on 2026-12-04**, through the
  deployed route. It returned HTTP 200 with `records` and a numeric `total`,
  matched the published field list, returned `Arrival_Date` as `DD/MM/YYYY`, and
  carried no update-time field. The catalogue entry is `verified-api` and the UI
  reflects that. Two source limitations remain visible in the UI: ordering is not
  guaranteed (the observed first page was from 2006), and missing-value sentinels
  beyond `null`/empty string have not been exhaustively observed.
- **The route runs on the Edge runtime in `bom1`.** Requests from Vercel's default
  `iad1` region were refused by the source (`ECONNREFUSED`); the Edge runtime
  executed in `bom1` (Mumbai) and reached it. Next.js 16 marks the Edge runtime as
  deprecated (`runtime = "edge"` is deprecated). A local Node.js test (running in
  the default `iad1` region) returned `502 UPSTREAM_AUTH`, confirming the source
  refuses the default region. A Node.js function deployed to `bom1` has **not** been
  tested — local development cannot target a specific Vercel region. The Edge
  runtime remains the working configuration; a follow-up will re-test when Next.js
  removes the deprecation or when a Node.js function can be deployed to `bom1` with
  the production key in a Preview deployment.
- **Production key isolation.** `DATA_GOV_IN_API_KEY` is read by
  `src/lib/ogd/env.ts` only in Vercel Production. Preview deployments return
  `LIVE_DATA_UNAVAILABLE` (503) unless explicitly opted in with
  `OGD_ALLOW_PREVIEW_KEY=true` (not recommended; a dedicated test key should be
  used). Local development uses `.env.local`. The key is never printed, logged,
  returned, or bundled.
- **One resource only.** This is not a general OGD proxy and does not expose the
  wider catalogue.
- **No persistence.** There is no database, cache, or historical archive; each
  request fetches current source data.

## 17. Prepared Vercel WAF rate-limiting rule (owner action required)

The following rule is documented for review and explicit approval before publishing.
It is **not** active on the live site.

| Aspect | Value |
| --- | --- |
| Scope | Project `indiadata` (Production) |
| Target | Request Path **Starts with** `/api/ogd/` |
| Action | **Rate Limit** → **Log** (observation only; change to `Too Many Requests (429)` after verification) |
| Algorithm | Fixed Window |
| Time window | 60 seconds |
| Request limit | 100 |
| Counting key | IP |
| Plan check | Hobby: 1 rate-limit rule within 3 custom rules. Pro: up to 40 custom rules. |

**Dashboard steps to review and publish:**

1. Open the Vercel dashboard → select the `indiadata` project.
2. In the sidebar, open **Firewall**.
3. Select **Configure** (top right) → **+ New Rule**.
4. Name: `Rate limit OGD API`.
5. **If** condition: **Request Path** → **Starts with** → `/api/ogd/`.
6. **Then** action: **Rate Limit**.
   - If prompted, review the **Rate Limiting Pricing** dialog → **Continue**.
   - Algorithm: **Fixed Window**.
   - Time Window: **60s**.
   - Request Limit: **100**.
   - Counting key: **IP**.
   - Follow-up action: **Log** (change to `Too Many Requests (429)` after observation period).
7. **Save Rule**.
8. Select **Review Changes** → review the summary → **Publish**.
9. Observe the Firewall overview for matching traffic before switching the action to `429`.

**Expected behavior when limit is exceeded (action = `Too Many Requests (429)`):**

- The client receives HTTP 429 with a standard WAF response.
- The frontend (`src/components/data/live-mandi-explorer.tsx`) surfaces the message: *"Too many requests were sent in a short time. Please wait a moment and try again. No data has been substituted."*
- The upstream OGD quota is not consumed for blocked requests.

**Plan notes:**
- WAF Rate Limiting is available on all plans (Hobby/Pro/Enterprise).
- Hobby projects can have one WAF Rate Limiting rule within their total of 3 custom firewall rules.
- Rate limit counters are tracked per-region; a client hitting the limit in one region may still have quota in another.
- The rule counts toward the project's custom rule limit (3 on Hobby, 40 on Pro).

Do not publish this rule without explicit owner approval.
