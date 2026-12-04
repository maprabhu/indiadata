import { test, expect } from "@playwright/test";

test.describe("Demonstration chart", () => {
  test("renders a canvas inside the chart frame", async ({ page }) => {
    await page.goto("/");

    const frame = page
      .locator("figure")
      .filter({ has: page.getByText("Illustrative index") });
    const canvas = frame.locator("canvas");
    await expect(canvas).toBeVisible();

    const size = await canvas.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    });
    expect(size.width).toBeGreaterThan(0);
    expect(size.height).toBeGreaterThan(0);
  });

  test("data table fallback exposes the synthetic values", async ({ page }) => {
    await page.goto("/");

    const frame = page
      .locator("figure")
      .filter({ has: page.getByText("Illustrative index") });
    await frame.getByText("View data table").click();

    const table = frame.locator("table");
    await expect(table).toBeVisible();
    await expect(table.locator("caption")).toHaveText(
      /Synthetic, not a real statistic/i,
    );
    await expect(
      table.getByRole("columnheader", { name: "Demo period" }),
    ).toBeVisible();
    await expect(
      table.getByRole("columnheader", { name: /Series A \(demo\)/ }),
    ).toBeVisible();
    await expect(table.getByRole("cell", { name: "P1", exact: true })).toBeVisible();
  });
});
