import { test, expect } from "@playwright/test";

test.describe("Route shells", () => {
  const routes = [
    { path: "/", heading: /Discover India through numbers/i },
    { path: "/explore", heading: /Explore datasets/i },
    { path: "/states", heading: /States and union territories/i },
    { path: "/categories", heading: /Categories/i },
    { path: "/insights", heading: /Insights and exploration/i },
    { path: "/about", heading: /About IndiaData/i },
    { path: "/sources", heading: /Sources and attribution/i },
    { path: "/how-it-works", heading: /How it works/i },
    { path: "/disclaimer", heading: /Disclaimer/i },
    { path: "/privacy", heading: /Privacy/i },
    { path: "/contact", heading: /Contact/i },
  ];

  for (const route of routes) {
    test(`loads ${route.path} without errors`, async ({ page }) => {
      const messages: string[] = [];
      const pageErrors: string[] = [];
      page.on("console", (message) => {
        if (message.type() === "error") messages.push(message.text());
      });
      page.on("pageerror", (error) => pageErrors.push(error.message));

      const response = await page.goto(route.path);
      expect(response?.status(), `${route.path} should return 200`).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(
        page.getByRole("heading", { level: 1 }),
      ).toHaveText(route.heading);

      // No critical console errors (ignore browser-extension/favicon noise).
      const critical = messages.filter(
        (m) => !m.includes("favicon") && !m.includes("extension"),
      );
      expect(critical).toEqual([]);
      expect(pageErrors).toEqual([]);
    });
  }

  test("404 page renders an empty state", async ({ page }) => {
    const response = await page.goto("/definitely-not-a-real-route");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: /Page not found/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Back to the homepage/i })).toBeVisible();
  });

  test("skip to main content works", async ({ page }) => {
    await page.goto("/");
    // Tab once to reach the skip link (first focusable element), then activate it.
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: /Skip to main content/i });
    await expect(skip).toBeFocused();
    await skip.press("Enter");
    await expect(page.locator("#main-content")).toBeFocused();
  });
});
