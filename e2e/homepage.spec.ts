import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test("loads and shows branding and tagline", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/IndiaData/);

    const siteName = page
      .locator("header")
      .getByRole("link", { name: /IndiaData/, exact: true });
    await expect(siteName).toBeVisible();

    const tagline = page.getByRole("heading", {
      name: /Discover India through numbers\./i,
    });
    await expect(tagline).toBeVisible();

    await expect(page.locator("main")).toBeVisible();
  });

  test("shows the independence note near the top", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByText(/not a government website/),
    ).toBeVisible();
  });

  test("main navigation links work", async ({ page }) => {
    await page.goto("/");

    const navItems = [
      { label: "Explore", path: "/explore" },
      { label: "States", path: "/states" },
      { label: "Categories", path: "/categories" },
      { label: "Insights", path: "/insights" },
      { label: "About", path: "/about" },
    ];

    const viewport = page.viewportSize();
    const isMobile = viewport ? viewport.width < 768 : false;

    // On mobile the links live in the drawer behind the menu trigger.
    if (isMobile) {
      await page.getByRole("button", { name: /Open menu/ }).click();
    }

    for (const item of navItems) {
      const scope = isMobile
        ? page.getByRole("navigation", { name: "Mobile" })
        : page.locator("header");
      const link = scope.getByRole("link", {
        name: item.label,
        exact: true,
      });
      await expect(link).toBeVisible();
      await link.click();
      await expect(page).toHaveURL(item.path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await page.goBack();
      // Re-open the drawer on mobile after each navigation.
      if (isMobile) {
        await page.getByRole("button", { name: /Open menu|Close menu/ }).click();
      }
    }
  });

  test("homepage sections are rendered", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: /Browse by category/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Explore India state by state/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /See how a chart will look/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Explore states/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Featured datasets/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Insights and exploration/i }),
    ).toBeVisible();
  });

  test("demo data labels are visible on demo surfaces", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByText(/Demonstration data — not a real statistic/i).first(),
    ).toBeVisible();
  });

  test("category shortcuts link to explore", async ({ page }) => {
    await page.goto("/");
    const link = page.getByRole("link", { name: /View demo records/i }).first();
    await expect(link).toBeVisible();
    await link.click();
    await expect(page).toHaveURL(/explore/);
  });

  test("footer links work", async ({ page }) => {
    await page.goto("/");

    const footerLinks = [
      { label: "Datasets", path: "/explore" },
      { label: "States", path: "/states" },
      { label: "Categories", path: "/categories" },
      { label: "Insights", path: "/insights" },
      { label: "About IndiaData", path: "/about" },
      { label: "How it works", path: "/how-it-works" },
      { label: "Sources and attribution", path: "/sources" },
      { label: "Contact", path: "/contact" },
      { label: "Disclaimer", path: "/disclaimer" },
      { label: "Privacy", path: "/privacy" },
    ];

    for (const item of footerLinks) {
      const link = page.locator("footer").getByRole("link", {
        name: item.label,
        exact: true,
      });
      await expect(link).toBeVisible();
      await link.click();
      await expect(page).toHaveURL(item.path);
      await page.goBack();
    }
  });
});
