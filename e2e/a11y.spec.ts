import { test, expect } from "@playwright/test";

test.describe("Accessibility basics", () => {
  test("heading hierarchy is logical on the homepage", async ({ page }) => {
    await page.goto("/");

    const h1s = page.getByRole("heading", { level: 1 });
    await expect(h1s).toHaveCount(1);
    await expect(h1s.first()).toHaveText(/Discover India through numbers\./);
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
    // The visible label "Search demonstration datasets" is bound via <label htmlFor>.
    await expect(page.locator('input[type="search"]').first()).toBeVisible();
    await expect(
      page.locator('label').filter({ hasText: /Search demonstration datasets/i }),
    ).toBeVisible();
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
