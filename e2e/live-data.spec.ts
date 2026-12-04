import { expect, test } from "@playwright/test";

const resource = {
  catalogueId: "ogd-mandi-daily-prices",
  resourceId: "35985678-0d79-46b4-9ed6-6f13308a1d24",
  datasetTitle:
    "Current daily price of various commodities from various markets (Mandi)",
  resourceTitle: "Variety-wise Daily Market Prices Data of Commodity",
  publisher:
    "Directorate of Marketing and Inspection (DMI), Department of Agriculture and Farmers Welfare, Ministry of Agriculture and Farmers Welfare",
  description: "Test description for the live mandi price explorer.",
  sourceName: "Open Government Data (OGD) Platform India",
  sourceUrl:
    "https://www.data.gov.in/resource/variety-wise-daily-market-prices-data-commodity",
  catalogueUrl:
    "https://www.data.gov.in/catalog/current-daily-price-various-commodities-various-markets-mandi",
  geography: "All India, as stated by the source",
  period: null,
  frequency: "Daily",
  units: null,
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
    notes: "Test fixture for the authenticated connection label.",
  },
  limitations: ["Test limitation: values are shown as published."],
  transformations: ["Test transformation: field names are mapped."],
};

const fields = [
  { key: "state", sourceName: "State", label: "State", type: "string", unit: null },
  {
    key: "district",
    sourceName: "District",
    label: "District",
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
    key: "arrivalDate",
    sourceName: "Arrival_Date",
    label: "Arrival date",
    type: "date",
    unit: null,
  },
  {
    key: "modalPrice",
    sourceName: "Modal_Price",
    label: "Modal price",
    type: "price",
    unit: null,
  },
];

function successBody() {
  return {
    data: {
      resource,
      fields,
      records: [
        {
          state: "Test State",
          district: "Test District",
          commodity: "Test Commodity",
          arrivalDate: "21/03/2006",
          modalPrice: "150",
        },
        {
          state: "Test State",
          district: "Test District",
          commodity: "Another Commodity",
          arrivalDate: "25/03/2006",
          modalPrice: null,
        },
      ],
      pagination: {
        limit: 10,
        offset: 0,
        returned: 2,
        total: 2,
        hasMore: false,
      },
      retrievedAt: "2026-12-04T12:00:00.000Z",
      sourceUpdatedAt: null,
    },
  };
}

