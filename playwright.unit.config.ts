import { defineConfig } from "@playwright/test";

/**
 * Unit/contract tests run in Node and do not start the Next.js server. The API
 * handler is exercised with mocked upstream responses, so no real OGD key is
 * needed in CI.
 */
export default defineConfig({
  testDir: "./tests/unit",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
});
