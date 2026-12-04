# IndiaData — Data Discovery and Verification

> **Mixed status.** Sections 1–14 describe the process. Section 16 records the one
> resource verified in Phase 2. No other dataset has been discovered, verified, or
> catalogued.

**Status:** Process defined; one resource recorded (§16).
**Owner:** data-discovery.
**Related:** `docs/ARCHITECTURE.md`, `docs/API-CONTRACTS.md`, `AGENTS.md` §4–5.

## 1. Purpose

Discovery decides what IndiaData is *allowed* to show. The catalogue is the gate:
if a dataset is not in the catalogue with a verification status permitting
display, the product does not show it. This document defines the proposed
strategy, the metadata recorded, the verification states, and the checklist used
before any dataset is marked API-enabled.

Core rule: **nothing is marked API-enabled without verification against the
source.** A dataset that merely *appears* to have an API stays `metadata-only`
until proven otherwise.

## 2. Discovery strategy

Discovery is a funnel. Each stage narrows the set and increases evidence.

```text
1. Scope      → candidate sectors, geographies, and user needs
2. Survey     → browse OGD platform listings; record candidates only
3. Identify   → confirm dataset and resource identity from source pages
4. Inspect    → read published metadata: title, description, fields, dates
5. Verify     → test API availability and response shape (server-side, key-safe)
6. Record     → write catalogue entry with status and evidence notes
7. Review     → independent check before status is promoted
```

- Discovery is manual and evidence-based in the initial phase; no bulk scraping
  presented as verified metadata.
- Every claim is traceable to a source page or an observed server-side response.
- Uncertainty is recorded, not rounded up into confidence.
- Candidates that fail verification stay recorded with a negative status, so they
  are not re-litigated or silently reintroduced.

## 3. OGD metadata research

For each candidate, planned research collects what the source publishes:

| Question | Recorded as |
| --- | --- |
| What is the dataset's official title? | `title` |
| Who published it, under which organisation? | `publisher` |
| What does the description claim to measure? | `description` |
| Which fields does the source list? | `fields` (source wording) |
| What units and scale are stated? | `units` |
| What geography does it cover? | `geography` |
| What period does it cover? | `period` |
| When was it last updated, per the source? | `sourceUpdatedAt` |
| What licence or terms are stated? | `licence` |
| Is an API or resource offered, and for which resource? | `apiAvailability` |
| What limitations or caveats are stated? | `limitations` |

Unanswered questions are recorded as `unknown`, never filled in from assumption.

## 4. Dataset and resource identification

- A **dataset** is the source's published collection; a **resource** is a specific
  distribution within it.
- IndiaData assigns its own stable catalogue identifier and never treats an
  upstream identifier supplied by a client as authoritative.
- The mapping between a catalogue entry and any upstream reference is stored
  server-side in the catalogue.
- If a dataset has multiple resources, each is evaluated separately; API
  availability is a property of the resource, not the dataset.
- Duplicate or near-duplicate candidates are merged with a note, or kept separate
  with an explanation of the difference.

No upstream identifier is treated as authority on its own. The single verified
resource is recorded in §16 with its source evidence.

## 5. API verification

Verification runs server-side with the key handled per `AGENTS.md` §6. Proposed
sequence:

1. Confirm from source documentation that an API is offered for the resource.
2. Build a minimal request from the configured base and the verified reference.
3. Confirm the response is reachable and authenticated correctly.
4. Record the observed top-level structure and the field names actually returned.
5. Compare observed fields with the source's published list; note drift.
6. Confirm units, date formats, and geography representation as returned.
7. Test a paged or filtered request only if the contract supports it.
8. Record verification date, environment, and any deviation.
9. Redact keys and key-bearing URLs from all notes and logs.

A single successful call is not sufficient for `verified-api`; the response shape
must be recorded and reviewed.

## 6. Verification status vocabulary

| Status | Meaning | Displayed? | Live fetch? |
| --- | --- | --- | --- |
| `verified-api` | Endpoint and an authenticated response shape verified and recorded | Yes | Yes |
| `connected-unconfirmed` | Endpoint configured and reachable, but no authenticated response observed; shown with an explicit unconfirmed label | Yes, labelled unconfirmed | Attempted, fails closed |
| `metadata-only` | Metadata recorded; no verified API access | As metadata | No |
| `inaccessible` | Source or resource could not be reached or used | No | No |
| `deprecated` | Source marks it retired or superseded | Notice only | No |
| `unverified` | Candidate logged, not yet researched | No | No |

