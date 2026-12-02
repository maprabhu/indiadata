# IndiaData

**Discover India through numbers.**

IndiaData is an independent public-data exploration and visualization platform. It
makes Indian government datasets easier to discover, explore, compare, understand,
and visualize.

> **Status: Phase 1 — frontend foundation complete.** The application shell, design
> system, homepage, route shells, demo-only search, and Playwright tests are implemented
> and verified. No live OGD API connection, database, or real dataset exists yet; all
> data shown is clearly labelled demonstration content.

## Vision

Indian public data is often available but hard to find, interpret, and compare.
IndiaData aims to provide a trustworthy layer over official open datasets: clear
provenance, honest handling of missing values, compatible comparisons, and
accessible visualizations.

IndiaData is **not** a government website and has no official affiliation with the
Open Government Data Platform or any government body.

## Current development status

| Area | Status |
| --- | --- |
| Project foundation (structure, rules, agents, docs) | Complete (pending owner review) |
| UI foundation and responsive layout | Complete (Phase 1) |
| OGD API integration | Not started |
| Dataset catalogue | Not started |
| Exploration pages and visualizations | Not started |

See [`docs/TASKS.md`](docs/TASKS.md) for the live task tracker and
[`docs/ROADMAP.md`](docs/ROADMAP.md) for the planned phases.

## Planned technology stack

- **Framework:** Next.js (App Router), React, TypeScript (strict)
- **Styling:** Tailwind CSS
- **Charts:** Apache ECharts
- **Maps:** Leaflet (where appropriate)
- **Server API:** Next.js Route Handlers
- **Data source:** Open Government Data (OGD) Platform India
  ([data.gov.in](https://data.gov.in/), [api.data.gov.in](https://api.data.gov.in/))
- **Testing:** Playwright Test; Playwright MCP configured for agent-driven browser testing
- **Tooling:** Git/GitHub, OpenCode
- **Deployment:** Vercel (initial target)

## Project structure

```text
indiadata/
├── AGENTS.md              # Canonical project rules for all agents
├── README.md
├── opencode.json          # OpenCode project configuration
├── .env.example           # Environment variable names only
├── .opencode/
│   ├── agents/            # Orchestrator and specialist agents
│   ├── commands/          # /plan, /implement, /review, /test
│   └── skills/            # Two active skills; four placeholders
├── docs/                  # Project, architecture, API, design, testing docs
│   └── decisions/         # Architecture decision records
├── src/                   # Application source
│   ├── app/               # Next.js App Router routes and global styles
│   ├── components/        # Reusable UI, layout, data, chart, and search components
│   ├── config/            # Site, category, and state configuration
│   ├── data/demo/         # Clearly labelled demonstration catalogue and chart data
│   ├── lib/               # Client-safe helpers (search, class names)
│   └── types/             # Shared TypeScript types
├── scripts/               # Dataset discovery and verification tooling
├── tests/                 # Unit and integration tests
├── e2e/                   # Playwright end-to-end tests
└── public/                # Static assets
```

## Roadmap

The roadmap is planned, not completed:

1. UI foundation and responsive layout — **complete (Phase 1)**
2. OGD API integration and secure API layer
3. Dataset discovery and verified metadata catalogue
4. Dataset exploration and detail pages
5. Reusable dynamic visualization engine
6. Category dashboards
7. State dashboards and geographic exploration
8. Insights, rankings, comparisons, trends, and maps
9. Homepage refinement and data-driven content
10. Reliability, performance, testing, SEO, and deployment

Each phase starts only after an approved plan. Details and exit criteria are in
[`docs/ROADMAP.md`](docs/ROADMAP.md).

## Data source

IndiaData is designed around the Open Government Data (OGD) Platform India. Data is
fetched on demand from source APIs through a server-side layer. The initial
architecture has **no permanent database** for fetched dataset records or historical
data; only a verified metadata catalogue is kept in the repository.

A dataset is presented as API-connected only after its endpoint and response shape
have been verified and recorded.

## Data integrity principles

- Never fabricate statistics, datasets, sources, or API availability.
- Clearly label demonstration data; never present it as real data.
- Preserve source attribution, metadata, units, and dates.
- Never treat missing values as zero.
- Explain limitations when datasets are not directly comparable.
- Document every transformation and calculation.

These principles are mandatory and are defined in full in [`AGENTS.md`](AGENTS.md).

## Development workflow

1. Read [`AGENTS.md`](AGENTS.md) before changing anything.
2. Use `/plan` to scope work and `/implement` to execute an approved plan.
3. Use `/review` for independent security, quality, and data-integrity review.
4. Use `/test` to run the relevant tests and report actual results.
5. Update [`docs/TASKS.md`](docs/TASKS.md) only after verification.

Agents and responsibilities are described in
[`docs/AGENT-WORKFLOW.md`](docs/AGENT-WORKFLOW.md).

## Getting started

Phase 1 runs locally with Node.js 20+ and npm.

```sh
npm install
npm run dev        # http://localhost:3000
```

Quality checks:

```sh
npm run typecheck  # tsc --noEmit
npm run lint       # eslint .
npm run build      # next build
npm run test:e2e   # builds, then starts the app and runs Playwright
```

Environment variables are documented in `.env.example`; copy it to `.env.local` and
leave values empty until a later phase needs them. No OGD key is used in Phase 1.

### What you will see

- A homepage with a labelled demonstration catalogue search, category shortcuts, an
  honest map placeholder, a demo chart with a data-table fallback, state previews,
  dataset cards, and an insights preview.
- Route shells for `/explore`, `/states`, `/categories`, `/insights`, `/about`,
  `/sources`, `/how-it-works`, `/disclaimer`, `/privacy`, and `/contact`.
- Every demo record and chart is labelled "Demonstration data — not a real statistic".

### What is deliberately absent

- No OGD API connection, API key, proxy endpoint, or database.
- No state dashboards, comparisons, rankings, or real charts.
- No claim that any dataset is verified or live.

## Licence

Not yet chosen. Source datasets remain subject to their own terms and attribution
requirements.
