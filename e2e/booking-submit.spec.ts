import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

// Story 1.4: send the booking and get a confirmation. The server writes e-mails as
// .eml files to mail-out/e2e (MAIL_OUT_DIR in playwright.config.ts).
const MAIL_DIR = path.join(process.cwd(), 'mail-out', 'e2e');
const MOBILE = { width: 390, height: 844 };

/** Today in Europe/Oslo, YYYY-MM-DD, computed the same way as the server. */
const todayInOslo = () =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Oslo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

/** A customer e-mail address no other test uses, to find this test's .eml files. */
const uniqueEmail = () =>
  `kari.${Date.now()}.${Math.random().toString(36).slice(2, 8)}@example.test`;

async function fillBooking(page: Page, email: string) {
  await page.locator('main').getByLabel('Adresse for oppdraget').fill('Testveien 1, 0150 Oslo');
  await page.locator('main').getByLabel('Ønsket dato').fill(todayInOslo());
  await page.locator('main').getByLabel('Navn').fill('Kari Testesen');
  await page.locator('main').getByLabel('E-post').fill(email);
  await page.locator('main').getByLabel('Telefon').fill('400 00 001');
}

/** The .eml files that mention `text`. */
async function mailsMentioning(text: string): Promise<string[]> {
  let files: string[];
  try {
    files = (await readdir(MAIL_DIR)).filter((file) => file.endsWith('.eml'));
  } catch {
    return [];
  }
  const mails = await Promise.all(files.map((file) => readFile(path.join(MAIL_DIR, file), 'utf8')));
  return mails.filter((mail) => mail.includes(text));
}

const header = (mail: string, name: string) =>
  mail.match(new RegExp(`^${name}: (.*)$`, 'm'))?.[1]?.trim();

/** Delays the Server Function's POST, so the sending state can be seen. Counts the POSTs. */
async function slowPosts(page: Page, delayMs: number) {
  const posts: string[] = [];
  await page.route('**/bestill*', async (route) => {
    if (route.request().method() === 'POST') {
      posts.push(route.request().url());
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
    await route.fallback();
  });
  return posts;
}

const FIELD_LABELS = ['Adresse for oppdraget', 'Ønsket dato', 'Navn', 'E-post', 'Telefon'];

/** Locked: the five text fields are read-only and every service radio is disabled. */
async function expectLocked(page: Page) {
  for (const label of FIELD_LABELS) {
    await expect(page.locator('main').getByLabel(label, { exact: true })).toHaveAttribute(
      'readonly',
      '',
    );
  }
  const radios = page.locator('input[name="service"]');
  await expect(radios).toHaveCount(4);
  for (const radio of await radios.all()) await expect(radio).toBeDisabled();
}

test.describe('sende bestillingen', () => {
  test.use({ viewport: MOBILE });

  test('Video sendes, bekreftelsen vises og får fokus, og to e-poster skrives', async ({
    page,
    browserName,
  }) => {
    const email = uniqueEmail();
    const posts = await slowPosts(page, 800);
    await page.goto('/bestill?service=video');
    await expect(page.locator('main form [role="status"]')).toHaveText('');
    await expect(page.locator('main form [role="alert"]')).toHaveText('');
    await fillBooking(page, email);

    const send = page.getByRole('button', { name: 'Send bestilling' });
    await send.click();

    // Sending: «Sender …», aria-disabled, fields read-only; more clicks and Enter are ignored.
    const pending = page.getByRole('button', { name: 'Sender …' });
    await expect(pending).toHaveAttribute('aria-disabled', 'true');
    await expectLocked(page);
    await pending.click({ force: true });
    await page.locator('main').getByLabel('Telefon').press('Enter');

    const confirmation = page.locator('[data-confirmation]');
    await expect(confirmation).toContainText(/Bestilling sendt kl\. \d{2}:\d{2}/);
    await expect(confirmation).toContainText(
      'Du får en bekreftelse på e-post. Andreas bekrefter tidspunktet.',
    );
    await expect(confirmation).toBeFocused();
    await expect(confirmation).toHaveAttribute('tabindex', '-1');
    await expect(page.locator('main form [role="status"]')).toContainText('Bestilling sendt kl.');
    await expect(page.getByRole('button', { name: 'Send bestilling' })).toHaveCount(0);
    await expectLocked(page);
    await expect(page.locator('main').getByLabel('Navn')).toHaveValue('Kari Testesen');
    expect(posts).toHaveLength(1);

    // One e-mail to Andreas with the service and all five fields, one to the customer.
    await expect.poll(async () => (await mailsMentioning(email)).length).toBe(2);
    const mails = await mailsMentioning(email);
    const toCustomer = mails.filter((mail) => header(mail, 'To') === email);
    const toOwner = mails.filter((mail) => header(mail, 'To') !== email);
    expect(toCustomer).toHaveLength(1);
    expect(toOwner).toHaveLength(1);
    const [owner] = toOwner;
    for (const text of [
      'Video',
      '3 000 kr',
      'Testveien 1, 0150 Oslo',
      todayInOslo().split('-').reverse().join('.'),
      'Kari Testesen',
      email,
      '400 00 001',
    ]) {
      expect(owner).toContain(text);
    }
    expect(toCustomer[0]).toContain('Andreas går gjennom bestillingen');

    // Playwright's Firefox crashes when axe runs on the confirmation (the page itself works).
    // Chromium (`test:e2e`) and WebKit still check it.
    if (browserName === 'firefox') return;
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter(
      (violation) => violation.impact === 'serious' || violation.impact === 'critical',
    );
    expect(
      serious.map(({ id, nodes }) => `${id}: ${nodes.map((n) => n.target).join(', ')}`),
    ).toEqual([]);
  });

  test('«Ny bestilling» låser opp, tømmer skjemaet og setter tjenesten tilbake', async ({
    page,
  }) => {
    await page.goto('/bestill?service=video');
    await page.locator('input[name="service"][value="annet-dronefoto"]').locator('..').click();
    await expect(page.locator('[data-summary-line]')).toContainText('Annet dronefoto');
    await fillBooking(page, uniqueEmail());
    await page.getByRole('button', { name: 'Send bestilling' }).click();
    await expect(page.locator('[data-confirmation]')).toBeFocused();

    await page.getByRole('link', { name: 'Ny bestilling' }).click();

    await expect(page.getByRole('button', { name: 'Send bestilling' })).toBeVisible();
    // Reset in place with JavaScript, not a page load.
    await expect(page).toHaveURL(/\/bestill\?service=video$/);
    for (const label of FIELD_LABELS) {
      await expect(page.locator('main').getByLabel(label, { exact: true })).toHaveValue('');
      await expect(page.locator('main').getByLabel(label, { exact: true })).not.toHaveAttribute(
        'readonly',
      );
    }
    await expect(page.locator('input[name="service"][value="video"]')).toBeChecked();
    await expect(page.locator('input[name="service"][value="video"]')).toBeFocused();
    await expect(page.locator('input[name="service"][value="video"]')).toBeEnabled();
    await expect(page.locator('[data-summary-line]')).toContainText('Video');
    await expect(page.locator('[data-summary-line]')).not.toContainText('Annet dronefoto');
    await expect(page.locator('main form [role="status"]')).toHaveText('');
  });
});
