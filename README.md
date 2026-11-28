# IndiaData

**Discover India through numbers.**

IndiaData is an independent public-data exploration and visualization platform. It
makes Indian government datasets easier to discover, explore, compare, understand,
and visualize.

> **Status: foundation complete (pending owner review).** The project structure,
> rules, agents, and documentation are in place. No website, API integration, or data
> feature has been implemented yet. Nothing in this repository should be read as a
> working product.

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
| UI foundation and responsive layout | Not started |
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
├── src/                   # Application source (empty until Phase 1)
├── scripts/               # Dataset discovery and verification tooling
├── tests/                 # Unit and integration tests
├── e2e/                   # Playwright end-to-end tests
└── public/                # Static assets
```

## Roadmap

The roadmap is planned, not completed:

1. UI foundation and responsive layout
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

There is nothing to run yet. Application dependencies are intentionally not
installed during foundation setup. Setup instructions will be added when Phase 1 is
authorized.

## Licence

Not yet chosen. Source datasets remain subject to their own terms and attribution
requirements.
