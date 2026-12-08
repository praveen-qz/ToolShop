import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/scripts',
  fullyParallel: true,
  // The demo is a shared public server: keep the load low and allow for slow pages.
  workers: 2,
  timeout: 120_000,
  expect: { timeout: 30_000 },
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL ?? 'https://practicesoftwaretesting.com',
    // The Toolshop marks its elements with data-test="...", so getByTestId() reads that attribute.
    testIdAttribute: 'data-test',
    navigationTimeout: 60_000,
    actionTimeout: 30_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
