# IndiaData — API Contracts

> **Proposed contract — not implemented.**
> No endpoint in this document exists. These are planned contracts for review
> during Stage 1. JSON fragments are *shape illustrations only*: not captured
> responses, and no identifier, field, or value in them is real. Upstream OGD
> paths, parameters, and resource identifiers are deliberately absent because
> none have been verified.

**Status:** Proposed. Nothing built.
**Owner (planned):** backend.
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

Planned IndiaData routes. Names may change; none is implemented.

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

## 15. Status

**Proposed contract — not implemented.** No route handler exists, no upstream call
has been made, and no dataset is verified or connected. All limits, codes, and
shapes are proposals for review.