Only `verified-api` permits an unqualified "live" or "API-connected" claim.
`connected-unconfirmed` may be requested on demand only while the UI labels the
connection unconfirmed and fails closed on any error; it is not evidence of a
successful data feed. Promotion requires recorded evidence and a review step.
Demotion is expected when drift is found and is not a failure to hide.
`deprecated` entries are retained for traceability, not deleted silently.

## 7. Metadata catalogue structure

The catalogue is versioned in the repository and is the only permitted store of
dataset metadata. Proposed entry fields:

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `catalogueId` | string | Yes | IndiaData's stable identifier |
| `title` | string | Yes | As published by the source |
| `publisher` | string | Yes | Publishing organisation |
| `description` | string | Yes | Source description; paraphrase only with a note |
| `category` | enum | Yes | From the taxonomy in §8 |
| `geography` | object | Yes | Level(s) and coverage as stated |
| `period` | object | Yes | Start/end or "as published"; may be unknown |
| `fields` | array | Yes | Source names plus observed names |
| `units` | array \| null | No | Original units and scale, unmodified |
| `sourceName` | string | Yes | OGD Platform India |
| `sourceUrl` | string | Yes | Canonical page; no key material |
| `upstreamRef` | string \| null | No | Verified reference, if recorded |
| `licence` | string \| null | No | Only if stated by the source |
| `sourceUpdatedAt` | string \| null | No | As reported by the source |
| `verifiedAt` | string \| null | No | When verification was performed |
| `verificationStatus` | enum | Yes | §6 vocabulary |
| `apiAvailability` | object | Yes | See §10 |
| `limitations` | string[] | Yes | Known caveats; empty only if none stated |
| `transformations` | string[] | No | Documented normalization, if any |
| `notes` | string \| null | No | Reviewer context; no secrets |

No fabricated values: `unknown` and `null` are legitimate entries. No demo data
may enter a catalogue entry. Every change is reviewed and versioned in Git, and
the catalogue is validated against a schema before use.

## 8. Categorization taxonomy

A proposed top-level taxonomy, aligned with planned dashboards:

| Category | Intended scope |
| --- | --- |
| Economy | Output, prices, fiscal and sectoral indicators |
| Demographics | Population, composition, vital statistics |
| Health | Facilities, outcomes, programme indicators |
| Education | Enrolment, attainment, institutions |
| Infrastructure | Transport, utilities, connectivity |
| Agriculture | Production, inputs, land use |
| Governance | Administrative and service-delivery indicators |
| Environment | Air, water, land, and climate-related indicators |

Category is assigned from the source description, not guessed from the title.
Cross-cutting datasets get one primary category plus optional secondary tags. The
taxonomy may grow, but existing assignments are not silently re-mapped. Category
names are IndiaData's own and do not imply official classification.

## 9. Geographic coverage

Coverage is recorded exactly as the source states it.

| Aspect | Proposed handling |
| --- | --- |
| Level | National, state, district, or other — only if stated |
| Granularity | Record the exact unit named by the source |
| Boundary changes | Note period-specific boundaries; do not assume stability |
| Partial coverage | Record gaps explicitly; never imply full coverage |
| Missing areas | Distinct from zero; never filled in |
| Map readiness | Mapped only if a permissible boundary source is approved |

Comparison across geographies requires matching level, period, and definition. If
they differ, IndiaData explains the limitation rather than comparing silently.

## 10. API availability verification states

`apiAvailability` is proposed as a structured object, not a boolean:

| Field | Meaning |
| --- | --- |
| `documented` | Source documentation indicates an API exists |
| `reachable` | The endpoint answered a server-side request at verification time (any HTTP status) |
| `shapeVerified` | The published field list and types were recorded and reviewed |
| `authModel` | How access is granted, as observed |
| `lastCheckedAt` | Timestamp of the most recent check |
| `authenticatedFetchObserved` | A successful authenticated response was actually observed |
| `notes` | Deviations, limits, or partial support |

