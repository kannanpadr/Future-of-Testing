import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './lessons',
  fullyParallel: true,
  // Fail the CI run if someone commits test.only by mistake.
  forbidOnly: !!process.env.CI,
  // Retry only on CI. Locally, a flaky test should be visible straight away.
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  // Starts the practice app before the tests and stops it afterwards.
  webServer: {
    command: 'npm run app',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
