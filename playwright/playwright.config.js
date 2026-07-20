import { defineConfig, devices } from "@playwright/test";

const localBaseUrl = "http://localhost:3000/";
const baseURL = process.env.PLAYWRIGHT_BASE_URL || localBaseUrl;
const reporter = process.env.GENERATOR_STATUS_REPORT
  ? [
      ["line"],
      ["html", { outputFolder: "playwright-report", open: "never" }],
      ["./generator-status/reporter.js"],
    ]
  : [["list"]];

export default defineConfig({
  testDir: "./tests",
  outputDir: "./test-results",
  reporter,
  workers: 1,
  timeout: 60_000,
  expect: {
    timeout: 35_000,
  },
  use: {
    baseURL,
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
