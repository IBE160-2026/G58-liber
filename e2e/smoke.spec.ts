import { expect, test } from '@playwright/test';
import { E2E_ADMIN } from './admin-user';

test('forsiden åpner', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { level: 1, name: /Gi neste boligannonse et løft/ }),
  ).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'nb');
});

test('adminsiden sender den som ikke er innlogget til innloggingen', async ({ page }) => {
  await page.goto('/admin');
  await expect(page).toHaveURL(/\/admin\/logg-inn$/);
});

test('admin logger inn og ser listen over bestillinger', async ({ page }) => {
  const response = await page.request.post('/api/auth/sign-in/email', {
    data: { email: E2E_ADMIN.email, password: E2E_ADMIN.password },
  });
  expect(response.ok()).toBe(true);

  await page.goto('/admin');
  await expect(page).toHaveURL(/\/admin$/);
  await expect(page.getByRole('heading', { level: 2, name: 'Bestillinger' })).toBeVisible();
});
