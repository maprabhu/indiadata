import type { VerifiedOgdResource } from "@/types/ogd";

/**
 * VERIFIED OGD RESOURCE CATALOGUE.
 *
 * This is an allow-list, not a discovery list. A resource may be requested by
 * the server-side API layer only when it appears here with verified metadata.
 *
 * Evidence for the entry below was checked against the public OGD pages on
 * 2026-12-04:
 *  - resource page: https://www.data.gov.in/resource/variety-wise-daily-market-prices-data-commodity
 *  - catalogue page: https://www.data.gov.in/catalog/current-daily-price-various-commodities-various-markets-mandi
 *  - field list published on the resource page:
 *    State, District, Market, Commodity, Variety, Grade, Arrival_Date,
 *    Min_Price, Max_Price, Modal_Price, Commodity_Code
 *  - the resource metadata identifies
 *    https://api.data.gov.in/resource/35985678-0d79-46b4-9ed6-6f13308a1d24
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
  verificationStatus: "connected-unconfirmed",
  apiAvailability: {
    documented: true,
    reachable: true,
    shapeVerified: false,
    authModel: "api-key",
    lastCheckedAt: "2026-12-04",
    authenticatedFetchObserved: false,
    notes:
      "The public resource metadata identifies an API resource and lists the published fields. The endpoint returned an authentication challenge for an invalid test key. An authenticated response was not observed in the local development environment because the OGD key is configured only in Vercel. The response shape and missing-value conventions are therefore unconfirmed; verify them after deployment before promoting this entry to verified-api.",
  },
  limitations: [
    "Authenticated access and the response shape have not yet been observed. This entry is connected but unconfirmed; if the source shape differs, the page shows an error rather than partial data.",
    "The public resource page does not state a unit for the price fields. Values are shown exactly as published and are not converted.",
    "The API may return empty strings or omit fields. Missing values are shown as not available, never as zero. Source-specific sentinel values such as \"NA\" are preserved as published because the source's conventions have not been observed.",
    "The source describes a daily series, but individual records can lag, and the authenticated response's total and update-time fields are unconfirmed. Retrieval time is shown separately from any source-reported update time.",
    "IndiaData does not keep a historical archive of fetched records; every page load requests the current source response.",
    "This is one catalogue-listed resource, not a complete catalogue of OGD datasets.",
  ],
  transformations: [
    "Published field names are mapped to stable IndiaData keys.",
    "Values are trimmed, and empty strings become null.",
    "No numeric conversion, rounding, aggregation, or unit conversion is applied.",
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
