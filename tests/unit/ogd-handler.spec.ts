import { expect, test } from "@playwright/test";
import {
  mandiPriceDataset,
  verifiedOgdResources,
} from "@/data/catalogue/ogd-resources";
import { normalizeRecordValue } from "@/lib/ogd/client";
import { readDataGovApiKey } from "@/lib/ogd/env";
import { handleOgdRequest, MAX_OFFSET } from "@/lib/ogd/handler";

const API_KEY = "unit-test-key-not-a-real-secret";
const RESOURCE_ID = mandiPriceDataset.resourceId;
const OTHER_VALID_ID = "00000000-0000-4000-8000-000000000000";

type FetchCapture = {
  calls: URL[];
  fetchImpl: typeof fetch;
};

function capture(response: Response): FetchCapture {
  const calls: URL[] = [];
  const fetchImpl = (async (input: RequestInfo | URL) => {
    calls.push(input instanceof URL ? input : new URL(String(input)));
    return response;
  }) as typeof fetch;
  return { calls, fetchImpl };
}

function makeRequest(query = ""): Request {
  return new Request(
    `https://indiadata.test/api/ogd/${RESOURCE_ID}${query}`,
  );
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function recordsPayload(records: Record<string, unknown>[], extra = {}) {
  return {
    title: "Test resource",
    total: records.length,
    updated: "2026-12-04T10:00:00.000Z",
    records,
    ...extra,
  };
}

function rows(count: number): Record<string, unknown>[] {
  return Array.from({ length: count }, (_, index) => ({
    State: `State ${index + 1}`,
  }));
}

test("missing API key returns a safe 503 without calling upstream", async () => {
  let called = false;
  const fetchImpl = (async () => {
    called = true;
    return json({});
  }) as typeof fetch;

  const response = await handleOgdRequest(makeRequest(), {
    resourceId: RESOURCE_ID,
    apiKey: undefined,
    fetchImpl,
  });

  expect(response.status).toBe(503);
  expect(await response.json()).toEqual({
    error: {
      code: "LIVE_DATA_UNAVAILABLE",
      message: "Data is temporarily unavailable.",
    },
  });
  expect(called).toBe(false);
});

test("server key loading accepts only a non-empty DATA_GOV_IN_API_KEY", () => {
  expect(readDataGovApiKey({})).toBeUndefined();
  expect(readDataGovApiKey({ DATA_GOV_IN_API_KEY: "" })).toBeUndefined();
  expect(readDataGovApiKey({ DATA_GOV_IN_API_KEY: "   " })).toBeUndefined();
  expect(readDataGovApiKey({ DATA_GOV_IN_API_KEY: ` ${API_KEY} ` })).toBe(
    API_KEY,
  );
  expect(
    readDataGovApiKey({
      NEXT_PUBLIC_DATA_GOV_IN_API_KEY: API_KEY,
    }),
  ).toBeUndefined();
});

test("Preview deployments ignore the key unless explicitly opted in", () => {
  expect(
    readDataGovApiKey({
      VERCEL_ENV: "preview",
      DATA_GOV_IN_API_KEY: API_KEY,
    }),
  ).toBeUndefined();
  expect(
    readDataGovApiKey({
      VERCEL_ENV: "preview",
      DATA_GOV_IN_API_KEY: API_KEY,
      OGD_ALLOW_PREVIEW_KEY: "false",
    }),
  ).toBeUndefined();
  expect(
    readDataGovApiKey({
      VERCEL_ENV: "preview",
      DATA_GOV_IN_API_KEY: API_KEY,
      OGD_ALLOW_PREVIEW_KEY: "true",
    }),
  ).toBe(API_KEY);
  expect(
    readDataGovApiKey({
      VERCEL_ENV: "production",
      DATA_GOV_IN_API_KEY: API_KEY,
    }),
  ).toBe(API_KEY);
  expect(
    readDataGovApiKey({
      VERCEL_ENV: "development",
      DATA_GOV_IN_API_KEY: API_KEY,
    }),
  ).toBe(API_KEY);
});

test("loads the key on the server, calls the allow-listed resource, and never returns the key", async () => {
  const { calls, fetchImpl } = capture(
    json(
      recordsPayload(
        [
          {
            State: "Test State",
            District: "Test District",
            Market: "Test Market",
            Commodity: "Test Commodity",
            Variety: "Test Variety",
            Grade: "A",
            Arrival_Date: "2026-12-04",
            Min_Price: "100",
            Max_Price: "200",
            Modal_Price: "150",
            Commodity_Code: "1",
          },
          {
            State: "Test State",
            District: "",
            Market: null,
            Commodity: "Test Commodity",
          },
        ],
        { total: 2 },
      ),
    ),
  );

  const response = await handleOgdRequest(makeRequest("?limit=10&offset=0"), {
    resourceId: RESOURCE_ID,
    apiKey: API_KEY,
    fetchImpl,
    now: () => new Date("2026-12-04T12:00:00.000Z"),
  });

  expect(response.status).toBe(200);
  const body = await response.json();

  expect(calls).toHaveLength(1);
  expect(calls[0].origin).toBe("https://api.data.gov.in");
  expect(calls[0].pathname).toBe(`/resource/${RESOURCE_ID}`);
  expect(calls[0].searchParams.get("api-key")).toBe(API_KEY);
  expect(calls[0].searchParams.get("format")).toBe("json");
  expect(calls[0].searchParams.get("limit")).toBe("10");
  expect(calls[0].searchParams.get("offset")).toBe("0");

  expect(body.data.records[0]).toEqual({
    state: "Test State",
    district: "Test District",
    market: "Test Market",
    commodity: "Test Commodity",
    variety: "Test Variety",
    grade: "A",
    arrivalDate: "2026-12-04",
    minPrice: "100",
    maxPrice: "200",
    modalPrice: "150",
    commodityCode: "1",
  });
  expect(body.data.records[1]).toMatchObject({
    state: "Test State",
    district: null,
    market: null,
    minPrice: null,
  });
  expect(body.data.pagination).toEqual({
    limit: 10,
    offset: 0,
    returned: 2,
    total: 2,
    hasMore: false,
  });
  expect(body.data.resource.resourceId).toBe(RESOURCE_ID);
  expect(body.data.sourceUpdatedAt).toBe("2026-12-04T10:00:00.000Z");
  expect(body.data.retrievedAt).toBe("2026-12-04T12:00:00.000Z");

  expect(JSON.stringify(body)).not.toContain(API_KEY);
  expect(JSON.stringify(body)).not.toContain("api-key");
});

test("authentication failure is mapped to a safe 502", async () => {
  const { fetchImpl } = capture(
    json({ error: "Key not authorised" }, 403),
  );

  const response = await handleOgdRequest(makeRequest(), {
    resourceId: RESOURCE_ID,
    apiKey: API_KEY,
    fetchImpl,
  });
  const body = await response.json();

  expect(response.status).toBe(502);
  expect(body.error.code).toBe("UPSTREAM_AUTH");
  expect(JSON.stringify(body)).not.toContain(API_KEY);
  expect(JSON.stringify(body)).not.toContain("Key not authorised");
});

test("invalid and unknown resource identifiers are rejected before upstream", async () => {
  let called = false;
  const fetchImpl = (async () => {
    called = true;
    return json({});
  }) as typeof fetch;

  const invalid = await handleOgdRequest(makeRequest(), {
    resourceId: "not-a-uuid",
    apiKey: API_KEY,
    fetchImpl,
  });
  expect(invalid.status).toBe(400);
  expect((await invalid.json()).error.code).toBe("INVALID_RESOURCE_ID");

  const unknown = await handleOgdRequest(makeRequest(), {
    resourceId: OTHER_VALID_ID,
    apiKey: API_KEY,
    fetchImpl,
  });
  expect(unknown.status).toBe(404);
  expect((await unknown.json()).error.code).toBe("RESOURCE_NOT_FOUND");
  expect(called).toBe(false);
});

test("invalid pagination and unknown query parameters are rejected", async () => {
  const { fetchImpl } = capture(json(recordsPayload([])));

  const queries = [
    "?limit=0",
    "?limit=101",
    "?limit=abc",
    "?limit=1.5",
    "?limit=-1",
    "?offset=-1",
    "?offset=5001",
    "?limit=1&limit=2",
    "?foo=bar",
  ];

  for (const query of queries) {
    const response = await handleOgdRequest(makeRequest(query), {
      resourceId: RESOURCE_ID,
      apiKey: API_KEY,
      fetchImpl,
    });
    expect(response.status, query).toBe(400);
    const body = await response.json();
    expect(["INVALID_PAGINATION", "INVALID_QUERY"], query).toContain(
      body.error.code,
    );
  }
});

test("upstream timeout is mapped to 504", async () => {
  const fetchImpl = (async () => {
    throw new DOMException("The operation was aborted.", "TimeoutError");
  }) as typeof fetch;

  const response = await handleOgdRequest(makeRequest(), {
    resourceId: RESOURCE_ID,
    apiKey: API_KEY,
    fetchImpl,
  });

  expect(response.status).toBe(504);
  expect((await response.json()).error.code).toBe("UPSTREAM_TIMEOUT");
});

test("upstream server error is mapped to 502", async () => {
  const { fetchImpl } = capture(json({ error: "boom" }, 500));

  const response = await handleOgdRequest(makeRequest(), {
    resourceId: RESOURCE_ID,
    apiKey: API_KEY,
    fetchImpl,
  });

  expect(response.status).toBe(502);
  expect((await response.json()).error.code).toBe("UPSTREAM_UNAVAILABLE");
});

test("upstream rate limiting is mapped to 503", async () => {
  const { fetchImpl } = capture(json({ error: "slow down" }, 429));

  const response = await handleOgdRequest(makeRequest(), {
    resourceId: RESOURCE_ID,
    apiKey: API_KEY,
    fetchImpl,
  });

  expect(response.status).toBe(503);
  expect((await response.json()).error.code).toBe("UPSTREAM_RATE_LIMITED");
});

test("an upstream 404 is mapped to a safe 502", async () => {
  const { fetchImpl } = capture(json({ error: "missing" }, 404));

  const response = await handleOgdRequest(makeRequest(), {
    resourceId: RESOURCE_ID,
    apiKey: API_KEY,
    fetchImpl,
  });

  expect(response.status).toBe(502);
  expect((await response.json()).error.code).toBe("UPSTREAM_NOT_FOUND");
});

test("a redirect is not followed and is mapped to a safe 502", async () => {
  let calls = 0;
  let init: RequestInit | undefined;
  const fetchImpl = (async (
    _input: RequestInfo | URL,
    options?: RequestInit,
  ) => {
    calls += 1;
    init = options;
    return new Response(null, {
      status: 301,
      headers: { location: "https://elsewhere.invalid/resource" },
    });
  }) as typeof fetch;

  const response = await handleOgdRequest(makeRequest(), {
    resourceId: RESOURCE_ID,
    apiKey: API_KEY,
    fetchImpl,
  });
  const body = await response.json();

  expect(init?.redirect).toBe("manual");
  // The key must never be re-sent to a redirect target.
  expect(calls).toBe(1);
  expect(response.status).toBe(502);
  expect(body.error.code).toBe("UPSTREAM_UNAVAILABLE");
  expect(JSON.stringify(body)).not.toContain("elsewhere.invalid");
});

test("an abort while reading the body is mapped to 504", async () => {
  const stream = new ReadableStream<Uint8Array>({
    pull() {
      throw new DOMException("The operation was aborted.", "AbortError");
    },
  });
  const fetchImpl = (async () =>
    new Response(stream, {
      status: 200,
      headers: { "content-type": "application/json" },
    })) as typeof fetch;

  const response = await handleOgdRequest(makeRequest(), {
    resourceId: RESOURCE_ID,
    apiKey: API_KEY,
    fetchImpl,
  });

  expect(response.status).toBe(504);
  expect((await response.json()).error.code).toBe("UPSTREAM_TIMEOUT");
});

test("invalid JSON and malformed record lists are rejected", async () => {
  const invalidJson = (async () =>
    new Response("not json", {
      status: 200,
      headers: { "content-type": "application/json" },
    })) as typeof fetch;

  const first = await handleOgdRequest(makeRequest(), {
    resourceId: RESOURCE_ID,
    apiKey: API_KEY,
    fetchImpl: invalidJson,
  });
  expect(first.status).toBe(502);
  expect((await first.json()).error.code).toBe("UPSTREAM_INVALID_RESPONSE");

  const { fetchImpl } = capture(json({ records: "not-an-array" }));
  const second = await handleOgdRequest(makeRequest(), {
    resourceId: RESOURCE_ID,
    apiKey: API_KEY,
    fetchImpl,
  });
  expect(second.status).toBe(502);
  expect((await second.json()).error.code).toBe("UPSTREAM_INVALID_RESPONSE");
});

test("an oversized upstream response is rejected", async () => {
  const fetchImpl = (async () =>
    new Response("{}", {
      status: 200,
      headers: {
        "content-type": "application/json",
        "content-length": "2000001",
      },
    })) as typeof fetch;

  const response = await handleOgdRequest(makeRequest(), {
    resourceId: RESOURCE_ID,
    apiKey: API_KEY,
    fetchImpl,
  });

  expect(response.status).toBe(502);
  expect((await response.json()).error.code).toBe("UPSTREAM_INVALID_RESPONSE");
});

test("an oversized streamed response without a content-length is rejected", async () => {
  const oversized = "x".repeat(2_000_001);
  let cancelled = false;
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(oversized));
      // Intentionally left open so cancellation is observable.
    },
    cancel() {
      cancelled = true;
    },
  });
  const fetchImpl = (async () =>
    new Response(stream, {
      status: 200,
      headers: { "content-type": "application/json" },
    })) as typeof fetch;

  const response = await handleOgdRequest(makeRequest(), {
    resourceId: RESOURCE_ID,
    apiKey: API_KEY,
    fetchImpl,
  });

  expect(response.status).toBe(502);
  expect((await response.json()).error.code).toBe("UPSTREAM_INVALID_RESPONSE");
  expect(cancelled).toBe(true);
});