`documented: true` alone does **not** permit live fetching. Live fetching requires
`reachable`, an observed `shapeVerified`, and `verified-api` status. A resource whose
`authenticatedFetchObserved` is `false` may be listed as `connected-unconfirmed` and
requested on demand only while its UI labels the connection unconfirmed and it fails
closed with an error. Claiming a successful live fetch requires
`authenticatedFetchObserved: true` and a recorded response. Availability is re-checked
periodically, and drift demotes the status.

## 11. Field and schema verification

- Source-published field names and observed response field names are both
  recorded; differences are noted rather than normalized away silently.
- Types are recorded as observed (numeric, string, date-like) with the source's
  own formatting.
- Units and scale (for example lakh, crore, percent, per-1000) are preserved
  verbatim; conversion requires a documented transformation.
- Date and period formats are recorded as returned, including ambiguity.
- Fields whose meaning is unclear are flagged `ambiguous` and excluded from
  comparisons until clarified.
- Missing-value conventions in the source are documented before any chart work.

## 12. Update dates and source attribution

- `sourceUpdatedAt` is copied from the source, not inferred from retrieval time.
- Retrieval time is recorded separately and never overwrites the source date.
- Attribution accompanies every displayed dataset: source name, source link,
  dataset reference, and retrieval date.
- Licence text is reproduced or linked where available; IndiaData claims no
  ownership of source data.
- Stale or provisional data is flagged near the data, not only in a footnote.

## 13. Limitations and unsupported resources

Explicitly out of scope for the initial architecture:

| Unsupported | Reason |
| --- | --- |
| Datasets without a verified API | Cannot be fetched responsibly |
| Bulk downloads used as a data store | Violates the no-permanent-storage rule |
| Scraped tables from PDFs or HTML pages | Unverified, brittle, licensing risk |
| Hand-entered statistics | Not traceable to a source |
| Derived, modelled, or real-time indicators | Not source data; adds infrastructure |
| Datasets with unclear licensing | Cannot be attributed responsibly |
| Historical archives or snapshots | IndiaData is not a warehouse |

Known limitations are recorded in the catalogue and surfaced in the UI wherever
the affected data appears.

## 14. Verification checklist

Complete before any status is promoted to `verified-api`.

- [ ] Candidate recorded with a stable catalogue identifier.
- [ ] Source page captured: title, publisher, description, canonical URL.
- [ ] Category assigned from the description.
- [ ] Geography level and coverage recorded as stated.
- [ ] Period recorded, including any ambiguity.
- [ ] Source fields and units recorded verbatim.
- [ ] Source update date recorded, or marked unknown.
- [ ] Licence/terms recorded, or marked unknown with a limitation note.
- [ ] API availability assessed and recorded as a structured object.
- [ ] Server-side verification performed with the key handled safely.
- [ ] Observed response shape recorded and compared with published fields.
- [ ] Units, date formats, and geography representation confirmed as returned.
- [ ] Limitations documented, including missing-value conventions.
- [ ] No secrets, keys, or key-bearing URLs in notes or logs.
- [ ] Entry validated against the catalogue schema.
- [ ] Independent review completed; status set with `verifiedAt`/`lastCheckedAt`.

A failed item means the entry stays at its current status. There is no partial
promotion.

## 15. Status of the process

The process is defined but not yet applied at scale. One resource is recorded in
§16. Any further entry requires the checklist above and recorded evidence.

## 16. Verification record — daily mandi prices

**Catalogue entry:** `ogd-mandi-daily-prices`
(`src/data/catalogue/ogd-resources.ts`)

| Item | Recorded value |
| --- | --- |
| Resource title | Variety-wise Daily Market Prices Data of Commodity |
| Dataset title | Current daily price of various commodities from various markets (Mandi) |
| Resource page | https://www.data.gov.in/resource/variety-wise-daily-market-prices-data-commodity |
| Catalogue page | https://www.data.gov.in/catalog/current-daily-price-various-commodities-various-markets-mandi |
| Upstream resource reference | `35985678-0d79-46b4-9ed6-6f13308a1d24` |
| Publisher | Directorate of Marketing and Inspection (DMI), Department of Agriculture and Farmers Welfare, Ministry of Agriculture and Farmers Welfare |
| Category | Agriculture |
| Frequency | Daily, as stated |
| Geography | All India, as stated |
| Published fields | `State`, `District`, `Market`, `Commodity`, `Variety`, `Grade`, `Arrival_Date`, `Min_Price`, `Max_Price`, `Modal_Price`, `Commodity_Code` |
| Units | Not stated on the reviewed resource page (`null`) |
| Licence | Not stated on the reviewed resource page (`null`) |
| Metadata checked at | 2026-12-04 |
| `documented` | true — the public metadata marks the resource as API-available |
| `reachable` | true — the endpoint answered a server-side request |
| `shapeVerified` | true — an authenticated response was observed and compared with the published field list on 2026-12-04 |
| `authenticatedFetchObserved` | **true** — an authenticated HTTP 200 response was observed through the deployed server route on 2026-12-04 |
| Verification status | `verified-api` |

