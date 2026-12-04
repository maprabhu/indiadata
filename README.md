# IndiaData

**Discover India through numbers.**

IndiaData is an independent public-data exploration and visualization platform. It
makes Indian government datasets easier to discover, explore, compare, understand,
and visualize.

> **Status: Phase 1 implemented (acceptance pending); Phase 2 — one OGD connection
> implemented and verified.** The application shell,
> design system, route shells, demo-labelled search, and Playwright tests are in place.
> One catalogue-listed OGD resource (daily mandi prices) is requested on demand through
> IndiaData's server; an authenticated response was observed on the deployed route on
> 2026-12-04, and the rest of the catalogue remains clearly labelled demonstration
> content. There is no database. The page shows the returned date range and an ordering
> caveat because the source does not promise newest-first results.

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
| UI foundation and responsive layout | Implemented — Phase 1 (acceptance pending) |
| OGD API integration | One catalogue-listed resource implemented as `verified-api` — Phase 2; authenticated HTTP 200 observed on the deployed route |
| Dataset catalogue | One `verified-api` entry; broader catalogue not started |
| Exploration pages and visualizations | Dataset table implemented; charts and comparisons not started |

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
│   ├── data/
│   │   ├── demo/          # Clearly labelled demonstration catalogue and chart data
│   │   └── catalogue/     # Verified OGD resource allow-list and provenance
│   ├── lib/               # Search helpers, OGD client/handler, server-only env
│   └── types/             # Shared TypeScript types
├── scripts/               # Dataset discovery and verification tooling
├── tests/                 # Unit and integration tests
├── e2e/                   # Playwright end-to-end tests
└── public/                # Static assets
```

## Roadmap

The roadmap is planned, not completed:

1. Frontend Foundation & UI — **implemented, acceptance pending (Phase 1)**
2. OGD API Integration — **one catalogue-listed resource implemented and verified as `verified-api` (Phase 2)**
3. Dataset Discovery
4. Dataset Exploration
5. Visualization Engine
6. Category Dashboards
7. State Exploration
8. Insights
9. Homepage Refinement
10. Production Readiness

Each phase starts only after an approved plan. Details and exit criteria are in
[`docs/ROADMAP.md`](docs/ROADMAP.md).

## Data source

IndiaData is designed around the Open Government Data (OGD) Platform India. Data is
fetched on demand from source APIs through a server-side layer. The initial
architecture has **no permanent database** for fetched dataset records or historical
data; only a versioned catalogue of source metadata is kept in the repository.

A dataset is presented as API-connected only after its endpoint and response shape
have been verified and recorded. The one connected resource (Daily Mandi Prices) was
verified against the source's published metadata, and an authenticated HTTP 200
response was observed on the deployed route on 2026-12-04. The catalogue entry is
`verified-api` with observed evidence recorded in
[`docs/DATA-DISCOVERY.md`](docs/DATA-DISCOVERY.md) §16.1.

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

The app runs locally with Node.js 20+ and npm.

```sh
npm install
npm run dev        # http://localhost:3000
```

Quality checks:

```sh
npm run typecheck   # tsc --noEmit
npm run lint        # eslint .
npm run build       # next build
npm run test:unit   # API contract tests; mocked upstream, no key needed
npm run test:e2e    # builds, then starts the app and runs Playwright
npm run check:secrets
```

Environment variables are documented in `.env.example`. Copy it to `.env.local` and
set `DATA_GOV_IN_API_KEY` there to use the OGD connection locally. The key is read only
on the server; never prefix it with `NEXT_PUBLIC_`, commit it, or paste it into an
issue. Without a key the OGD page shows a safe "data unavailable" state, not
substituted data.

**Production key isolation:** `DATA_GOV_IN_API_KEY` must be scoped to the Vercel
Production environment only. Preview deployments must not receive the production
key; they return `LIVE_DATA_UNAVAILABLE` (503) by design. A dedicated test key for
Preview is opt-in via `OGD_ALLOW_PREVIEW_KEY=true` (not recommended).

### What you will see

- A homepage with a labelled demonstration catalogue search, category shortcuts, an
  honest map placeholder, a demo chart with a data-table fallback, state previews,
  dataset cards, and an insights preview.
- Route shells for `/explore`, `/states`, `/categories`, `/insights`, `/about`,
  `/sources`, `/how-it-works`, `/disclaimer`, `/privacy`, and `/contact`.
- `/datasets/mandi-prices`, which requests one catalogue-listed OGD resource through
  `/api/ogd/[resourceId]` and shows source, publisher, fields, units caveat,
  retrieval time, limitations, the date range of the returned rows, and an ordering
  caveat with the records.
- Every demo record and chart is labelled "Demonstration data — not a real statistic";
  the mandi page is labelled as an authenticated OGD connection with its source
  limitations shown.

### What is deliberately absent

- No database, cache, historical archive, or unrestricted proxy.
- No production-grade rate limiting published; a Vercel WAF rule is prepared (not published) and documented in `docs/API-CONTRACTS.md` §16.5.
- The Edge runtime is required today because the source refused the default `iad1` region; Next.js marks Edge as deprecated and a Node.js migration in `bom1` is tracked.
- Preview deployments are isolated from the production OGD key and fail closed with `LIVE_DATA_UNAVAILABLE`.
- No state dashboards, comparisons, rankings, or real charts yet.
- Only one dataset has an OGD connection configured; do not read the demo catalogue as verified data.

## Licence

Not yet chosen. Source datasets remain subject to their own terms and attribution
requirements.
