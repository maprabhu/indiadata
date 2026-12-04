import type { OgdRecord, VerifiedOgdResource } from "@/types/ogd";

/**
 * Server-side OGD client core.
 *
 * This module does not read environment variables and does not import
 * `server-only`, so it can be tested without a real secret. It must only be
 * called by server code; the server-only wrapper is `src/lib/server/ogd.ts`.
 * The API key is passed in explicitly and is never included in an error.
 */

export type OgdClientErrorCode =
  | "UPSTREAM_AUTH"
  | "UPSTREAM_TIMEOUT"
  | "UPSTREAM_RATE_LIMITED"
  | "UPSTREAM_NOT_FOUND"
  | "UPSTREAM_UNAVAILABLE"
  | "UPSTREAM_INVALID_RESPONSE";

export class OgdClientError extends Error {
  readonly code: OgdClientErrorCode;
  readonly upstreamStatus: number | null;

  constructor(
    code: OgdClientErrorCode,
    message: string,
    upstreamStatus: number | null = null,
  ) {
    super(message);
    this.name = "OgdClientError";
    this.code = code;
    this.upstreamStatus = upstreamStatus;
  }
}

export type OgdFetchResult = {
  records: Record<string, unknown>[];
  total: number | null;
  sourceUpdatedAt: string | null;
  retrievedAt: string;
};

export const OGD_API_BASE_URL = "https://api.data.gov.in";
export const DEFAULT_TIMEOUT_MS = 8_000;
/** Maximum upstream response size, measured in UTF-16 code units (characters). */
export const MAX_RESPONSE_CHARS = 2_000_000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isAbortError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "name" in error &&
    (error.name === "AbortError" || error.name === "TimeoutError")
  );
}

function readTotal(payload: Record<string, unknown>): number | null {
  // Only `total` is treated as a collection total. A field such as `count` may
  // describe the current page, so using it here could overstate the total.
  const value = payload.total;
  if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
    return Math.floor(value);
  }
  if (typeof value === "string" && /^\d+$/.test(value.trim())) {
    return Number(value.trim());
  }
  return null;
}

function readSourceUpdatedAt(payload: Record<string, unknown>): string | null {
  const updated = payload.updated;
  return typeof updated === "string" && updated.trim().length > 0
    ? updated.trim()
    : null;
}

/**
 * Normalize a source value to a display-safe string.
 * Missing values stay `null`; they are never coerced to zero or an empty string.
 */
export function normalizeRecordValue(value: unknown): string | null {
  if (value === null || value === undefined) return null;
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
  }
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  return null;
}

/** Map one upstream record onto the verified field list. */
export function normalizeRecord(
  record: Record<string, unknown>,
  resource: VerifiedOgdResource,
): OgdRecord {
  const normalized: OgdRecord = {};
  for (const field of resource.fields) {
    normalized[field.key] = normalizeRecordValue(record[field.sourceName]);
  }
  return normalized;
}

export type FetchOgdResourceOptions = {
  resource: VerifiedOgdResource;
  apiKey: string;
  limit: number;
  offset: number;
  fetchImpl?: typeof fetch;
  baseUrl?: string;
  timeoutMs?: number;
  now?: () => Date;
};

/**
 * Read a response body while enforcing the size cap.
 *
 * The Content-Length pre-check is a fast path only: the header can be absent or
 * wrong, so the stream is measured as it is decoded and cancelled as soon as it
 * exceeds the cap instead of buffering an unbounded body first.
 */
async function readBoundedText(
  response: Response,
  upstreamStatus: number,
): Promise<string> {
  const body = response.body;
  if (!body) {
    throw new OgdClientError(
      "UPSTREAM_INVALID_RESPONSE",
      "The source response was empty.",
      upstreamStatus,
    );
  }

  const reader = body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      text += decoder.decode(value, { stream: true });
      if (text.length > MAX_RESPONSE_CHARS) {
        await reader.cancel().catch(() => undefined);
        throw new OgdClientError(
          "UPSTREAM_INVALID_RESPONSE",
          "The source response was too large.",
          upstreamStatus,
        );
      }
    }
    text += decoder.decode();
    if (text.length > MAX_RESPONSE_CHARS) {
      throw new OgdClientError(
        "UPSTREAM_INVALID_RESPONSE",
        "The source response was too large.",
        upstreamStatus,
      );
    }
    return text;
  } finally {
    reader.releaseLock();
  }
}

/**
 * Request one verified OGD resource and return its raw records plus pagination
 * metadata. The key is placed only in the upstream `api-key` query parameter.
 */