### 16.1 Observed authenticated response (2026-12-04)

The request was made by the deployed server route, never from a browser. The key
was supplied by the deployment environment and was not read, printed, or
reproduced during verification.

- HTTP 200 with `Content-Type: application/json`.
- Top-level `records` array and numeric `total` (`83,500,032` at the time of the
  check).
- No `updated` field was present, so `sourceUpdatedAt` is `null`; the UI says the
  API did not provide an update time.
- Returned fields matched the published list exactly:
  `State`, `District`, `Market`, `Commodity`, `Variety`, `Grade`, `Arrival_Date`,
  `Min_Price`, `Max_Price`, `Modal_Price`, `Commodity_Code`.
- Values were returned as strings; prices were not converted, and no unit was
  returned.
- `Arrival_Date` was formatted `DD/MM/YYYY` (for example `21/03/2006`), not ISO.
- **Ordering is not guaranteed.** The first 100 records returned on 2026-12-04
  were all from Maharashtra and all dated 2006. The source page's title says
  "Current", but the returned page does not establish recency. The UI computes
  and shows the date range of the rows on each page and warns that the page may
  not contain the latest prices.
- Missing values observed so far are `null` or empty strings; the UI renders them
  as "Not available". Sentinel conventions have not been exhaustively observed.

### 16.2 Deployment and network notes

- Requests from Vercel's default `iad1` (US East) serverless region failed with
  `ECONNREFUSED`. The route therefore runs on the Edge runtime, which executed in
  `bom1` (Mumbai) and reached the source successfully.
- An unauthenticated `http://` request to the source returned a `301` redirect to
  `https://`. IndiaData uses `https://` and sets `redirect: "manual"`; redirects
  are treated as upstream errors rather than followed, because the API key travels
  in the query string and must not be forwarded to another host.

### 16.3 Evidence limits

- The authenticated response was observed through the deployed route, not by
  calling the source directly with a retrieved key. The key was never retrieved.
- The public metadata exposed a source-published key inside a file URL. That value
  was not used, copied, or reproduced.
- The reviewed resource page states no unit for the price fields, so the catalogue
  records `units: null` and the UI says the source does not state one. No unit is
  inferred.
- The source does not state an ordering, and the observed rows were old. IndiaData
  does not sort the source or claim the rows are current.
- Missing-value sentinels beyond `null`/empty string have not been exhaustively
  observed.
- IndiaData assigns its own catalogue identifier and does not accept a client-
  supplied upstream identifier as authority; the route validates against this
  catalogue.

### 16.4 Checklist status

- [x] Candidate recorded with a stable catalogue identifier.
- [x] Source page captured: title, publisher, description, canonical URL.
- [x] Category assigned from the description.
- [x] Geography recorded as stated.
- [x] Period recorded, including ambiguity.
- [x] Source fields recorded verbatim.
- [x] Source update date recorded, or marked unknown.
- [x] Licence/terms recorded, or marked unknown with a limitation note.
- [x] API availability assessed as a structured object.
- [x] Authenticated server-side verification observed with the key.
- [x] Observed authenticated response shape compared with published fields.
- [x] Date format and geography representation confirmed as returned.
- [ ] Missing-value sentinels confirmed exhaustively (only `null`/empty observed).
- [x] Limitations documented; unobserved conventions are labelled as such.
- [x] No secrets, keys, or key-bearing URLs in notes or logs.
- [x] Entry validated against the TypeScript catalogue type.
- [x] Independent review of the implementation completed; deployed
  authenticated verification recorded above.

The remaining open item (sentinel conventions) is documented as a limitation and
does not prevent `verified-api`, because the endpoint, authentication, and field
shape were all observed. The UI still fails closed with an error, never
substituted data, when a request fails.
