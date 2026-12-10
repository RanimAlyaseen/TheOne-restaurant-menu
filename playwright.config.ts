import { defineConfig, devices } from '@playwright/test';

/**
 * E2E tests run against the production build (`vite preview`), not the dev server.
 * Set PW_CHROME_CHANNEL=chrome to use an installed Google Chrome instead of the
 * Playwright-managed Chromium (useful when browser downloads are blocked).
 */
const channel = process.env.PW_CHROME_CHANNEL;
/** CI sets PW_ALL_BROWSERS=1 to add Firefox and WebKit (Safari engine) projects. */
const allBrowsers = !!process.env.PW_ALL_BROWSERS;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://localhost:4173',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'mobile-375',
      use: {
        ...devices['Desktop Chrome'],
        ...(channel ? { channel } : {}),
        viewport: { width: 375, height: 812 },
        isMobile: false,
        hasTouch: true,
      },
    },
    {
      name: 'desktop-1440',
      use: {
        ...devices['Desktop Chrome'],
        ...(channel ? { channel } : {}),
        viewport: { width: 1440, height: 900 },
      },
    },
    ...(allBrowsers
      ? [
          {
            name: 'firefox-desktop',
            use: { ...devices['Desktop Firefox'], viewport: { width: 1280, height: 800 } },
          },
          { name: 'webkit-iphone', use: { ...devices['iPhone 13'] } },
        ]
      : []),
  ],
  webServer: {
    command: 'npm run build && npm run preview',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
