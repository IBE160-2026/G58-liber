import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { E2E_ADMIN } from './admin-user';

// Story 5.1: sign in and out. The test admin is made by `npm run create-admin` in the
// Playwright server command (its own data folder).
// The texts are written out here: messages.ts has `server-only` and cannot be imported.
const login = {
  title: 'Logg inn',
  email: 'E-post',
  password: 'Passord',
  submit: 'Logg inn',
  error: 'E-post eller passord stemmer ikke.',
};
const SIGN_OUT = 'Logg ut';
const LOGIN_URL = /\/admin\/logg-inn$/;

const emailField = (page: Page) => page.getByLabel(login.email);
const passwordField = (page: Page) => page.getByLabel(login.password);
const submitButton = (page: Page) => page.getByRole('button', { name: login.submit });

async function fillAndSubmit(page: Page, email: string, password: string) {
  await emailField(page).fill(email);
  await passwordField(page).fill(password);
  await submitButton(page).click();
}

test('/admin uten innlogging sender besøkende til innloggingen', async ({ page }) => {
  await page.goto('/admin');
  await expect(page).toHaveURL(LOGIN_URL);
});

test('innloggingssiden har egen enkel layout, noindex og et vanlig skjema', async ({ page }) => {
  await page.goto('/admin/logg-inn');
  await expect(page.getByRole('heading', { level: 1, name: login.title })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);

  // No menu, footer, order button or registration link.
  await expect(page.getByRole('navigation')).toHaveCount(0);
  await expect(page.getByRole('contentinfo')).toHaveCount(0);
  await expect(page.getByRole('link')).toHaveCount(0);
  await expect(page.getByRole('button')).toHaveCount(1);

  await expect(emailField(page)).toHaveAttribute('autocomplete', 'username');
  await expect(passwordField(page)).toHaveAttribute('autocomplete', 'current-password');
  await expect(passwordField(page)).toHaveAttribute('type', 'password');

  const serious = (await new AxeBuilder({ page }).analyze()).violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );
  expect(serious.map(({ id }) => id)).toEqual([]);
});

test('feil passord og ukjent e-post gir samme melding, med fokus, og ingen økt', async ({
  page,
  context,
}) => {
  await page.goto('/admin/logg-inn');

  await fillAndSubmit(page, E2E_ADMIN.email, 'feil-passord');
  // Not getByRole('alert') alone: Next's route announcer is an alert too.
  const error = page.locator('main [role="alert"]');
  await expect(error).toHaveText(login.error);
  await expect(error).toBeFocused();
  await expect(page).toHaveURL(LOGIN_URL);
  // The e-mail stays, the password does not.
  await expect(emailField(page)).toHaveValue(E2E_ADMIN.email);
  await expect(passwordField(page)).toHaveValue('');

  await fillAndSubmit(page, 'ukjent@example.test', 'feil-passord');
  await expect(error).toHaveText(login.error);
  await expect(error).toBeFocused();

  expect(await context.cookies()).toEqual([]);
  await page.goto('/admin');
  await expect(page).toHaveURL(LOGIN_URL);
});

test('riktig innlogging setter økten og åpner /admin, «Logg ut» avslutter den', async ({
  page,
  context,
}) => {
  await page.goto('/admin/logg-inn');
  await fillAndSubmit(page, E2E_ADMIN.email, E2E_ADMIN.password);
  await expect(page).toHaveURL(/\/admin$/);
  await expect(page.getByTestId('booking-count')).toHaveText(/^\d+$/);
  expect((await context.cookies()).some((cookie) => cookie.name.includes('session_token'))).toBe(
    true,
  );

  await page.getByRole('button', { name: SIGN_OUT }).click();
  await expect(page).toHaveURL(LOGIN_URL);
  await expect(page.getByRole('button', { name: SIGN_OUT })).toHaveCount(0);
  expect((await context.cookies()).some((cookie) => cookie.name.includes('session_token'))).toBe(
    false,
  );

  // The session is gone, so /admin sends us back.
  await page.goto('/admin');
  await expect(page).toHaveURL(LOGIN_URL);
});

test('en ugyldig øktcookie slipper ikke inn, selv om proxyen slipper den forbi', async ({
  page,
  context,
}) => {
  await context.addCookies([
    { name: 'better-auth.session_token', value: 'ugyldig', url: 'http://localhost:3100' },
  ]);
  await page.goto('/admin');
  await expect(page).toHaveURL(LOGIN_URL);
});

test('innloggingen kan gjøres bare med tastatur', async ({ page }) => {
  await page.goto('/admin/logg-inn');
  await page.keyboard.press('Tab');
  await expect(emailField(page)).toBeFocused();
  await page.keyboard.type(E2E_ADMIN.email);
  await page.keyboard.press('Tab');
  await expect(passwordField(page)).toBeFocused();
  await page.keyboard.type(E2E_ADMIN.password);
  await page.keyboard.press('Tab');
  await expect(submitButton(page)).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/admin$/);

  // And out again.
  // After the redirect the removed button leaves focus on the page itself, so the first
  // Tab may go to the browser's own controls; within a few Tab presses the button is reached.
  const signOut = page.getByRole('button', { name: SIGN_OUT });
  await expect(signOut).toBeVisible();
  for (let presses = 0; presses < 3; presses++) {
    await page.keyboard.press('Tab');
    if (await signOut.evaluate((element) => element === document.activeElement)) break;
  }
  await expect(signOut).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(LOGIN_URL);
});

test('de offentlige sidene setter ingen cookie og lenker ikke til /admin', async ({
  page,
  context,
}) => {
  for (const path of ['/', '/tjenester', '/galleri', '/om-oss', '/kontakt', '/personvern']) {
    await page.goto(path);
    const adminLinks = await page.locator('a[href^="/admin"]').count();
    expect(adminLinks, path).toBe(0);
  }
  expect(await context.cookies()).toEqual([]);
});
