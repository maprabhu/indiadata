# IndiaData — UI Design

**Status:** Stage 1 — proposal only. No component, page, style, or token described here
exists yet. Everything is planned and subject to change during Phase 1.

**Scope note:** This document defines intent and rules for future UI work. It does not
describe implemented behaviour. [`AGENTS.md`](../AGENTS.md) takes precedence over it.

---

## 1. Brand

| Item | Value |
| --- | --- |
| Name | IndiaData |
| Tagline | Discover India through numbers. |
| Positioning | Independent public-data exploration and visualization |
| Tone | Clear, calm, factual, non-promotional |

The brand should read as a careful reference tool. It must never look like, or be
mistaken for, an official government portal.

## 2. Visual direction

Proposed qualities:

- **Modern** — current layout and type conventions, without trend-chasing.
- **Professional** — restrained surfaces, generous spacing, no gimmicks.
- **Clean** — one idea per section; strong alignment; visible hierarchy.
- **Data-centric** — the data and its provenance are the focal point, not decoration.
- **Accessible** — contrast, focus, and structure are design requirements, not polish.
- **Responsive** — designed mobile-first and verified at every breakpoint.
- **Trustworthy** — provenance and limitations are always visible near the data.
- **Minimal visual clutter** — no ornamental graphics, stock imagery, or gradients
  used purely for decoration.

Layout principles: a consistent content container, a predictable grid, generous
whitespace, and clear separation between navigation, content, and attribution.

## 3. Proposed palette

Colour carries meaning, so the palette is small and deliberate. Accents are muted on
purpose so the product does not resemble a flag or an official emblem.

| Token | Proposed value | Intended use |
| --- | --- | --- |
| `ink-900` | `#0B1B2B` | Primary text, headings |
| `navy-800` | `#0E2A47` | Primary brand surface, header |
| `blue-600` | `#1B5C9B` | Primary interactive elements, links |
| `blue-500` | `#2A76BE` | Hover and focus accents |
| `saffron-500` | `#D98324` | Subtle highlight accent, sparing use |
| `green-600` | `#2C7A5B` | Verified/positive accent |
| `amber-600` | `#A8620F` | Caveat and provisional-data accent |
| `red-600` | `#A63A32` | Error states |
| `bg-50` | `#F7F9FB` | Page background |
| `surface` | `#FFFFFF` | Cards and panels |
| `border` | `#DDE5ED` | Dividers and outlines |
| `muted-600` | `#5A6B7C` | Secondary text and metadata |

Rules: navy/blue carries the identity; saffron and green are accents only, never large
fills; every pairing must meet WCAG AA contrast; colour is never the only signal.

## 4. Typography (proposed)

- One sans-serif family for UI and data; system font stack by default, no decorative
  or display typefaces.
- Tabular numerals for tables, rankings, and aligned metrics.
- Type scale roughly 12 / 14 / 16 / 20 / 24 / 32 / 40 px; body line height 1.5; line
  length capped around 70–80 characters.
- Units and metadata in smaller, muted text — but never below accessible size.

## 5. Avoid list

Explicitly avoid:

1. Copying the visual style, layout, or chrome of the official government portal.
2. Government emblems, seals, flags, or any official insignia.
3. Any wording, badge, or styling that implies official affiliation or endorsement.
4. Excessive decoration: ornamental borders, drop shadows on everything, busy patterns.
5. Fake or illustrative real-world data presented as if it were a statistic.
6. Auto-playing animation, parallax, or motion that cannot be reduced.
7. Dark patterns: forced sign-ups, hidden caveats, misleading chart axes.
8. Truncated axes or truncated labels that distort the reading of a chart.

## 6. Planned navigation

| Item | Purpose | Status |
| --- | --- | --- |
| Explore | Dataset discovery and search | Planned |
| States | State and district views | Planned |
| Categories | Thematic dashboards | Planned |
| Insights | Rankings, comparisons, trends | Planned |
| About | Independence, sources, methodology | Planned |

Proposed behaviour: a persistent header with the wordmark and these five items; a
drawer on small screens; the current section marked with text plus styling, not colour
alone; an independence note reachable from the header or footer.

## 7. Planned reusable components

None of these exist. They are proposed as the shared vocabulary for later phases.

| Component | Intended role |
| --- | --- |
| `AppHeader` | Wordmark, primary navigation, mobile trigger |
| `PrimaryNav` / `MobileNavDrawer` | Section navigation, keyboard operable |
| `PageShell` | Container, spacing, breadcrumb slot, footer slot |
| `Breadcrumbs` | Location within the catalogue hierarchy |
| `DatasetCard` | Title, summary, coverage, unit, verification status |
| `VerificationBadge` | Verified / unverified / planned — always with a text label |
| `ProvenanceBlock` | Source name, URL, identifier, retrieval time, licence |
| `StatTile` | Single metric with unit, period, and source |
| `ChartFrame` | Title, subtitle, unit, legend, caveat, and source slot |
| `DataTable` | Accessible, sortable table; text alternative to charts |
| `MissingValueCell` | Distinct rendering for missing, suppressed, not applicable |
| `FilterBar` / `SearchInput` | Discovery controls with labelled inputs |
| `CategoryPill` / `StateSelector` | Navigation and filtering affordances |
| `LimitationNote` | Inline caveat about coverage, period, or compatibility |
| `EmptyState` / `ErrorPanel` | Honest states without fake fallback data |
| `AppFooter` | Independence statement, source links, document links |

