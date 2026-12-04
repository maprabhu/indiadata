# 0002 — Phase 2 server-side OGD integration

- **Status:** accepted (implementation); abuse-risk follow-up tracked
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
archive. Upstream calls use an 8-second timeout, refuse redirects, and enforce the
response cap while streaming the body, so an absent or dishonest `Content-Length`
cannot force an unbounded buffer. Missing values normalize to `null`; zero is
preserved.

The first catalogue entry is the OGD daily mandi price resource
`35985678-0d79-46b4-9ed6-6f13308a1d24`. Its published field list is recorded, and the
UI states that the source does not state a unit. The authenticated response was not
observed locally because the key exists only in Vercel. The entry is therefore
`connected-unconfirmed`: the UI labels it that way, and a successful live fetch is not
claimed until the authenticated response is observed, recorded, and promoted to
`verified-api` after deployment.

No in-memory rate limiter was added. Serverless instances do not share memory, so it
would give a false sense of protection. The endpoint is therefore documented as
abuse-exposed until a shared limiter (a platform WAF/edge control or an external
store) is in place; it should not be given broad public exposure before then.

## Consequences

- Adding a dataset means adding a verified catalogue entry, not a new endpoint.
- The allow-list is the security boundary and must be reviewed like code.
- Only one resource is exposed today; the route is not a general OGD proxy.
- A real rate limiter still needs an external service or platform control, and the
  endpoint is abuse-exposed until one exists.
- Authenticated upstream verification is a deployment-time task and an open item in
  `docs/DATA-DISCOVERY.md` §16. Until it is observed, the entry stays
  `connected-unconfirmed` and the UI says so.
- Upstream response shape, total semantics, and missing-value sentinels remain
  unverified until the first authenticated call; the adapter fails closed if they
  differ.
- `server-only` resolves through Next.js's bundled module alias, not a declared
  dependency. The boundary works today, but a framework upgrade must re-check it.
- Tests exercise the pure handler with mocked upstream responses; they need no key
  and never contact OGD.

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
