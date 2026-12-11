import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { E2E_ADMIN } from './admin-user';

// Story 5.3: Andreas sends an e-mail that failed again. The Playwright server fails the
// first send of every e-mail that contains «FEIL-EN-GANG» (EMAIL_FAIL_ONCE in
// playwright.config.ts), so a booking or message with that in the name starts as «Feilet».
const MARKER = 'FEIL-EN-GANG';
const MAIL_DIR = path.join(process.cwd(), 'mail-out', 'e2e');

const todayInOslo = () =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Oslo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

const unique = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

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

/** The e-mails whose `To:` line is this address (not `Reply-To:`, which Andreas' e-mail has). */
async function mailsTo(address: string): Promise<string[]> {
  const line = new RegExp(`^To: ${address.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`, 'm');
  return (await mailsMentioning(address)).filter((mail) => line.test(mail));
}

/** Sends a booking whose e-mail to Andreas fails the first time. Returns the name and e-mail. */
async function sendBookingThatFails(page: Page) {
  const name = `Kari ${MARKER} ${unique()}`;
  const email = `kari.${unique()}@example.test`;
  await page.goto('/bestill?service=video');
  const main = page.locator('main');
  await main.getByLabel('Adresse for oppdraget').fill('Testveien 1, 0150 Oslo');
  await main.getByLabel('Ønsket dato').fill(todayInOslo());
  await main.getByLabel('Navn').fill(name);
  await main.getByLabel('E-post').fill(email);
  await main.getByLabel('Telefon').fill('400 00 001');
  await page.getByRole('button', { name: 'Send bestilling' }).click();
  // The customer sees the send error (Story 1.5), and the row is stored.
  await expect(page.locator('main form [role="alert"]')).not.toHaveText('');
  return { name, email };
}

async function signIn(page: Page) {
  await page.goto('/admin/logg-inn');
  await page.getByLabel('E-post').fill(E2E_ADMIN.email);
  await page.getByLabel('Passord').fill(E2E_ADMIN.password);
  await page.getByRole('button', { name: 'Logg inn' }).click();
  await expect(page).toHaveURL(/\/admin$/);
}

const rowWith = (page: Page, text: string) => page.locator('[data-row]').filter({ hasText: text });
const resendButton = (page: Page, text: string) =>
  rowWith(page, text).getByRole('button', { name: 'Send e-post på nytt' });
// Next's route announcer is a status region too, so the page's own is found by its place.
const status = (page: Page) => page.locator('main [role="status"]');

test('en bestilling som feilet sendes på nytt: «Sendt», melding og én bekreftelse til kunden', async ({
  page,
}) => {
  const { name, email } = await sendBookingThatFails(page);
  // Nothing went to Andreas or the customer yet.
  expect(await mailsMentioning(name)).toHaveLength(0);
  expect(await mailsTo(email)).toHaveLength(0);

  await signIn(page);
  const row = rowWith(page, name);
  await expect(row.locator('summary')).toContainText('Feilet');
  await expect(row.locator('summary')).toContainText('Ikke sendt');
  await expect(status(page)).toHaveText('');

  await resendButton(page, name).click();

  await expect(status(page)).toHaveText('E-posten er sendt.');
  await expect(row.locator('summary')).toContainText('Sendt');
  await expect(row.locator('summary')).not.toContainText('Ikke sendt');
  // The button is gone, and the region keeps its text.
  await expect(resendButton(page, name)).toHaveCount(0);
  await expect(status(page)).toHaveText('E-posten er sendt.');

  // One e-mail to Andreas, and the customer's confirmation now, once.
  await expect.poll(async () => (await mailsMentioning(name)).length).toBe(1);
  await expect.poll(async () => (await mailsTo(email)).length).toBe(1);
});

test('en melding som feilet sendes på nytt', async ({ page }) => {
  const name = `Ola ${MARKER} ${unique()}`;
  await page.goto('/kontakt');
  const form = page.locator('#kontaktskjema');
  await form.getByLabel('Navn').fill(name);
  await form.getByLabel('E-post').fill(`ola.${unique()}@example.test`);
  await form.getByLabel('Melding').fill('Tar du oppdrag i Asker?');
  await form.getByRole('button', { name: 'Send melding' }).click();
  await expect(form.getByRole('alert')).not.toHaveText('');

  await signIn(page);
  await expect(rowWith(page, name).locator('summary')).toContainText('Feilet');
  await resendButton(page, name).click();
  await expect(status(page)).toHaveText('E-posten er sendt.');
  await expect(rowWith(page, name).locator('summary')).toContainText('Sendt');
});

test('«Sender …» med aria-disabled, og et nytt trykk gir ingen ny sending', async ({ page }) => {
  const { name, email } = await sendBookingThatFails(page);
  await signIn(page);

  // Slow the Server Function down so the waiting state can be seen.
  const posts: string[] = [];
  await page.route('**/admin', async (route) => {
    if (route.request().method() === 'POST') {
      posts.push(route.request().url());
      await new Promise((resolve) => setTimeout(resolve, 600));
    }
    await route.fallback();
  });

  const button = resendButton(page, name);
  await button.click();
  const waiting = rowWith(page, name).getByRole('button', { name: 'Sender …' });
  await expect(waiting).toHaveAttribute('aria-disabled', 'true');
  await waiting.click({ force: true });

  await expect(status(page)).toHaveText('E-posten er sendt.');
  expect(posts).toHaveLength(1);
  await expect.poll(async () => (await mailsTo(email)).length).toBe(1);
});

test('bare rader med «Feilet» eller «Venter» har knappen', async ({ page }) => {
  // axe scans every row, and a full run has left many rows in the e2e database.
  test.setTimeout(90_000);
  // A booking that went through the first time is «Sendt» and has no button.
  const okName = `Kari Fungerer ${unique()}`;
  await page.goto('/bestill?service=video');
  const main = page.locator('main');
  await main.getByLabel('Adresse for oppdraget').fill('Testveien 1, 0150 Oslo');
  await main.getByLabel('Ønsket dato').fill(todayInOslo());
  await main.getByLabel('Navn').fill(okName);
  await main.getByLabel('E-post').fill(`kari.${unique()}@example.test`);
  await main.getByLabel('Telefon').fill('400 00 001');
  await page.getByRole('button', { name: 'Send bestilling' }).click();
  await expect(page.locator('[data-confirmation]')).toContainText('Bestilling sendt kl.');
  const { name } = await sendBookingThatFails(page);

  await signIn(page);
  await expect(rowWith(page, okName).locator('summary')).toContainText('Sendt');
  await expect(resendButton(page, okName)).toHaveCount(0);
  await expect(resendButton(page, name)).toHaveCount(1);

  const serious = (await new AxeBuilder({ page }).analyze()).violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );
  expect(serious.map(({ id }) => id)).toEqual([]);
});
