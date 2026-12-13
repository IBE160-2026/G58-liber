import { defineConfig, devices } from '@playwright/test';
import { E2E_ADMIN } from './e2e/admin-user';

// Runs against `next build` + `next start` (AD-12). Run `npm run build` first.
// The server gets its own data folder and SPAM_MIN_MS=0, and its own admin user.
const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npm run create-admin && npx next start -p ${PORT}`,
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      DATA_DIR: 'data/e2e',
      MAIL_OUT_DIR: 'mail-out/e2e',
      SPAM_MIN_MS: '0',
      // All tests share one server, and several of them sign in with a wrong password.
      LOGIN_MAX_ATTEMPTS: '1000',
      // Story 5.3: the first send of an e-mail containing this text fails once.
      EMAIL_FAIL_ONCE: 'FEIL-EN-GANG',
      ADMIN_EMAIL: E2E_ADMIN.email,
      ADMIN_PASSWORD: E2E_ADMIN.password,
      BETTER_AUTH_URL: BASE_URL,
    },
  },
});
