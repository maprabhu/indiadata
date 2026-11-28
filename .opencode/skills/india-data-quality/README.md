# india-data-quality — skill placeholder

**Status:** Placeholder only. No `SKILL.md` exists yet, so this is **not** an active
or registered skill. Do not treat it as installed guidance.

## Intended purpose

Capture India-specific data-quality checks so agents avoid common interpretation and
comparability mistakes.

## Planned contents

- Unit conventions: lakh, crore, percent, per-1000, per-capita bases.
- Fiscal year vs calendar year handling and labelling.
- State/UT naming changes and reorganisation over time.
- District boundary and naming changes; comparability caveats.
- Census vs sample survey vs administrative estimates.
- Rural/urban splits, population bases, and normalisation choices.
- Missing, suppressed, not-applicable, and provisional values.
- Rounding, inflation adjustment, and derived-metric documentation.
- Source attribution and vintage/update-date checks.
- Checklist before comparing two datasets.

## Integration gate

Awaiting a reviewed `skills.sh` source. Before activation:

1. Review the source and full contents.
2. Check compatibility with OpenCode V2 skills.
3. Assess security and prompt-injection risk.
4. Confirm relevance and overlap with `docs/DATA-DISCOVERY.md`.
5. Adapt the instructions to `AGENTS.md` and IndiaData's data rules.
6. Obtain approval before creating `SKILL.md`.

This skill must never justify fabricated values, silent unit conversion, or
comparisons across incompatible geographies or periods.
