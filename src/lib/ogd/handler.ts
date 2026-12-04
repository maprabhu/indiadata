import {
  fetchOgdResource,
  normalizeRecord,
  OgdClientError,
  type OgdClientErrorCode,
} from "@/lib/ogd/client";
import { getVerifiedOgdResource } from "@/data/catalogue/ogd-resources";

/**
 * Pure request handler for the OGD route.
 *
 * Keeping the handler free of `server-only` and `process.env` lets the API
 * contract be tested with mocked upstream responses. The server-only wrapper
 * supplies the real key at runtime.
 */

const RESOURCE_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ALLOWED_PARAMS = new Set(["limit", "offset"]);
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;
/**
 * Highest offset the route accepts. A page may start exactly here, but the
 * next page must not be advertised if it would start beyond this value.
 */
export const MAX_OFFSET = 5_000;

export type OgdHandlerOptions = {
  resourceId: string;
  apiKey: string | undefined;
  fetchImpl?: typeof fetch;
  baseUrl?: string;
  timeoutMs?: number;
  now?: () => Date;
};

type ParsedInteger =
  | { ok: true; value: number }
  | { ok: false; message: string };

function parseInteger(
  raw: string | null,
  name: string,
  min: number,
  max: number,
  fallback: number,
): ParsedInteger {
  if (raw === null) return { ok: true, value: fallback };
  if (!/^\d+$/.test(raw)) {
    return { ok: false, message: `${name} must be a whole number.` };
  }
  const value = Number(raw);
  if (!Number.isSafeInteger(value) || value < min || value > max) {
    return {
      ok: false,
      message: `${name} must be between ${min} and ${max}.`,
    };
  }
  return { ok: true, value };
}

function json(status: number, body: unknown, extraHeaders?: HeadersInit): Response {
  const headers = new Headers(extraHeaders);
  headers.set("Cache-Control", "no-store");
  return Response.json(body, { status, headers });
}

function errorResponse(status: number, code: string, message: string): Response {
  return json(status, { error: { code, message } });
}

const CLIENT_ERROR_CODES: Record<
  OgdClientErrorCode,
  { status: number; message: string }
> = {
  UPSTREAM_AUTH: {
    status: 502,
    message: "The data source rejected the request.",
  },
  UPSTREAM_TIMEOUT: {
    status: 504,
    message: "The data source did not respond in time.",
  },
  UPSTREAM_RATE_LIMITED: {
    status: 503,
    message: "The data source is temporarily rate-limiting requests.",
  },
  UPSTREAM_NOT_FOUND: {
    status: 502,
    message: "The data source did not recognise the resource.",
  },
  UPSTREAM_UNAVAILABLE: {
    status: 502,
    message: "The data source returned an error.",
  },
  UPSTREAM_INVALID_RESPONSE: {
    status: 502,
    message: "The data source returned an unexpected response.",
  },
};

/**
 * Validate an incoming request, call the allow-listed OGD resource, and return
 * a normalized response. The API key is never included in a response, log, or
 * error message.
 */
export async function handleOgdRequest(
  request: Request,
  {
    resourceId,
    apiKey,
    fetchImpl,
    baseUrl,
    timeoutMs,
    now,
  }: OgdHandlerOptions,
): Promise<Response> {
  if (request.method !== "GET") {
    return json(
      405,
      { error: { code: "METHOD_NOT_ALLOWED", message: "Method not allowed." } },
      { Allow: "GET" },
    );
  }

  if (!RESOURCE_ID_PATTERN.test(resourceId)) {
    return errorResponse(
      400,
      "INVALID_RESOURCE_ID",
      "The resource identifier is not valid.",
    );
  }

  const resource = getVerifiedOgdResource(resourceId);
  if (!resource) {
    return errorResponse(
      404,
      "RESOURCE_NOT_FOUND",
      "The requested dataset is not available.",
    );
  }

  const url = new URL(request.url);
  for (const key of url.searchParams.keys()) {
    if (!ALLOWED_PARAMS.has(key)) {
      return errorResponse(
        400,
        "INVALID_QUERY",
        "Only the limit and offset parameters are supported.",
      );
    }
  }
  if (
    url.searchParams.getAll("limit").length > 1 ||
    url.searchParams.getAll("offset").length > 1
  ) {
    return errorResponse(
      400,
      "INVALID_QUERY",
      "Each parameter may be supplied only once.",
    );
  }

  const limit = parseInteger(
    url.searchParams.get("limit"),
    "limit",
    1,
    MAX_LIMIT,
    DEFAULT_LIMIT,
  );
  if (!limit.ok) {
    return errorResponse(400, "INVALID_PAGINATION", limit.message);
  }

  const offset = parseInteger(
    url.searchParams.get("offset"),
    "offset",
    0,
    MAX_OFFSET,
    0,
  );
  if (!offset.ok) {
    return errorResponse(400, "INVALID_PAGINATION", offset.message);
  }

  const normalizedKey = apiKey?.trim();
  if (!normalizedKey) {
    console.warn("[ogd] DATA_GOV_IN_API_KEY is not configured");
    return errorResponse(
      503,
      "LIVE_DATA_UNAVAILABLE",
      "Data is temporarily unavailable.",
    );
  }

  try {
    const result = await fetchOgdResource({
      resource,
      apiKey: normalizedKey,
      limit: limit.value,
      offset: offset.value,
      fetchImpl,
      baseUrl,
      timeoutMs,
      now,
    });

    const records = result.records.map((record) =>
      normalizeRecord(record, resource),
    );
    const total = result.total;

    // A page starts at `offset`; the next page starts at `offset + limit`.
    // Never advertise a next page that the route would reject, even when the
    // source still reports records after this one.
    const nextOffset = offset.value + limit.value;
    const sourceHasMore =
      total !== null
        ? offset.value + records.length < total
        : records.length === limit.value;
    const hasMore =
      records.length > 0 && sourceHasMore && nextOffset <= MAX_OFFSET;

    return json(200, {
      data: {
        resource: {
          catalogueId: resource.catalogueId,
          resourceId: resource.resourceId,
          datasetTitle: resource.datasetTitle,
          resourceTitle: resource.resourceTitle,
          publisher: resource.publisher,
          description: resource.description,
          sourceName: resource.source.name,
          sourceUrl: resource.source.url,
          catalogueUrl: resource.source.catalogueUrl,
          geography: resource.geography,
          period: resource.period,
          frequency: resource.frequency,
          units: resource.units,
          licence: resource.licence,
          sourceUpdatedAt: result.sourceUpdatedAt ?? resource.sourceUpdatedAt,
          verifiedAt: resource.verifiedAt,
          verificationStatus: resource.verificationStatus,
          limitations: resource.limitations,
          transformations: resource.transformations,
        },
        fields: resource.fields,
        records,
        pagination: {
          limit: limit.value,
          offset: offset.value,
          returned: records.length,
          total,
          hasMore,
        },
        retrievedAt: result.retrievedAt,
        sourceUpdatedAt: result.sourceUpdatedAt,
      },
    });
  } catch (error) {
    if (error instanceof OgdClientError) {
      // Log only the stable error code. Never log the upstream URL or key.
      console.warn(`[ogd] upstream request failed: ${error.code}`);
      const mapped = CLIENT_ERROR_CODES[error.code];
      return errorResponse(mapped.status, error.code, mapped.message);
    }
    console.error("[ogd] unexpected handler failure");
    return errorResponse(
      500,
      "INTERNAL_ERROR",
      "The data could not be loaded.",
    );
  }
}
