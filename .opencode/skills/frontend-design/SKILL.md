---
name: frontend-design
description: Craft guidance for building IndiaData's UI - typography, layout, spacing, hierarchy, motion, and interface copy - with deliberate, professional choices instead of templated defaults. Use when building or reshaping any page, component, chart frame, or visual system.
license: Apache-2.0. Complete terms in LICENSE.txt. Adapted from anthropics/skills; see SOURCE.md.
---

# Frontend Design (IndiaData adaptation)

This skill is a craft reference, not a brand authority. `AGENTS.md` and
`docs/UI-DESIGN.md` always win. Where this file and those documents disagree, follow
them and treat this file as wrong.

**IndiaData is an independent public-data tool, not a design showcase.** The design
should read as a careful reference product: clear, calm, factual, non-promotional. The
data and its provenance are the focal point. Distinctiveness here means a considered,
consistent, trustworthy interface - not a bold visual statement.

## Non-negotiable constraints

These override every aesthetic suggestion below.

1. **Never fabricate data in the UI.** No invented numbers, placeholder statistics,
   fake rankings, or illustrative charts presented as real. If verified data is not
   available, show an honest empty or pending state - never fill the gap with a
   plausible-looking figure.
2. **Demonstration data must be labelled** "Demonstration data - not a real statistic"
   and must not be the default experience.
3. **Missing is not zero.** Render missing, suppressed, not-applicable, and not-loaded
   values distinctly (see `docs/UI-DESIGN.md` §11.1). Never coerce to `0`.
4. **Provenance travels with the data.** Every data surface carries source name,
   source URL, dataset/resource identifier, retrieval time, and licence where
   available. A footer-only attribution is not enough.
5. **Units and periods are always visible**, in the original scale, never silently
   converted or rescaled.
6. **Never imply government affiliation.** No emblems, seals, flags, official
   insignia, or imitation of the OGD portal's chrome. Include the independence note.
7. **Accessibility is a requirement, not polish.** WCAG 2.2 AA baseline: semantic
   structure, keyboard operability, visible focus, text alternatives for charts, no
   colour-only meaning, `prefers-reduced-motion` respected.
8. **No dark patterns.** No hidden caveats, no misleading axes, no truncated axes or
   labels, no forced sign-ups, no decorative motion that cannot be reduced.

## Ground the design in the subject matter

IndiaData's subject matter is Indian public statistics: states and districts, sectors,
time periods, units such as lakh, crore, percent and per-1000, and the awkward reality
of partial, provisional, and incompatible data. Good design here makes those realities
legible rather than hiding them. Design for the journalist checking a figure, the
student comparing states, and the analyst reading a trend - not for a portfolio.

Build with real content shapes: dataset titles, coverage notes, verification badges,
units, caveats, and source blocks. If you need sample content while designing, use
clearly-labelled demonstration data only.

## Design principles

**Typography.** One sans-serif family for UI and data (system stack by default); no
decorative or display faces. Use tabular numerals for tables, rankings, and aligned
metrics. Follow the proposed scale in `docs/UI-DESIGN.md` §4 (roughly 12/14/16/20/24/
32/40 px), body line height around 1.5, line length 70-80 characters. Metadata and
units sit in smaller muted text but never below accessible size. Type carries
hierarchy through weight, size, and spacing - not through novelty.

Avoid the common generated-page tells: accenting a single word in a heading with a
different colour or italic, all-caps eyebrow labels above every section, and
decorative labels that add no information.

**Visual structure is information.** Borders, dividers, numbering, and labels should
encode something real - a grouping, a sequence, a status, a hierarchy. Use numbered
markers only when the content genuinely is a sequence. Keep one consistent content
container, a predictable grid, and clear separation between navigation, content, and
attribution.

**Colour carries meaning.** Use the proposed palette in `docs/UI-DESIGN.md` §3. Navy
and blue carry the identity; saffron and green are sparing accents, never large fills.
Status colours (verified, caveat, error) must always be paired with a text label, never
colour alone. Verify WCAG AA contrast for every pairing.

**Charts and data surfaces.** A chart is not decoration. Every chart needs a title,
unit, period, legend where relevant, caveat slot, and source slot. Provide a data-table
fallback and a text alternative. Do not truncate axes or labels in a way that distorts
the reading. Skip or gap missing points; never plot them at zero.

**Motion.** Prefer almost none. Use motion only to confirm an action or show what
changed, never as ambient decoration, parallax, or auto-playing sequences. Respect
`prefers-reduced-motion` and keep the reduced variant fully usable.

**Copy.** Words are design content. Write in plain, active, sentence-case language from
the user's perspective. A control says exactly what it does ("Show datasets", not
"Submit"), and keeps that name through the flow. Errors explain what happened and how
to fix it without apologising vaguely. Empty states invite the next honest action and
never invent data. State limitations plainly, near the value, not buried in a
footnote. Match tone to the brand: clear, calm, factual, non-promotional.

## Process

1. **Read the constraints first.** `AGENTS.md`, `docs/UI-DESIGN.md`, and the relevant
   component contracts. Confirm which data states the surface must handle (verified,
   unverified, missing, suppressed, provisional, error, empty, loading).
2. **Plan before building.** Sketch the layout (ASCII wireframes are fine), the type
   and spacing scale, the colour roles, and the hierarchy. Identify the one thing the
   page is for and make that the clearest element.
3. **Check the plan against the constraints.** Remove anything that decorates without
   informing, any implied affiliation, any unlabelled data, and any accessibility
   regression. State what you changed and why.
4. **Build to the quality floor without announcing it:** responsive down to mobile,
   visible keyboard focus, reduced motion respected, accessible contrast, semantic
   markup, no horizontal page scroll, touch targets at least 44x44 px.
5. **Self-critique with evidence.** Where the environment supports it, take
   screenshots and review them. Verify at each breakpoint. Do not report a design as
   complete unless you have actually rendered and inspected it.

## Restraint

Spend boldness in one place at most, and only where it serves comprehension. Keep the
surrounding interface quiet and disciplined. Cut decoration that does not help someone
find, read, compare, or trust a number. A calm, consistent, well-typeset data product
is the goal - not a memorable aesthetic.

## Related

- `AGENTS.md` - canonical rules (highest authority)
- `docs/UI-DESIGN.md` - brand, palette, typography, components, accessibility, data display
- `docs/PROJECT.md` - vision and scope
- `SOURCE.md` - upstream source, licence, and adaptation notes
