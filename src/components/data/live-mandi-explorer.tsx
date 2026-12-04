"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/ui/states";
import type {
  OgdApiError,
  OgdApiSuccess,
  OgdRecord,
  VerifiedOgdResource,
} from "@/types/ogd";

const PAGE_SIZE = 10;

/**
 * Parse an arrival date exactly as the source publishes it.
 *
 * The observed records use `DD/MM/YYYY`. Anything else is left unparsed rather
 * than guessed, so the page never invents a date interpretation.
 */
function parseSourceDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return date;
}

function formatSourceDate(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/** The observed date range of the rows on the current page, if parseable. */
function getPageDateSpan(
  records: readonly OgdRecord[],
): { first: string; last: string } | null {
  const dates = records
    .map((record) => parseSourceDate(record.arrivalDate))
    .filter((date): date is Date => date !== null)
    .sort((a, b) => a.getTime() - b.getTime());

  if (dates.length === 0) return null;
  return {
    first: formatSourceDate(dates[0]),
    last: formatSourceDate(dates[dates.length - 1]),
  };
}

type LoadState =
  | { kind: "loading" }
  | { kind: "success"; data: OgdApiSuccess["data"] }
  | { kind: "error"; code: string; message: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isSuccess(value: unknown): value is OgdApiSuccess {
  if (!isRecord(value) || !isRecord(value.data)) return false;
  const data = value.data;
  return (
    Array.isArray(data.records) &&
    Array.isArray(data.fields) &&
    isRecord(data.pagination) &&
    typeof data.retrievedAt === "string"
  );
}

function isError(value: unknown): value is OgdApiError {
  return (
    isRecord(value) &&
    isRecord(value.error) &&
    typeof value.error.code === "string"
  );
}

function errorMessage(code: string): string {
  switch (code) {
    case "LIVE_DATA_UNAVAILABLE":
      return "Data is not available in this environment. No data has been substituted.";
    case "UPSTREAM_AUTH":
      return "The OGD API rejected the server request. No data has been substituted.";
    case "UPSTREAM_TIMEOUT":
      return "The OGD API did not respond in time. No data has been substituted.";
    case "UPSTREAM_RATE_LIMITED":
      return "The OGD API is temporarily rate-limiting requests. Please try again later.";
    case "TOO_MANY_REQUESTS":
      return "Too many requests were sent in a short time. Please wait a moment and try again. No data has been substituted.";
    case "UPSTREAM_INVALID_RESPONSE":
      return "The OGD API returned an unexpected response. No data has been substituted.";
    default:
      return "The records could not be loaded. No data has been substituted.";
  }
}

function formatTimestamp(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const formatted = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "medium",
    timeZone: "Asia/Kolkata",
  }).format(date);
  return `${formatted} IST`;
}

