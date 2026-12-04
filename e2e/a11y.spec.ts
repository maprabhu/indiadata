import { test, expect } from "@playwright/test";

test.describe("Accessibility basics", () => {
  test("heading hierarchy is logical on the homepage", async ({ page }) => {
    await page.goto("/");

    const h1s = page.getByRole("heading", { level: 1 });
    await expect(h1s).toHaveCount(1);
    await expect(h1s.first()).toHaveText(/Discover India through numbers\./);
  });

  test("heading levels do not skip downward", async ({ page }) => {
    const routes = [
      "/",
      "/explore",
      "/states",
      "/categories",
      "/insights",
      "/about",
      "/does-not-exist",
    ];

    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator("h1").first()).toBeVisible();
      const levels = await page.evaluate(() =>
        Array.from(document.querySelectorAll("h1,h2,h3,h4,h5,h6")).map((h) =>
          Number(h.tagName.slice(1)),
        ),
      );

      expect(levels.length, `${route} should contain headings`).toBeGreaterThan(0);
      expect(levels[0], `${route} should start at h1`).toBe(1);

      for (let i = 1; i < levels.length; i += 1) {
        expect(
          levels[i] - levels[i - 1],
          `${route}: heading jumps from h${levels[i - 1]} to h${levels[i]} at position ${i}`,
        ).toBeLessThanOrEqual(1);
      }
    }
  });

  test("visible focus indicators on interactive elements", async ({ page }) => {
    await page.goto("/");
    await page.setViewportSize({ width: 1440, height: 900 });

    // Tab into the page; skip link should receive focus.
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: /Skip to main content/i });
    await expect(skip).toBeFocused();
  });

  test("search input is labelled", async ({ page }) => {
    await page.goto("/");
    // The label must be associated with the input via htmlFor/id, not just present.
    const input = page.locator('input[type="search"]').first();
    await expect(input).toBeVisible();
    const id = await input.getAttribute("id");
    expect(id, "search input needs an id for label association").toBeTruthy();
    const label = page.locator(`label[for="${id}"]`);
    await expect(label).toHaveText(/Search demonstration datasets/i);
  });

  test("demo label is perceivable as a badge", async ({ page }) => {
    await page.goto("/");
    const badge = page.getByText(/Demonstration data — not a real statistic/i);
    await expect(badge.first()).toBeVisible();
  });

  test("chart has an accessible description", async ({ page }) => {
    await page.goto("/");
    const chart = page.getByRole("img", { name: /Illustrative line chart/i });
    await expect(chart).toBeVisible();
  });

  test("buttons have accessible names", async ({ page }) => {
    await page.goto("/");

    const searchButton = page.getByRole("button", { name: /Search/i });
    await expect(searchButton.first()).toBeVisible();
  });

  test("skip link reaches main content", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: /Skip to main content/i });
    await expect(skip).toBeFocused();
    await skip.press("Enter");
    await expect(page.locator("#main-content")).toBeFocused();
  });
});
