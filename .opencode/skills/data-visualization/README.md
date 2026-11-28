# data-visualization — skill placeholder

**Status:** Placeholder only. No `SKILL.md` exists yet, so this is **not** an active
or registered skill. Do not treat it as installed guidance.

## Intended purpose

Define how IndiaData turns verified data into honest, accessible charts and maps
using Apache ECharts and Leaflet.

## Planned contents

- Chart selection guidance by question type (trend, comparison, distribution,
  ranking, composition, geography).
- ECharts configuration conventions and reusable wrapper patterns.
- Leaflet map conventions for state and district coverage.
- Handling missing, partial, suppressed, and provisional data.
- Units, scales, axis labels, legends, and source captions.
- Colour and contrast rules, including colour-blind-safe palettes.
- Responsive behaviour and small-screen fallbacks.
- Performance guidance (data volume, rendering, cleanup).
- Accessibility: text alternatives, data tables, keyboard interaction.

## Integration gate

Awaiting a reviewed `skills.sh` source. Before activation:

1. Review the source and full contents.
2. Check compatibility with OpenCode V2 skills.
3. Assess security and prompt-injection risk.
4. Confirm relevance and overlap with `docs/UI-DESIGN.md`.
5. Adapt the instructions to `AGENTS.md` and the planned visualization layer.
6. Obtain approval before creating `SKILL.md`.

This skill must never encourage misleading axes, fabricated data, or treating
missing values as zero.
