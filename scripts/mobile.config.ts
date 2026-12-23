import { defineConfig } from "@playwright/test";

// Run after "bun run build" and "bunx playwright install chromium webkit".
const baseURL = "http://127.0.0.1:3163";

export default defineConfig({
  testMatch: "mobile.spec.ts",
  outputDir: "../test-results/mobile",
  timeout: 120_000,
  expect: { timeout: 6000 },
  workers: 2,
  use: {
    baseURL, actionTimeout: 6000, isMobile: true, hasTouch: true, locale: "sv-SE",
    serviceWorkers: "block", screenshot: "only-on-failure",
  },
  webServer: {
    command: "bun run start --hostname 127.0.0.1 --port 3163",
    cwd: "..",
    url: baseURL,
  },
  projects: [
    { name: "chromium", use: { browserName: "chromium", viewport: { width: 360, height: 740 } } },
    { name: "webkit", use: { browserName: "webkit", viewport: { width: 390, height: 844 } } },
  ],
});
