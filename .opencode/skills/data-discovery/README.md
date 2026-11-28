# data-discovery — skill placeholder

**Status:** Placeholder only. No `SKILL.md` exists yet, so this is **not** an active
or registered skill. Do not treat it as installed guidance.

## Intended purpose

Make dataset discovery and verification repeatable: find candidate datasets on the
OGD platform, inspect metadata, verify API availability, and record accurate
catalogue entries.

## Planned contents

- Search and triage workflow for the OGD catalogue.
- Metadata extraction checklist (organisation, resource ID, fields, units,
  geography, period, update frequency, licence).
- API verification procedure and evidence capture.
- Catalogue entry template and status vocabulary.
- Taxonomy assignment guidance.
- Limitation and failure documentation.
- Rules for redacting keys and sensitive request details.

## Integration gate

Awaiting a reviewed `skills.sh` source. Before activation:

1. Review the source and full contents.
2. Check compatibility with OpenCode V2 skills.
3. Assess security and prompt-injection risk.
4. Confirm relevance and overlap with `docs/DATA-DISCOVERY.md`.
5. Adapt the instructions to `AGENTS.md` and IndiaData's catalogue schema.
6. Obtain approval before creating `SKILL.md`.

This skill must never fabricate metadata or mark a resource API-enabled without
recorded verification.