export function LiveMandiExplorer({
  resource,
}: {
  resource: VerifiedOgdResource;
}) {
  const [state, setState] = useState<LoadState>({ kind: "loading" });
  const [offset, setOffset] = useState(0);
  const abortRef = useRef<AbortController | null>(null);

  const load = useCallback(
    async (nextOffset: number) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      setState({ kind: "loading" });

      try {
        const params = new URLSearchParams({
          limit: String(PAGE_SIZE),
          offset: String(nextOffset),
        });
        const response = await fetch(
          `/api/ogd/${encodeURIComponent(resource.resourceId)}?${params.toString()}`,
          {
            headers: { Accept: "application/json" },
            signal: controller.signal,
          },
        );
        const body: unknown = await response.json().catch(() => null);

        if (controller.signal.aborted) return;

        if (!response.ok) {
          const code =
            response.status === 429
              ? "TOO_MANY_REQUESTS"
              : isError(body)
                ? body.error.code
                : "NETWORK";
          setState({ kind: "error", code, message: errorMessage(code) });
          return;
        }

        if (!isSuccess(body)) {
          setState({
            kind: "error",
            code: "UPSTREAM_INVALID_RESPONSE",
            message: errorMessage("UPSTREAM_INVALID_RESPONSE"),
          });
          return;
        }

        setState({ kind: "success", data: body.data });
        setOffset(nextOffset);
      } catch {
        if (controller.signal.aborted) return;
        setState({
          kind: "error",
          code: "NETWORK",
          message: "The records could not be loaded. Check your connection and try again.",
        });
      }
    },
    [resource.resourceId],
  );

  useEffect(() => {
    // Defer the first request so the effect does not synchronously set state
    // during render. The cleanup aborts a request that is still in flight.
    let active = true;
    queueMicrotask(() => {
      if (active) void load(0);
    });
    return () => {
      active = false;
      abortRef.current?.abort();
    };
  }, [load]);

  if (state.kind === "loading") {
    return (
      <div className="space-y-4">
        <LiveHeader resource={resource} />
        <LoadingState label="Requesting records from the OGD API" rows={5} />
      </div>
    );
  }

  if (state.kind === "error") {
    return (
      <div className="space-y-4">
        <LiveHeader resource={resource} />
        <ErrorState
          title="Records could not be loaded"
          description={state.message}
          action={
            <Button variant="secondary" onClick={() => void load(offset)}>
              Try again
            </Button>
          }
        />
      </div>
    );
  }

  const { data } = state;
  const { pagination } = data;
  const dateSpan = getPageDateSpan(data.records);
  const start = pagination.returned > 0 ? pagination.offset + 1 : 0;
  const end = pagination.offset + pagination.returned;

  return (
    <div className="space-y-6">
      <LiveHeader resource={resource} data={data} />

      <div className="rounded-card border border-border bg-white p-4 sm:p-6">
        <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-600">
          <Icon name="lock" className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
          <span>
            These records are fetched on demand from the OGD Platform India
            through IndiaData&rsquo;s server. The OGD API key stays on the server
            and is never sent to your browser. IndiaData does not store the
            fetched records.
          </span>
        </p>

        {pagination.returned === 0 ? (
          <div className="mt-6">
            <EmptyState
              title="No records returned"
              description="The source responded successfully but returned no records for this page. This is not zero; it means no rows were returned."
              action={
                <Button variant="secondary" onClick={() => void load(0)}>
                  Reload first page
                </Button>
              }
            />
          </div>
        ) : (
          <>
            <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900">
              <span className="font-semibold">Check the dates.</span> Rows are
              shown in the order the source returns them. The source does not
              promise newest-first ordering, so this page may not contain the
              latest prices.
              {dateSpan ? (
                <>
                  {" "}
                  {dateSpan.first === dateSpan.last
                    ? `Every row on this page is dated ${dateSpan.first}.`
                    : `Rows on this page span ${dateSpan.first} to ${dateSpan.last}.`}
                </>
              ) : null}{" "}
              Dates are shown exactly as published (for example{" "}
              <span className="whitespace-nowrap">21/03/2006</span>).
            </p>

            <div className="mt-5 overflow-x-auto rounded-lg border border-border">
              <table className="min-w-full border-collapse text-left text-sm">
                <caption className="sr-only">
                  {resource.datasetTitle} records, page starting at offset{" "}
                  {pagination.offset}
                </caption>
                <thead className="bg-bg-50">
                  <tr>
                    {resource.fields.map((field) => (
                      <th
                        key={field.key}
                        scope="col"
                        className={`whitespace-nowrap px-3 py-2.5 text-xs font-semibold text-ink-700 ${
                          field.type === "price" ? "text-right" : ""
                        }`}
                      >
                        {field.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.records.map((record, index) => (
                    <tr
                      key={`${pagination.offset}-${index}`}
                      className="border-t border-border align-top"
                    >
                      {resource.fields.map((field) => {
                        const value = record[field.key];
                        return (
                          <td
                            key={field.key}
                            className={`px-3 py-2.5 text-ink-700 ${
                              field.type === "price"
                                ? "text-right tabular-nums"
                                : ""
                            }`}
                          >
                            {value ?? (
                              <span className="text-muted-500">
                                Not available
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex flex-col gap-3 text-sm text-muted-600 sm:flex-row sm:items-center sm:justify-between">
              <p>
                {pagination.total !== null
                  ? `Showing ${start}–${end} of ${pagination.total} records`
                  : `Showing ${pagination.returned} records from offset ${pagination.offset}`}
              </p>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={pagination.offset === 0}
                  onClick={() =>
                    void load(Math.max(0, pagination.offset - PAGE_SIZE))
                  }
                >
                  Previous
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={!pagination.hasMore}
                  onClick={() => void load(pagination.offset + PAGE_SIZE)}
                >
                  Next
                </Button>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="rounded-card border border-border bg-white p-4 sm:p-6">
        <h2 className="text-sm font-semibold text-ink-900">
          Source notes and limitations
        </h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-600">
          {resource.limitations.map((limitation) => (
            <li key={limitation} className="flex items-start gap-2">
              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-400" />
              <span>{limitation}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs leading-relaxed text-muted-500">
          Field mapping: {resource.transformations.join(" ")}
        </p>
      </div>
    </div>
  );
}

function LiveHeader({
  resource,
  data,
}: {
  resource: VerifiedOgdResource;
  data?: OgdApiSuccess["data"];
}) {
  return (
    <section className="rounded-card border border-border bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <Badge
          tone={
            resource.apiAvailability.authenticatedFetchObserved
              ? "info"
              : "neutral"
          }
        >
          <Icon name="database" className="h-3.5 w-3.5" />
          {resource.apiAvailability.authenticatedFetchObserved
            ? "OGD API — authenticated"
            : "OGD API — unconfirmed"}
        </Badge>
        <span className="text-xs font-medium text-muted-500">
          {resource.apiAvailability.authenticatedFetchObserved
            ? "Verified connection"
            : "Catalogue-listed resource"}{" "}
          · {resource.catalogueId}
        </span>
      </div>

      <h2 className="mt-4 text-xl font-semibold tracking-tight text-ink-900">
        {resource.datasetTitle}
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-600">
        {resource.description}
      </p>

      <dl className="mt-5 grid gap-4 border-t border-border pt-5 text-sm sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-500">
            Source
          </dt>
          <dd className="mt-1 text-ink-700">
            <a
              href={resource.source.url}
              target="_blank"
              rel="noreferrer noopener"
              className="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-600"
            >
              {resource.source.name}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-500">
            Publisher
          </dt>
          <dd className="mt-1 text-ink-700">{resource.publisher}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-500">
            Geography
          </dt>
          <dd className="mt-1 text-ink-700">{resource.geography}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-500">
            Frequency
          </dt>
          <dd className="mt-1 text-ink-700">
            {resource.frequency ?? "Not stated on the source page"}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-500">
            Units
          </dt>
          <dd className="mt-1 text-ink-700">
            {resource.units ?? "Not stated on the source page"}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-500">
            Licence
          </dt>
          <dd className="mt-1 text-ink-700">
            {resource.licence ?? "Not stated on the resource page"}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-500">
            Retrieved
          </dt>
          <dd className="mt-1 text-ink-700">
            {data ? formatTimestamp(data.retrievedAt) : "Waiting for the source"}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-500">
            Source-reported update
          </dt>
          <dd className="mt-1 text-ink-700">
            {data?.sourceUpdatedAt
              ? formatTimestamp(data.sourceUpdatedAt)
              : "Not provided by the API response"}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-500">
            Catalogue page
          </dt>
          <dd className="mt-1">
            <a
              href={resource.source.catalogueUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-600"
            >
              View the source catalogue
            </a>
          </dd>
        </div>
      </dl>

      <p className="mt-5 text-xs leading-relaxed text-muted-500">
        Metadata from the source catalogue. The authenticated request is made at
        request time; if the key is missing or the source rejects the request, the
        page shows an error instead of substituting data.
      </p>

      {!resource.apiAvailability.authenticatedFetchObserved ? (
        <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900">
          Authenticated access to this source has not yet been confirmed. Until
          it is, treat the connection as pending verification rather than a
          confirmed live data feed.
        </p>
      ) : null}
    </section>
  );
}
