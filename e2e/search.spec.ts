import { test, expect } from "@playwright/test";

test.describe("Search (demo)", () => {
  test("homepage search input is usable and navigates on submit", async ({
    page,
  }) => {
    await page.goto("/");

    // The search input lives inside a <form role="search">; target it directly.
    const search = page.locator('input[type="search"]');
    await expect(search.first()).toBeVisible();

    await search.first().fill("literacy");
    await page.keyboard.press("Enter");

    await expect(page).toHaveURL(/explore/);
    await expect(page.getByText(/Literacy rates by state/i)).toBeVisible();
  });

  test("search results appear for a matching query", async ({ page }) => {
    await page.goto("/explore?q=health");
    await expect(page.getByText(/Primary health centres by district/i)).toBeVisible();
  });

  test("search no-results state works", async ({ page }) => {
    await page.goto("/explore?q=zzznotarealquery");
    await expect(
      page.getByRole("heading", { level: 3, name: /No matching records/i }),
    ).toBeVisible();
    await expect(page.getByText(/Demonstration data/).first()).toBeVisible();
  });

  test("invalid category falls back gracefully", async ({ page }) => {
    await page.goto("/explore?category=not-a-real-category");
    await expect(page.getByText(/The category/i)).toBeVisible();
  });

  test("clear button removes the query", async ({ page }) => {
    await page.goto("/explore?q=health");
    await page.getByRole("button", { name: /Clear search/ }).click();
    await expect(page.locator('input[type="search"]')).toHaveValue("");
  });
});
