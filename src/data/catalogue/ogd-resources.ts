import type { VerifiedOgdResource } from "@/types/ogd";

/**
 * VERIFIED OGD RESOURCE CATALOGUE.
 *
 * This is an allow-list, not a discovery list. A resource may be requested by
 * the server-side API layer only when it appears here with verified metadata.
 *
 * Evidence for the entry below was checked against the public OGD pages on
 * 2026-12-04, and an authenticated response was observed on the deployed
 * server route on 2026-12-04:
 *  - resource page: https://www.data.gov.in/resource/variety-wise-daily-market-prices-data-commodity
 *  - catalogue page: https://www.data.gov.in/catalog/current-daily-price-various-commodities-various-markets-mandi
 *  - field list published on the resource page:
 *    State, District, Market, Commodity, Variety, Grade, Arrival_Date,
 *    Min_Price, Max_Price, Modal_Price, Commodity_Code
 *  - the resource metadata identifies
 *    https://api.data.gov.in/resource/35985678-0d79-46b4-9ed6-6f13308a1d24
 *  - authenticated response: HTTP 200 with a `records` array, a `total`, and
 *    the published field names; no update-time field was returned
 *
 * The price unit is deliberately `null`: the public resource page reviewed for
 * this entry does not state one. Do not fill it in from assumption.
 */
export const mandiPriceDataset: VerifiedOgdResource = {
  catalogueId: "ogd-mandi-daily-prices",
  resourceId: "35985678-0d79-46b4-9ed6-6f13308a1d24",
  datasetTitle:
    "Current daily price of various commodities from various markets (Mandi)",
  resourceTitle: "Variety-wise Daily Market Prices Data of Commodity",
  publisher:
    "Directorate of Marketing and Inspection (DMI), Department of Agriculture and Farmers Welfare, Ministry of Agriculture and Farmers Welfare",
  description:
    "Daily wholesale prices of commodities across markets, with minimum, maximum, and modal prices, as published by the source.",
  category: "agriculture",
  source: {
    name: "Open Government Data (OGD) Platform India",
    url: "https://www.data.gov.in/resource/variety-wise-daily-market-prices-data-commodity",
    catalogueUrl:
      "https://www.data.gov.in/catalog/current-daily-price-various-commodities-various-markets-mandi",
  },
  fields: [
    { key: "state", sourceName: "State", label: "State", type: "string", unit: null },
    {
      key: "district",
      sourceName: "District",
      label: "District",
      type: "string",
      unit: null,
    },
    {
      key: "market",
      sourceName: "Market",
      label: "Market",
      type: "string",
      unit: null,
    },
    {
      key: "commodity",
      sourceName: "Commodity",
      label: "Commodity",
      type: "string",
      unit: null,
    },
    {
      key: "variety",
      sourceName: "Variety",
      label: "Variety",
      type: "string",
      unit: null,
    },
    { key: "grade", sourceName: "Grade", label: "Grade", type: "string", unit: null },
    {
      key: "arrivalDate",
      sourceName: "Arrival_Date",
      label: "Arrival date",
      type: "date",
      unit: null,
    },
    {
      key: "minPrice",
      sourceName: "Min_Price",
      label: "Minimum price",
      type: "price",
      unit: null,
    },
    {
      key: "maxPrice",
      sourceName: "Max_Price",
      label: "Maximum price",
      type: "price",
      unit: null,
    },
    {
      key: "modalPrice",
      sourceName: "Modal_Price",
      label: "Modal price",
      type: "price",
      unit: null,
    },
    {
      key: "commodityCode",
      sourceName: "Commodity_Code",
      label: "Commodity code",
      type: "string",
      unit: null,
    },
  ],
  units: null,
  geography: "All India, as stated by the source",
  period: null,
  frequency: "Daily",
  licence: null,
  sourceUpdatedAt: null,
  verifiedAt: "2026-12-04",
  verificationStatus: "verified-api",
  apiAvailability: {
    documented: true,
    reachable: true,
    shapeVerified: true,
    authModel: "api-key",
    lastCheckedAt: "2026-12-04",
    authenticatedFetchObserved: true,
    notes:
      "An authenticated request was observed on 2026-12-04 through the deployed server route. The source returned HTTP 200 with a records array, a total, and the published field names. The response did not include an update-time field, so sourceUpdatedAt remains null. The source refused connections from Vercel's default iad1 region, so the route runs on the Edge runtime (bom1), which the source accepts. Redirects are not followed because the key is in the query string.",
  },
  limitations: [
    "An authenticated response was observed on 2026-12-04. The response contains a records array, a total, and the published field names; the API did not return an update-time field, so source-reported update time is unavailable.",
    "The source does not state an ordering for this resource. On 2026-12-04 the first page contained records dated 2006, so this page may not show the newest prices. Rows are displayed in the order returned and are not sorted by IndiaData.",
    "Arrival dates are shown exactly as published. The observed records use DD/MM/YYYY; IndiaData does not re-format or reinterpret them.",
    "The public resource page does not state a unit for the price fields. Values are shown exactly as published and are not converted.",
    "The API may return empty strings or omit fields. Missing values are shown as not available, never as zero. Source-specific sentinel values have not been exhaustively observed; non-empty strings are preserved as published.",
    "The source describes a daily series, but individual records can lag. Retrieval time is shown separately from any source-reported update time.",
    "The source reported more than 83 million records on 2026-12-04. IndiaData caps the offset at 5,000 for abuse resistance, so this page explores only an early slice of the resource.",
    "IndiaData does not keep a historical archive of fetched records; every page load requests the current source response.",
    "This is one catalogue-listed resource, not a complete catalogue of OGD datasets.",
  ],
  transformations: [
    "Published field names are mapped to stable IndiaData keys.",
    "Values are trimmed, and empty strings become null.",
    "No numeric conversion, date re-formatting, rounding, aggregation, or unit conversion is applied.",
  ],
};

/** All resources currently permitted by the server-side OGD route. */
export const verifiedOgdResources: readonly VerifiedOgdResource[] = [
  mandiPriceDataset,
];

export function getVerifiedOgdResource(
  resourceId: string,
): VerifiedOgdResource | undefined {
  const normalized = resourceId.trim().toLowerCase();
  return verifiedOgdResources.find(
    (resource) => resource.resourceId === normalized,
  );
}