test("verified-api status requires an observed authenticated response", () => {
  for (const resource of verifiedOgdResources) {
    if (resource.verificationStatus === "verified-api") {
      expect(resource.apiAvailability.authenticatedFetchObserved).toBe(true);
      expect(resource.apiAvailability.shapeVerified).toBe(true);
    }
  }
});

test("the sole catalogue entry is verified only with observed evidence", () => {
  expect(mandiPriceDataset.verificationStatus).toBe("verified-api");
  expect(mandiPriceDataset.apiAvailability.authenticatedFetchObserved).toBe(
    true,
  );
  expect(mandiPriceDataset.apiAvailability.shapeVerified).toBe(true);
  expect(mandiPriceDataset.verifiedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
});

test("upstream cannot return more records than requested", async () => {
  const { fetchImpl } = capture(
    json(recordsPayload([{ State: "A" }, { State: "B" }, { State: "C" }])),
  );

  const response = await handleOgdRequest(makeRequest("?limit=2"), {
    resourceId: RESOURCE_ID,
    apiKey: API_KEY,
    fetchImpl,
  });

  expect(response.status).toBe(502);
  expect((await response.json()).error.code).toBe("UPSTREAM_INVALID_RESPONSE");
});

test("an empty result is a successful empty page, not zero", async () => {
  const { fetchImpl } = capture(json(recordsPayload([], { total: 0 })));

  const response = await handleOgdRequest(makeRequest("?limit=10&offset=0"), {
    resourceId: RESOURCE_ID,
    apiKey: API_KEY,
    fetchImpl,
  });
  const body = await response.json();

  expect(response.status).toBe(200);
  expect(body.data.records).toEqual([]);
  expect(body.data.pagination).toEqual({
    limit: 10,
    offset: 0,
    returned: 0,
    total: 0,
    hasMore: false,
  });
});

test("pagination reports hasMore from the source total", async () => {
  const { fetchImpl } = capture(
    json(recordsPayload([{ State: "A" }, { State: "B" }], { total: 25 })),
  );

  const response = await handleOgdRequest(makeRequest("?limit=2&offset=2"), {
    resourceId: RESOURCE_ID,
    apiKey: API_KEY,
    fetchImpl,
  });
  const body = await response.json();

  expect(response.status).toBe(200);
  expect(body.data.pagination).toEqual({
    limit: 2,
    offset: 2,
    returned: 2,
    total: 25,
    hasMore: true,
  });
});

test("hasMore is true when the next page starts exactly at MAX_OFFSET", async () => {
  const { fetchImpl } = capture(
    json(recordsPayload(rows(10), { total: 100_000 })),
  );

  const offset = MAX_OFFSET - 10;
  const response = await handleOgdRequest(
    makeRequest(`?limit=10&offset=${offset}`),
    {
      resourceId: RESOURCE_ID,
      apiKey: API_KEY,
      fetchImpl,
    },
  );
  const body = await response.json();

  expect(response.status).toBe(200);
  expect(body.data.pagination).toEqual({
    limit: 10,
    offset,
    returned: 10,
    total: 100_000,
    hasMore: true,
  });
});

test("hasMore is false when the next page would exceed MAX_OFFSET", async () => {
  const { fetchImpl } = capture(
    json(recordsPayload(rows(10), { total: 100_000 })),
  );

  const response = await handleOgdRequest(
    makeRequest(`?limit=10&offset=${MAX_OFFSET}`),
    {
      resourceId: RESOURCE_ID,
      apiKey: API_KEY,
      fetchImpl,
    },
  );
  const body = await response.json();

  expect(response.status).toBe(200);
  expect(body.data.pagination).toEqual({
    limit: 10,
    offset: MAX_OFFSET,
    returned: 10,
    total: 100_000,
    hasMore: false,
  });
});

test("hasMore is false when a short step from MAX_OFFSET would overshoot", async () => {
  const { fetchImpl } = capture(
    json(recordsPayload(rows(10), { total: 100_000 })),
  );

  const offset = MAX_OFFSET - 5;
  const response = await handleOgdRequest(
    makeRequest(`?limit=10&offset=${offset}`),
    {
      resourceId: RESOURCE_ID,
      apiKey: API_KEY,
      fetchImpl,
    },
  );
  const body = await response.json();

  expect(response.status).toBe(200);
  expect(body.data.pagination.offset).toBe(offset);
  expect(body.data.pagination.returned).toBe(10);
  expect(body.data.pagination.hasMore).toBe(false);
});

test("an empty page near MAX_OFFSET has no next page", async () => {
  const { fetchImpl } = capture(
    json(recordsPayload([], { total: 100_000 })),
  );

  const offset = MAX_OFFSET - 10;
  const response = await handleOgdRequest(
    makeRequest(`?limit=10&offset=${offset}`),
    {
      resourceId: RESOURCE_ID,
      apiKey: API_KEY,
      fetchImpl,
    },
  );
  const body = await response.json();

  expect(response.status).toBe(200);
  expect(body.data.pagination).toEqual({
    limit: 10,
    offset,
    returned: 0,
    total: 100_000,
    hasMore: false,
  });
});

test("a page count is not treated as a collection total", async () => {
  const { fetchImpl } = capture(
    json({
      records: [{ State: "A" }, { State: "B" }],
      count: 2,
    }),
  );

  const response = await handleOgdRequest(makeRequest("?limit=2&offset=0"), {
    resourceId: RESOURCE_ID,
    apiKey: API_KEY,
    fetchImpl,
  });
  const body = await response.json();

  expect(response.status).toBe(200);
  expect(body.data.pagination.total).toBeNull();
  // Without a total, a full page is assumed to have more.
  expect(body.data.pagination.hasMore).toBe(true);
});

test("missing values stay null while zero remains zero", () => {
  expect(normalizeRecordValue(null)).toBeNull();
  expect(normalizeRecordValue(undefined)).toBeNull();
  expect(normalizeRecordValue("")).toBeNull();
  expect(normalizeRecordValue("   ")).toBeNull();
  expect(normalizeRecordValue(0)).toBe("0");
  expect(normalizeRecordValue("0")).toBe("0");
  expect(normalizeRecordValue(false)).toBe("false");
  expect(normalizeRecordValue({})).toBeNull();
});
