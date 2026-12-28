import { defineConfig } from "@playwright/test";

const pagesUrl = process.env.PAGES_URL;
const path = pagesUrl ? new URL(pagesUrl).pathname.replace(/\/$/, "") : "";
const baseURL = `http://127.0.0.1:3100${path}/`;
const serve = pagesUrl
  ? "node tests/serve-pages.mjs"
  : "npm run start -- --hostname 127.0.0.1 --port 3100";

export default defineConfig({
  testDir: "./tests",
  workers: 2,
  reporter: "list",
  use: { baseURL, browserName: "chromium", reducedMotion: "reduce", trace: "retain-on-failure" },
  webServer: {
    command: pagesUrl && process.env.PLAYWRIGHT_PREBUILT === "1" ? serve : `npm run build && ${serve}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI && !pagesUrl,
    stdout: "pipe",
    timeout: 120_000,
  },
});
