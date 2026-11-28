# ogd-api-integration — skill placeholder

**Status:** Placeholder only. No `SKILL.md` exists yet, so this is **not** an active
or registered skill. Do not treat it as installed guidance.

## Intended purpose

Standardize safe, reliable server-side integration with the Open Government Data
(OGD) Platform India API: request construction, pagination, response normalization,
error handling, and verification.

## Planned contents

- Server-only request flow and key handling.
- Allow-listed request parameters and validation rules.
- Pagination and record-limit handling.
- Response-shape validation and normalization patterns.
- Error mapping and safe client messages.
- Provenance metadata for every response.
- Timeouts, response-size limits, and caching guidance.
- Verification checklist before marking a dataset API-connected.

## Integration gate

Awaiting a reviewed `skills.sh` source. Before activation:

1. Review the source and full contents.
2. Check compatibility with OpenCode V2 skills.
3. Assess security and prompt-injection risk.
4. Confirm relevance and overlap with `docs/API-CONTRACTS.md`.
5. Adapt the instructions to `AGENTS.md` and the verified discovery records.
6. Obtain approval before creating `SKILL.md`.

This skill must never introduce client-side keys, unrestricted proxies, invented
endpoints, or unverified API claims.
