import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { expect, test, type Page } from '@playwright/test';
import { E2E_ADMIN } from './admin-user';

// Story 5.6: Andreas confirms a booking with an agreed date, and the customer gets a fixed
// e-mail. The e-mails are files in mail-out/e2e (file mode).
const MAIL_DIR = path.join(process.cwd(), 'mail-out', 'e2e');

const unique = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

const osloDate = (daysFromToday: number) =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Oslo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(Date.now() + daysFromToday * 86_400_000));

/** The `.eml` files whose `To:` line is this address. */
async function mailsTo(address: string): Promise<string[]> {
  let files: string[];
  try {
    files = (await readdir(MAIL_DIR)).filter((file) => file.endsWith('.eml'));
  } catch {
    return [];
  }
  const mails = await Promise.all(files.map((file) => readFile(path.join(MAIL_DIR, file), 'utf8')));
  return mails.filter((mail) => mail.split(/\r?\n/).includes(`To: ${address}`));
}

async function sendBooking(page: Page, name: string, email: string, desiredDate: string) {
  await page.goto('/bestill?service=video');
  const main = page.locator('main');
  await main.getByLabel('Adresse for oppdraget').fill('Testveien 1, 0150 Oslo');
  await main.getByLabel('Ønsket dato').fill(desiredDate);
  await main.getByLabel('Navn').fill(name);
  await main.getByLabel('E-post').fill(email);
  await main.getByLabel('Telefon').fill('400 00 001');
  await page.getByRole('button', { name: 'Send bestilling' }).click();
  await expect(page.locator('[data-confirmation]')).toContainText('Bestilling sendt kl.');
}

async function signIn(page: Page) {
  await page.goto('/admin/logg-inn');
  await page.getByLabel('E-post').fill(E2E_ADMIN.email);
  await page.getByLabel('Passord').fill(E2E_ADMIN.password);
  await page.getByRole('button', { name: 'Logg inn' }).click();
  await expect(page).toHaveURL(/\/admin$/);
}

const bookingRow = (page: Page, text: string) =>
  page
    .locator('section')
    .filter({ has: page.getByRole('heading', { name: 'Bestillinger' }) })
    .locator('[data-row]')
    .filter({ hasText: text });

test('Andreas bekrefter bestillingen med en dato, og kunden får én e-post med datoen', async ({
  page,
}) => {
  const name = `Bekreft ${unique()}`;
  const email = `bekreft.${unique()}@example.test`;
  const wanted = osloDate(3);
  const agreed = osloDate(5);
  await sendBooking(page, name, email, wanted);
  // The customer already has the receipt from the booking form: one e-mail.
  await expect.poll(async () => (await mailsTo(email)).length).toBe(1);
  await signIn(page);

  const row = bookingRow(page, name);
  await expect(row.locator('summary')).not.toContainText('Bekreftet');
  await row.getByRole('button', { name: 'Bekreft bestilling' }).click();

  // The date field starts at the date the customer wanted.
  const dateField = row.getByLabel('Avtalt dato');
  await expect(dateField).toHaveValue(wanted);
  await dateField.fill(agreed);
  await row.getByRole('button', { name: 'Send bekreftelse' }).click();

  await expect(page.locator('main [role="status"]')).toHaveText(
    'Bekreftelsen er sendt til kunden.',
  );
  await expect(row.locator('summary')).toContainText('Bekreftet');
  // Confirming also moves the case status to «Avtalt».
  await expect(row.locator('summary')).toContainText('Avtalt');
  await expect(row.getByRole('button', { name: 'Bekreft bestilling' })).toHaveCount(0);

  await row.locator('summary').click();
  const [year, month, day] = agreed.split('-');
  await expect(row.getByText(`${day}.${month}.${year}`, { exact: true }).first()).toBeVisible();

  // The customer got the confirmation as a second e-mail, with the date and no time of day.
  await expect.poll(async () => (await mailsTo(email)).length).toBe(2);
  const confirmation = (await mailsTo(email)).find((mail) =>
    mail.includes('Bestillingen er bekreftet'),
  );
  expect(confirmation).toContain(`Avtalt dato: ${day}.${month}.${year}`);
  expect(confirmation).toContain('Klokkeslett avtaler vi nærmere');

  // It stays confirmed after the page is loaded again, and no more e-mail is sent.
  await page.reload();
  await expect(bookingRow(page, name).locator('summary')).toContainText('Bekreftet');
  expect((await mailsTo(email)).length).toBe(2);
});

test('en dato før i dag avvises, og ingenting sendes', async ({ page }) => {
  const name = `Avvist ${unique()}`;
  const email = `avvist.${unique()}@example.test`;
  await sendBooking(page, name, email, osloDate(3));
  await expect.poll(async () => (await mailsTo(email)).length).toBe(1);
  await signIn(page);

  const row = bookingRow(page, name);
  await row.getByRole('button', { name: 'Bekreft bestilling' }).click();
  await row.getByLabel('Avtalt dato').fill(osloDate(-2));
  await row.getByRole('button', { name: 'Send bekreftelse' }).click();

  await expect(page.locator('main [role="status"]')).toHaveText('Velg en dato fra og med i dag.');
  await expect(row.locator('summary')).not.toContainText('Bekreftet');
  expect((await mailsTo(email)).length).toBe(1);

  // «Avbryt» closes the form again.
  await row.getByRole('button', { name: 'Avbryt' }).click();
  await expect(row.getByRole('button', { name: 'Bekreft bestilling' })).toBeVisible();
});