export async function fetchOgdResource({
  resource,
  apiKey,
  limit,
  offset,
  fetchImpl = fetch,
  baseUrl = OGD_API_BASE_URL,
  timeoutMs = DEFAULT_TIMEOUT_MS,
  now = () => new Date(),
}: FetchOgdResourceOptions): Promise<OgdFetchResult> {
  const url = new URL(`/resource/${encodeURIComponent(resource.resourceId)}`, baseUrl);
  url.searchParams.set("api-key", apiKey);
  url.searchParams.set("format", "json");
  url.searchParams.set("limit", String(limit));
  url.searchParams.set("offset", String(offset));

  // Use an explicit controller rather than `AbortSignal.timeout`, which is not
  // available in every server runtime (notably Vercel's Edge runtime).
  const controller = new AbortController();
  const timeout: ReturnType<typeof setTimeout> = setTimeout(
    () => controller.abort(),
    timeoutMs,
  );

  // The timeout covers the whole exchange, including reading the body. Without
  // that, a source that sends headers and then stalls would hold the function
  // open indefinitely.
  try {
    let response: Response;
    try {
      response = await fetchImpl(url, {
        method: "GET",
        headers: { Accept: "application/json" },
        cache: "no-store",
        // Redirects are never followed. The key travels in the query string, and
        // following a redirect would forward it to whatever host the source
        // names. A redirect is treated as an upstream failure instead.
        redirect: "manual",
        signal: controller.signal,
      });
    } catch (error) {
      if (isAbortError(error)) {
        throw new OgdClientError(
          "UPSTREAM_TIMEOUT",
          "The source did not respond in time.",
        );
      }
      throw new OgdClientError(
        "UPSTREAM_UNAVAILABLE",
        "The source could not be reached.",
      );
    }

    if (response.status === 401 || response.status === 403) {
      throw new OgdClientError(
        "UPSTREAM_AUTH",
        "The source rejected the server credentials.",
        response.status,
      );
    }
    if (response.status === 429) {
      throw new OgdClientError(
        "UPSTREAM_RATE_LIMITED",
        "The source is rate-limiting requests.",
        response.status,
      );
    }
    if (response.status === 404) {
      throw new OgdClientError(
        "UPSTREAM_NOT_FOUND",
        "The source did not recognise the resource.",
        response.status,
      );
    }
    if (!response.ok) {
      throw new OgdClientError(
        "UPSTREAM_UNAVAILABLE",
        "The source returned an error.",
        response.status,
      );
    }

    const contentType =
      response.headers.get("content-type")?.toLowerCase() ?? "";
    if (!contentType.includes("json")) {
      throw new OgdClientError(
        "UPSTREAM_INVALID_RESPONSE",
        "The source returned an unexpected content type.",
        response.status,
      );
    }

    // Fail early when the source advertises an oversized body. The text length is
    // checked again after reading because Content-Length may be absent or wrong.
    const contentLength = Number(response.headers.get("content-length") ?? "");
    if (Number.isFinite(contentLength) && contentLength > MAX_RESPONSE_CHARS) {
      throw new OgdClientError(
        "UPSTREAM_INVALID_RESPONSE",
        "The source response was too large.",
        response.status,
      );
    }

    let text: string;
    try {
      text = await readBoundedText(response, response.status);
    } catch (error) {
      if (error instanceof OgdClientError) throw error;
      if (isAbortError(error)) {
        throw new OgdClientError(
          "UPSTREAM_TIMEOUT",
          "The source did not respond in time.",
        );
      }
      throw new OgdClientError(
        "UPSTREAM_INVALID_RESPONSE",
        "The source response could not be read.",
        response.status,
      );
    }

    if (text.length > MAX_RESPONSE_CHARS) {
      throw new OgdClientError(
        "UPSTREAM_INVALID_RESPONSE",
        "The source response was too large.",
        response.status,
      );
    }

    let payload: unknown;
    try {
      payload = JSON.parse(text);
    } catch {
      throw new OgdClientError(
        "UPSTREAM_INVALID_RESPONSE",
        "The source returned invalid JSON.",
        response.status,
      );
    }

    if (!isRecord(payload)) {
      throw new OgdClientError(
        "UPSTREAM_INVALID_RESPONSE",
        "The source returned an unexpected response shape.",
        response.status,
      );
    }

    const rawRecords = Array.isArray(payload.records)
      ? payload.records
      : Array.isArray(payload.data)
        ? payload.data
        : null;

    if (!rawRecords || !rawRecords.every(isRecord)) {
      throw new OgdClientError(
        "UPSTREAM_INVALID_RESPONSE",
        "The source response did not contain a valid record list.",
        response.status,
      );
    }

    if (rawRecords.length > limit) {
      throw new OgdClientError(
        "UPSTREAM_INVALID_RESPONSE",
        "The source returned more records than requested.",
        response.status,
      );
    }

    return {
      records: rawRecords,
      total: readTotal(payload),
      sourceUpdatedAt: readSourceUpdatedAt(payload),
      retrievedAt: now().toISOString(),
    };
  } finally {
    clearTimeout(timeout);
  }
}
