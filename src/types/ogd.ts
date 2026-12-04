import type { CategorySlug } from "@/types";

/** The value types used by a verified OGD resource field. */
export type OgdFieldType = "string" | "date" | "price";

/** A source field mapped to a stable IndiaData key. */
export type OgdField = {
  /** Stable, camel-cased key used by the API and the UI. */
  key: string;
  /** The field name exactly as published by the source. */
  sourceName: string;
  /** Human-readable label. */
  label: string;
  type: OgdFieldType;
  /**
   * The source unit, or `null` when the source page does not state one.
   * Never infer a unit from the field name.
   */
  unit: string | null;
};

/** Verification evidence recorded for an OGD resource. */
export type OgdApiAvailability = {
  documented: boolean;
  /** The endpoint answered a server-side request at verification time. */
  reachable: boolean;
  /** The published field list was checked against the source page. */
  shapeVerified: boolean;
  authModel: "api-key";
  lastCheckedAt: string;
  /** Whether an authenticated response was actually observed. */
  authenticatedFetchObserved: boolean;
  notes: string;
};

/**
 * A resource that is permitted to be requested by the server-side API layer.
 *
 * The catalogue is the allow-list: a caller-supplied resource identifier is
 * never enough on its own. No value here is invented; see
 * `docs/DATA-DISCOVERY.md` for the evidence recorded for this entry.
 */
export type VerifiedOgdResource = {
  catalogueId: string;
  resourceId: string;
  datasetTitle: string;
  resourceTitle: string;
  publisher: string;
  description: string;
  category: CategorySlug;
  source: {
    name: string;
    url: string;
    catalogueUrl: string;
  };
  fields: readonly OgdField[];
  units: string | null;
  geography: string;
  period: string | null;
  frequency: string | null;
  licence: string | null;
  sourceUpdatedAt: string | null;
  /** Date the catalogue entry was last checked; not proof of an authenticated response. */
  verifiedAt: string;
  /**
   * `verified-api` requires an observed authenticated response. Until then a
   * resource may be listed as `connected-unconfirmed`, and the UI must say so.
   */
  verificationStatus: "verified-api" | "connected-unconfirmed";
  apiAvailability: OgdApiAvailability;
  limitations: readonly string[];
  transformations: readonly string[];
};

/** A record normalized to IndiaData keys. Missing values are `null`, never `0`. */
export type OgdRecord = Record<string, string | null>;

/** Success envelope returned by IndiaData's `/api/ogd/[resourceId]` endpoint. */
export type OgdApiSuccess = {
  data: {
    resource: {
      catalogueId: string;
      resourceId: string;
      datasetTitle: string;
      resourceTitle: string;
      publisher: string;
      description: string;
      sourceName: string;
      sourceUrl: string;
      catalogueUrl: string;
      geography: string;
      period: string | null;
      frequency: string | null;
      units: string | null;
      licence: string | null;
      sourceUpdatedAt: string | null;
      verifiedAt: string;
      verificationStatus: VerifiedOgdResource["verificationStatus"];
      limitations: readonly string[];
      transformations: readonly string[];
    };
    fields: readonly OgdField[];
    records: readonly OgdRecord[];
    pagination: {
      limit: number;
      offset: number;
      returned: number;
      total: number | null;
      hasMore: boolean;
    };
    retrievedAt: string;
    sourceUpdatedAt: string | null;
  };
};

/** Error envelope returned by IndiaData's `/api/ogd/[resourceId]` endpoint. */
export type OgdApiError = {
  error: {
    code: string;
    message: string;
  };
};
