# 0002 — Phase 2 server-side OGD integration

- **Status:** accepted (implementation and deployed verification); abuse-risk follow-up tracked
- **Date:** 2026-12-04
- **Deciders:** Orchestrator, project owner
- **Supersedes:** none
- **Superseded by:** none

## Context

Phase 2 required a secure, server-side path to the OGD API and one catalogue-listed
dataset, to be verified before any live claim, without exposing the API key, building
an open proxy, or storing fetched records
(`AGENTS.md` §5–§6). The project owner authorized the phase and supplied the key
through the Vercel environment as `DATA_GOV_IN_API_KEY`.

Constraints that shaped the decision:

- The browser must never receive the key or call OGD.
- The endpoint must not accept a caller-supplied upstream URL, host, path, or
  arbitrary query string.
- Fetched dataset records must not be persisted.
- Missing values must remain distinct from zero.
- Only resources verified in the catalogue may be requested.
- No new dependency was justified for this phase.

## Options considered

1. **One route per dataset, with the resource fixed in the route.** Pros: smallest
   attack surface. Cons: a new route and client page for every dataset, which does
   not scale past a handful and duplicates validation.
2. **A single route keyed by a catalogue-validated resource identifier.** Pros: one
   validation path, an explicit allow-list, and no caller control over host or path.
   Cons: the identifier is visible in the URL (acceptable, it is public) and the
   allow-list must be maintained.
3. **A generic proxy accepting an upstream URL or path.** Pros: flexible. Cons:
   explicitly forbidden by `AGENTS.md` §6.4; an SSRF and abuse risk.

## Decision

Use option 2. `GET /api/ogd/[resourceId]` accepts only a UUID-shaped identifier that
must exist in `src/data/catalogue/ogd-resources.ts`. The upstream base URL is a fixed
constant, not an environment variable. The route accepts only `limit` and `offset`,
both bounded integers.

The implementation is split into a pure client/handler pair (injectable `fetch` and
key for tests) and a `server-only` wrapper that reads `DATA_GOV_IN_API_KEY`. Only the
wrapper touches `process.env`.

Responses are `Cache-Control: no-store`; there is no cache, database, or record
archive. Upstream calls use an 8-second timeout, do not follow redirects, and enforce
the response cap while streaming the body, so an absent or dishonest `Content-Length`
cannot force an unbounded buffer. The timeout covers the whole exchange, including the
body read. Redirects are rejected rather than followed because the key travels in the
query string and must not be forwarded to another host. Missing values normalize to
`null`; zero is preserved.

The route runs on the Edge runtime. Vercel's default `iad1` region was refused by the
source (`ECONNREFUSED`); the Edge runtime executed in `bom1` (Mumbai) and reached it.
Next.js currently marks the Edge runtime as deprecated, so this is a tracked
deployment constraint rather than a permanent preference.

The first catalogue entry is the OGD daily mandi price resource
`35985678-0d79-46b4-9ed6-6f13308a1d24`. Its published field list is recorded, and the
UI states that the source does not state a unit. An authenticated HTTP 200 response
was observed on the deployed route on 2026-12-04; the response shape, numeric `total`,
absent update-time field, `DD/MM/YYYY` arrival dates, and lack of guaranteed ordering
were recorded in `docs/DATA-DISCOVERY.md` §16.1. The entry is therefore `verified-api`,
with the ordering and sentinel limitations shown in the UI.

No in-memory rate limiter was added. Serverless instances do not share memory, so it
would give a false sense of protection. The endpoint is therefore documented as
abuse-exposed until a shared limiter (a platform WAF/edge control or an external
store) is in place; it should not be given broad public exposure before then.

A Vercel WAF rate-limiting rule is prepared for `/api/ogd/*` using IP-based Fixed
Window (100 requests / 60s, action `Log` for observation). It is documented in
`docs/API-CONTRACTS.md` §17 for owner review and explicit approval; it is not
published.

Production key isolation is enforced by the key reader
(`src/lib/ogd/env.ts`): when `VERCEL_ENV=preview` and `OGD_ALLOW_PREVIEW_KEY` is
not `true`, the key is treated as absent and the route returns
`LIVE_DATA_UNAVAILABLE` (503). Local development uses `.env.local`; the production
key is scoped to Vercel Production only.

Pagination boundary: `MAX_OFFSET = 5000` is enforced. The route never advertises
`hasMore: true` when the next request would start beyond `MAX_OFFSET`. The
frontend Next button is disabled accordingly. Tests cover offsets 4990, 5000,
4995, and empty pages near the boundary.

## Consequences

- Adding a dataset means adding a verified catalogue entry, not a new endpoint.
- The allow-list is the security boundary and must be reviewed like code.
- Only one resource is exposed today; the route is not a general OGD proxy.
- A real rate limiter still needs an external service or platform control, and the
  endpoint is abuse-exposed until one exists. A prepared WAF rule is documented
  for owner review.
- Authenticated upstream verification was observed on the deployed route on
  2026-12-04 and recorded in `docs/DATA-DISCOVERY.md` §16.1; the entry is
  `verified-api`.
- The source does not guarantee ordering, and the observed first page was from 2006.
  The UI computes and shows the date range of the returned rows and warns that the
  page may not contain the latest prices. IndiaData does not sort the source.
- Missing-value sentinels beyond `null`/empty string remain unverified; values are
  preserved as published and the limitation is shown in the UI.
- The Edge runtime is required by the source's regional refusal today, but Next.js
  marks it deprecated. A local Node.js test (running in the default `iad1` region)
  returned `502 UPSTREAM_AUTH`, confirming the source refuses the default region.
  A Node.js function deployed to `bom1` has **not** been tested — local development
  cannot target a specific Vercel region. The Edge runtime remains the working
  configuration; a follow-up will re-test when Next.js removes the deprecation or
  when a Node.js function can be deployed to `bom1` with the production key in a
  Preview deployment.
- `server-only` resolves through Next.js's bundled module alias, not a declared
  dependency. The boundary works today, but a framework upgrade must re-check it.
- Tests exercise the pure handler with mocked upstream responses; they need no key
  and never contact OGD.
- Production credentials are never shared with Preview deployments. The key reader
  enforces this in code as defence in depth.

## Compliance notes

- `AGENTS.md` §4: provenance, published fields, units, and limitations are recorded;
  missing values stay `null`; no statistic is fabricated.
- `AGENTS.md` §5: no permanent database or fetched-record store; fetch on demand.
- `AGENTS.md` §6: server-only key, strict validation, no unrestricted proxy,
  timeouts and size caps, safe errors, no key in logs or bundles.
- `AGENTS.md` §12: Phase 2 only; the wider catalogue and later phases are untouched.

## References

- `docs/API-CONTRACTS.md` §16
- `docs/DATA-DISCOVERY.md` §16
- `docs/ARCHITECTURE.md` §2.1, §6–§7, §10
- `docs/TASKS.md` Phase 2