Component rules: typed props, no hidden data fetching, no embedded copy that asserts
unverified facts, and no component that renders a chart without a unit and source slot.

## 8. Planned homepage sections

Described for later phases; not implemented.

1. **Independence statement** — near the top: independent project, not a government
   site, source is the OGD Platform India.
2. **Hero** — name, tagline, one-sentence purpose, and a search entry point.
3. **Entry points** — three or four cards linking to Explore, States, Categories,
   Insights.
4. **Featured verified datasets** — drawn only from catalogue entries marked verified.
5. **Category preview** — the proposed categories with their current data coverage.
6. **How the data works** — a short explainer on provenance, units, and limitations.
7. **Footer** — independence note, source attribution, and links to About and docs.

If verified data is not yet available for a section, the section should be omitted or
shown as explicitly pending — never filled with invented numbers.

## 9. Accessibility principles

Target: WCAG 2.2 AA as the working baseline.

- Semantic landmarks and a logical heading order on every page.
- Full keyboard operability, including navigation, filters, tables, and charts.
- Visible focus indicators that meet contrast requirements.
- Text alternatives for every chart and map, plus a data-table fallback.
- No meaning conveyed by colour alone; pair colour with text or pattern.
- Minimum 4.5:1 contrast for body text and 3:1 for large text and UI boundaries.
- Labelled form controls, clear error identification, and helpful error text.
- Support 200% zoom and reflow without loss of content.
- Respect `prefers-reduced-motion`; keep motion minimal by default.
- Plain language: short sentences, expanded abbreviations, no unexplained jargon.
- Skip link to main content; no keyboard traps in drawers or dialogs.

## 10. Responsive behaviour

Proposed mobile-first breakpoints: `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px.

| Area | Small screens | Larger screens |
| --- | --- | --- |
| Navigation | Drawer behind a labelled trigger | Inline header items |
| Grid | Single column | Two to four columns |
| Charts | Stacked, simplified labels, full width | Side by side where comparable |
| Tables | Horizontal scroll or stacked rows | Full table with sticky header |
| Filters | Collapsible panel | Persistent sidebar or toolbar |
| Provenance | Directly under the data | Same position, wider layout |

Rules: charts must resize without clipping labels; no horizontal page scroll; touch
targets at least 44×44 px; the primary action stays reachable on small screens.

## 11. Data display rules

These are UI expressions of the data-integrity rules in `AGENTS.md`.

### 11.1 Missing versus zero

| State | Proposed display | Never |
| --- | --- | --- |
| Zero | `0` with unit | — |
| Missing | `—` plus "Not available" | Show as `0` |
| Suppressed | "Suppressed" with reason if known | Show as `0` or blank |
| Not applicable | "Not applicable" | Show as `0` |
| Not yet retrieved | "Not loaded" with a retry affordance | Show a placeholder number |

Charts must skip missing points or show a gap, never plot them at zero. Legends and
tooltips must state the value status in words.

### 11.2 Units

- Always show the original unit and scale (for example lakh, crore, percent, per-1000).
- Never convert or rescale silently; any conversion needs a documented note in the UI.
- Keep units next to values in tables, tiles, axes, and tooltips.
- Do not abbreviate units in a way that changes meaning; expand on first use.
- Preserve source precision; do not imply precision the source does not have.

### 11.3 Provenance

Every data surface should carry: dataset title, source name, source URL, dataset or
resource identifier, retrieval timestamp, and licence or terms where available.
Provenance belongs next to the data, not only in a footer or footnote.

### 11.4 Source attribution

- Attribute the OGD Platform India explicitly wherever data is shown.
- Link to the source dataset page, not only the portal home page.
- State clearly that IndiaData is independent and does not own the source data.
- Preserve source metadata, units, and dates verbatim where displayed.
- Where a value is derived, state the transformation and mark it as derived.

### 11.5 Comparison and caveats

- Show a compatibility note when datasets differ in geography, period, unit, or
  definition; do not compare them silently.
- Label provisional, estimated, or stale data near the value.
- State the period and revision status of every trend.
- Rank only within a single compatible series, and state the methodology.

Related: [`AGENTS.md`](../AGENTS.md) (canonical rules), [`PROJECT.md`](./PROJECT.md)
(vision and scope), [`ROADMAP.md`](./ROADMAP.md) (planned phases).