test.describe("OGD connection page", () => {
  test("renders records, attribution, and missing values without calling OGD from the browser", async ({
    page,
  }) => {
    const externalRequests: string[] = [];
    page.on("request", (request) => {
      if (request.url().includes("api.data.gov.in")) {
        externalRequests.push(request.url());
      }
    });

    await page.route("**/api/ogd/**", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(successBody()),
      });
    });

    await page.goto("/datasets/mandi-prices");

    await expect(
      page.getByRole("heading", { level: 1, name: /Daily mandi prices/i }),
    ).toBeVisible();
    await expect(
      page.getByText("OGD API — authenticated").first(),
    ).toBeVisible();
    await expect(page.getByText("Verified connection").first()).toBeVisible();
    await expect(page.getByText("Test State").first()).toBeVisible();
    await expect(page.getByText("Test Commodity")).toBeVisible();
    await expect(page.getByText("Not available").first()).toBeVisible();
    await expect(page.getByText(/Showing 1–2 of 2 records/)).toBeVisible();
    await expect(
      page.getByText(/does not promise newest-first ordering/i).first(),
    ).toBeVisible();
    await expect(
      page.getByText(/Rows on this page span 21 Mar 2006 to 25 Mar 2006/i),
    ).toBeVisible();
    await expect(
      page.getByText(/has not yet been confirmed/i),
    ).toHaveCount(0);
    await expect(page.getByText(/IndiaData does not store/)).toBeVisible();
    await expect(
      page.getByText(/Not stated on the source page/).first(),
    ).toBeVisible();

    expect(externalRequests).toEqual([]);

    const html = await page.content();
    expect(html).not.toContain("DATA_GOV_IN_API_KEY");
    // The catalogue records the authentication model as the label "api-key",
    // but no upstream URL or key parameter may reach the browser.
    expect(html).not.toMatch(/[?&]api-key=/i);
    expect(html).not.toContain("NEXT_PUBLIC_DATA_GOV_IN_API_KEY");
  });

  test("renders a distinct empty state when the source returns no rows", async ({
    page,
  }) => {
    await page.route("**/api/ogd/**", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: {
            ...successBody().data,
            records: [],
            pagination: {
              limit: 10,
              offset: 0,
              returned: 0,
              total: 0,
              hasMore: false,
            },
          },
        }),
      });
    });

    await page.goto("/datasets/mandi-prices");

    await expect(
      page.getByRole("heading", { name: /No records returned/i }),
    ).toBeVisible();
    await expect(
      page.getByText(/This is not zero; it means no rows were returned/i),
    ).toBeVisible();
  });

  test("renders a safe error state and can retry", async ({ page }) => {
    let calls = 0;
    await page.route("**/api/ogd/**", async (route) => {
      calls += 1;
      if (calls === 1) {
        await route.fulfill({
          status: 503,
          contentType: "application/json",
          body: JSON.stringify({
            error: {
              code: "LIVE_DATA_UNAVAILABLE",
              message: "Live data is temporarily unavailable.",
            },
          }),
        });
        return;
      }
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(successBody()),
      });
    });

    await page.goto("/datasets/mandi-prices");

    const alert = page.locator("main").getByRole("alert");
    await expect(alert).toBeVisible();
    await expect(alert).toContainText(/Data is not available/i);
    await expect(alert).toContainText(/No data has been substituted/i);

    await page.getByRole("button", { name: /Try again/i }).click();
    await expect(page.getByText("Test Commodity")).toBeVisible();
    expect(calls).toBe(2);
  });

  test("disables Next at the maximum supported offset", async ({ page }) => {
    function boundaryBody(offset: number, hasMore: boolean) {
      const base = successBody().data;
      return {
        data: {
          ...base,
          records: Array.from({ length: 10 }, (_, index) => ({
            state: "Test State",
            district: "Test District",
            commodity: `Commodity ${index + 1}`,
            arrivalDate: "21/03/2006",
            modalPrice: "150",
          })),
          pagination: {
            limit: 10,
            offset,
            returned: 10,
            total: 83_500_032,
            hasMore,
          },
        },
      };
    }

    const requestedOffsets: number[] = [];
    await page.route("**/api/ogd/**", async (route) => {
      const offset = Number(
        new URL(route.request().url()).searchParams.get("offset") ?? "0",
      );
      requestedOffsets.push(offset);
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(
          offset === 0
            ? boundaryBody(4_990, true)
            : boundaryBody(5_000, false),
        ),
      });
    });

    await page.goto("/datasets/mandi-prices");

    await expect(
      page.getByText(/Showing 4991–5000 of 83500032 records/),
    ).toBeVisible();
    const next = page.getByRole("button", { name: /Next/i });
    await expect(next).toBeEnabled();

    await next.click();

    await expect(
      page.getByText(/Showing 5001–5010 of 83500032 records/),
    ).toBeVisible();
    await expect(page.getByRole("button", { name: /Next/i })).toBeDisabled();
    expect(requestedOffsets).toEqual([0, 5_000]);
  });

  test("shows a clear message when the platform rate limit returns 429", async ({
    page,
  }) => {
    await page.route("**/api/ogd/**", async (route) => {
      await route.fulfill({
        status: 429,
        contentType: "text/plain",
        body: "Too Many Requests",
      });
    });

    await page.goto("/datasets/mandi-prices");

    const alert = page.locator("main").getByRole("alert");
    await expect(alert).toBeVisible();
    await expect(alert).toContainText(/Too many requests were sent/i);
    await expect(alert).toContainText(/No data has been substituted/i);
  });
});
