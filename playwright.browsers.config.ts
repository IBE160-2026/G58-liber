import { defineConfig, devices } from '@playwright/test';
import base from './playwright.config';

// `npm run test:browsers` (NFR-2): the smoke test and the booking in the three browser
// engines. Run `npm run build` and `npx playwright install firefox webkit` first.
export default defineConfig({
  ...base,
  testMatch: ['smoke.spec.ts', 'booking-submit.spec.ts'],
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
