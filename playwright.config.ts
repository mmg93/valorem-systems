import { defineConfig, devices } from '@playwright/test';

/**
 * End-to-end tests run against the production build served by `astro preview`.
 * Only Chromium is installed in this environment; Firefox and WebKit are not tested here.
 */
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 1 : 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4322',
    trace: 'off',
  },
  webServer: {
    // --ignore-lock: start even if a developer already runs `astro preview` (Astro 7 allows one per lock).
    command: 'npx astro preview --port 4322 --ignore-lock',
    url: 'http://localhost:4322/en/',
    reuseExistingServer: !process.env['CI'],
    timeout: 60_000,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
