import { test, expect } from "@playwright/test";

test.describe("Mobile navigation", () => {
  test("opens the drawer and closes on navigation", async ({ page }) => {
    await page.goto("/");
    await page.setViewportSize({ width: 375, height: 812 });

    const trigger = page.getByRole("button", { name: /Open menu/ });
    await expect(trigger).toBeVisible();
    await trigger.click();

    const drawer = page.getByRole("navigation", { name: "Mobile" });
    await expect(drawer).toBeVisible();

    const explore = drawer.getByRole("link", { name: "Explore", exact: true });
    await expect(explore).toBeVisible();
    await explore.click();

    await expect(page).toHaveURL("/explore");
    await expect(drawer).toBeHidden();
  });
});

test.describe("Responsive layouts", () => {
  const sizes = [
    { label: "mobile", width: 375, height: 812 },
    { label: "tablet", width: 768, height: 1024 },
    { label: "desktop", width: 1440, height: 900 },
  ];

  for (const size of sizes) {
    test(`no horizontal overflow at ${size.label} (${size.width}x${size.height})`, async ({ page }) => {
      await page.goto("/");
      await page.setViewportSize({ width: size.width, height: size.height });

      const overflowing = await page.evaluate(() => {
        const root = document.documentElement;
        return root.scrollWidth > root.clientWidth;
      });
      expect(overflowing).toBe(false);
    });
    test(`${size.label}: primary navigation is present and usable`, async ({ page }) => {
      await page.goto("/");
      await page.setViewportSize({ width: size.width, height: size.height });

      const heading = page.getByRole("heading", {
        name: /Discover India through numbers/i,
      });
      await expect(heading).toBeVisible();

      const search = page.locator('input[type="search"]').first();
      await expect(search).toBeVisible();

      // Footer links reachable.
      const contact = page.getByRole("link", { name: /Contact/i, exact: true });
      await expect(contact).toBeVisible();
    });
  }
});

test.describe("Responsive route sweep", () => {
  const routes = [
    "/",
    "/explore",
    "/states",
    "/categories",
    "/insights",
    "/about",
    "/sources",
    "/how-it-works",
    "/disclaimer",
    "/privacy",
    "/contact",
  ];

  for (const width of [375, 768]) {
    test(`no horizontal overflow across all routes at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 812 });

      for (const route of routes) {
        await page.goto(route);
        const overflowing = await page.evaluate(() => {
          const root = document.documentElement;
          return root.scrollWidth > root.clientWidth;
        });
        expect(overflowing, `horizontal overflow on ${route} at ${width}px`).toBe(
          false,
        );
      }
    });
  }
});
