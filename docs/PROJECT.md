# IndiaData — Project Overview

**Status:** Phase 1 — frontend foundation and website UI — implemented, acceptance
pending owner sign-off. Phase 2 — one server-side OGD connection — is implemented for a
single `verified-api` resource; an authenticated response was observed on the deployed
route on 2026-12-04. There is no database, no stored record archive, and no other
verified dataset. Everything described as a future feature is planned, not built.

**Canonical rules:** [`AGENTS.md`](../AGENTS.md) takes precedence over this document.
If the two disagree, `AGENTS.md` wins.

---

## 1. Vision

IndiaData aims to be an independent, trustworthy place to explore Indian public data.

India's official open-data ecosystem already publishes a large and growing body of
government datasets. What is often missing is a clear, consistent, well-sourced way to
find the right dataset, understand what it actually measures, and see it without
losing the provenance. IndiaData is proposed to fill that gap: a focused exploration
and visualization layer over public data, where every number can be traced back to its
source, its unit, and its date.

The long-term aim is that a student, a journalist, or an analyst can open IndiaData,
find a relevant official dataset, read it in context, compare it honestly, and cite it
with confidence.

## 2. Name and tagline

| Item | Value |
| --- | --- |
| Name | IndiaData |
| Tagline | Discover India through numbers. |
| Nature | Independent platform; not a government website |
| Primary source | Open Government Data (OGD) Platform India |

The name is deliberately plain and descriptive. The tagline frames the product as a
discovery tool for numbers, not as an authority that produces them.

## 3. Problem statement

Public Indian data is abundant but hard to use well. The recurring problems are:

1. **Discovery is difficult.** Datasets are numerous and described inconsistently, so
   finding the relevant one for a specific question takes effort.
2. **Meaning is unclear.** Titles alone rarely explain what is measured, in which
   unit, for which geography, and over which time period.
3. **Provenance is lost.** Once a chart is shared, the source, retrieval date, and
   caveats usually disappear with it.
4. **Comparison is unsafe.** Datasets that look similar often differ in geography,
   time period, unit, or definition, and are compared anyway.
5. **Presentation is inconsistent.** Each dataset may be shown with a different layout,
   chart style, or labelling convention, which makes reading harder than it needs to be.
6. **Missing data is misread.** Blank or suppressed values are commonly rendered as
   zero, which changes the meaning of the data.

IndiaData is proposed to address these problems through a verified metadata catalogue,
consistent presentation, visible provenance, and strict data-integrity rules.

## 4. Target users

| User | Primary need |
| --- | --- |
| Citizens and students | Understand public statistics without specialist tools |
| Journalists and researchers | Find sourced, comparable data they can cite |
| Analysts and policy-curious readers | Compare states, districts, and sectors over time |
| Developers | See a clear example of responsible public-data integration |

These groups share one requirement: they must be able to see where a number came from
and what it does and does not mean.

## 5. Objectives

1. Make official Indian datasets easier to discover through a verified catalogue.
2. Explain each dataset clearly: what it measures, its unit, geography, and period.
3. Present data consistently through reusable, configuration-driven components.
4. Preserve and display provenance wherever data appears.
5. Support honest comparison by surfacing compatibility limits, not hiding them.
6. Keep the platform accessible, responsive, and fast on ordinary connections.
7. Keep the implementation small, understandable, and secure by default.

## 6. Scope

### 6.1 In scope (planned)

- Dataset discovery over a curated, verified metadata catalogue.
- Dataset detail pages with description, provenance, fields, units, and coverage.
- On-demand data retrieval through a narrow server-side API layer.
- Reusable visualization components for charts and maps.
- Category and state views built only from verified datasets.
- Rankings, comparisons, trends, and insight pages derived from verified data.
- Clear attribution and source links on every data surface.

### 6.2 Out of scope (see Section 10)

Anything that requires storing dataset records permanently, ingesting unverified data,
or presenting IndiaData as an official source is out of scope.

## 7. Planned core features

Phase 1 implements the **interface shell only**: design tokens, reusable components,
the homepage layout, route shells, and a demo-labelled search over a static
demonstration catalogue. No real dataset, statistic, API connection, or dashboard
exists. The features below remain future work; each belongs to a later phase in
[`ROADMAP.md`](./ROADMAP.md) and begins only after explicit authorization.

| Feature | Description | Phase (planned) |
| --- | --- | --- |
| Verified metadata catalogue | Curated records describing each dataset, its fields, units, coverage, and verification status | 3 |
| Dataset discovery | Search and filtering over the catalogue | 3 |
| Dataset detail pages | Description, provenance, field list, coverage, and limitations | 4 |
| Visualization engine | Configuration-driven charts and maps with shared conventions | 5 |
| Category dashboards | Economy, health, education, infrastructure, demographics | 6 |
| State dashboards | State-level views with geographic exploration | 7 |
| Insights and comparisons | Rankings, trends, comparisons, and map-based views | 8 |
| Data-driven homepage | Homepage composed only from verified sources | 9 |

A dataset may be labelled "API-connected" only after its endpoint and response shape
have been verified and recorded in the catalogue.

## 8. Data sources

The primary data source is the **Open Government Data (OGD) Platform India**:

- Portal: <https://data.gov.in/>
- API platform: <https://api.data.gov.in/>

Proposed usage rules:

- The OGD API is accessed **server-side only**, through Next.js Route Handlers.
- The API key lives in server environment variables and is never sent to the browser.
- Upstream calls are made on demand; dataset records are not stored permanently.
- Every dataset shown must first be verified and recorded in the metadata catalogue.
- Source name, URL, identifier, retrieval time, units, and licence/terms are preserved.

No dataset, resource identifier, endpoint, or response shape has been verified yet.
This document does not assert that any specific dataset is available through the API.

## 9. Project principles

1. **Independent by design.** IndiaData is not a government site and implies no
   affiliation or endorsement.
2. **Nothing is fabricated.** Statistics, datasets, identifiers, units, and dates are
   never invented; unknown values are stated as unknown.
3. **Provenance travels with the data.** Source and retrieval context appear next to
   the number, not only in a footnote.
4. **Missing is not zero.** Missing, suppressed, and not-applicable values are shown
   distinctly from `0`.
5. **Verified before connected.** Availability is claimed only after verification.
6. **Comparison requires compatibility.** Geography, period, unit, and definition are
   checked before datasets are compared.
7. **Security by default.** Secrets stay server-side; endpoints are narrow and
   purpose-built; input is validated.
8. **Minimal infrastructure.** No permanent record store, queues, or search clusters
   in the initial architecture.
9. **Accessible and responsive from the start.** Not retrofitted later.
10. **Honest about uncertainty.** Partial, stale, estimated, or provisional data is
    labelled near the data.

## 10. Non-goals

IndiaData is explicitly **not**:

- A government portal, and it must not imitate one or imply endorsement.
- A data warehouse, archive, or permanent store of dataset records.
- A general-purpose BI tool, SQL workbench, or spreadsheet replacement.
- A source of financial, legal, medical, or policy advice.
- A home for unverified, scraped, or hand-entered statistics.
- A machine-learning, forecasting, or predictive-analytics product in the initial
  roadmap.
- A mirror or proxy of the OGD API, or an unrestricted pass-through to upstream.

## 11. Current status

| Area | Status |
| --- | --- |
| Foundation setup (rules, docs, configuration) | Complete (pending owner review) |
| Application code | Implemented — Phase 1 frontend + one Phase 2 route |
| UI implementation | Implemented — homepage, shell, components, route shells, OGD connection page (acceptance pending) |
| OGD API integration | One catalogue-listed resource implemented as `verified-api`; authenticated HTTP 200 observed on the deployed route |
| Dataset catalogue | One `verified-api` entry; broader catalogue not started |
| Unit / integration testing | API contract tests implemented; wider integration suite not started |
| End-to-end testing | Implemented — Playwright suite (Phase 1 + OGD connection states) |
| Deployment | Not started |

Phase 1 delivered the frontend foundation: the Next.js App Router application,
design tokens, layout shell, reusable components, homepage sections, route shells,
client-side demonstration search, and Playwright end-to-end tests. Phase 2 adds one
narrow server-side endpoint (`/api/ogd/[resourceId]`), a catalogue entry for daily mandi
prices in the `verified-api` state, and an OGD connection page that shows the returned
date range and an ordering caveat. There is still **no** database, no
stored dataset records, and no state or category dashboard. Two reviewed skills
(`frontend-design`, `playwright-testing`) are installed and adapted; the other four
skill directories are placeholders. Playwright MCP is configured as agent tooling.

Phase 1 is **implemented and verified** but **not yet formally accepted**; owner
sign-off is pending. Phase 2 is implemented and tested with mocked upstream data, and
an authenticated HTTP 200 response was observed on the deployed route on 2026-12-04;
the catalogue entry is `verified-api`. Ordering and missing-value sentinel limitations
remain documented in the UI.

## 12. Related documents

| Document | Purpose |
| --- | --- |
| [`AGENTS.md`](../AGENTS.md) | Canonical rules, ownership, and stage gates |
| [`ROADMAP.md`](./ROADMAP.md) | Planned phases, dependencies, and exit criteria |
| [`UI-DESIGN.md`](./UI-DESIGN.md) | Proposed brand, visual direction, and data display rules |

Documents named in `AGENTS.md` that do not yet exist are planned and will be created
in their owning phases.
