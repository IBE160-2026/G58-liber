import { expect, test, type Page } from '@playwright/test';
import { E2E_ADMIN } from './admin-user';

// Story 5.7: Andreas sets the case status of a booking and writes an internal note.
const unique = () => `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

const todayInOslo = () =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Oslo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

async function sendBooking(page: Page, name: string) {
  await page.goto('/bestill?service=video');
  const main = page.locator('main');
  await main.getByLabel('Adresse for oppdraget').fill('Testveien 1, 0150 Oslo');
  await main.getByLabel('Ønsket dato').fill(todayInOslo());
  await main.getByLabel('Navn').fill(name);
  await main.getByLabel('E-post').fill(`sak.${unique()}@example.test`);
  await main.getByLabel('Telefon').fill('400 00 001');
  await page.getByRole('button', { name: 'Send bestilling' }).click();
  await expect(page.locator('[data-confirmation]')).toContainText('Bestilling sendt kl.');
}

async function sendMessage(page: Page, name: string) {
  await page.goto('/kontakt');
  const form = page.locator('#kontaktskjema');
  await form.getByLabel('Navn').fill(name);
  await form.getByLabel('E-post').fill(`melding.${unique()}@example.test`);
  await form.getByLabel('Melding').fill('Er du ledig i februar?');
  await form.getByRole('button', { name: 'Send melding' }).click();
  await expect(form.getByRole('status')).toContainText('Melding sendt kl.');
}

async function signIn(page: Page) {
  await page.goto('/admin/logg-inn');
  await page.getByLabel('E-post').fill(E2E_ADMIN.email);
  await page.getByLabel('Passord').fill(E2E_ADMIN.password);
  await page.getByRole('button', { name: 'Logg inn' }).click();
  await expect(page).toHaveURL(/\/admin$/);
}

const rowIn = (page: Page, heading: string, text: string) =>
  page
    .locator('section')
    .filter({ has: page.getByRole('heading', { name: heading }) })
    .locator('[data-row]')
    .filter({ hasText: text });

test('Andreas setter saksstatus og skriver et notat, og begge står der etter ny innlasting', async ({
  page,
}) => {
  const name = `Sak ${unique()}`;
  await sendBooking(page, name);
  await signIn(page);

  const row = rowIn(page, 'Bestillinger', name);
  // A new booking has no case badge: «Ny» is the start, not something to point out.
  await expect(row.locator('summary')).not.toContainText('Avtalt');
  await row.locator('summary').click();
  await expect(row.getByLabel('Saksstatus')).toHaveValue('new');

  await row.getByLabel('Saksstatus').selectOption('contacted');
  await row.getByLabel(/Internt notat/).fill('Ringte, ber om tilbud på to boliger.');
  await row.getByRole('button', { name: 'Lagre' }).click();
  await expect(page.locator('main [role="status"]')).toHaveText('Lagret.');
  await expect(row.locator('summary')).toContainText('Kontaktet');

  await page.reload();
  const again = rowIn(page, 'Bestillinger', name);
  await expect(again.locator('summary')).toContainText('Kontaktet');
  await again.locator('summary').click();
  await expect(again.getByLabel('Saksstatus')).toHaveValue('contacted');
  await expect(again.getByLabel(/Internt notat/)).toHaveValue(
    'Ringte, ber om tilbud på to boliger.',
  );
});

test('en melding har bare notat, ingen saksstatus, og kunden ser ikke notatet', async ({
  page,
}) => {
  const name = `Notat ${unique()}`;
  await sendMessage(page, name);
  await signIn(page);

  const row = rowIn(page, 'Meldinger', name);
  await row.locator('summary').click();
  await expect(row.getByLabel('Saksstatus')).toHaveCount(0);
  await row.getByLabel(/Internt notat/).fill('Svarer i morgen');
  await row.getByRole('button', { name: 'Lagre' }).click();
  await expect(page.locator('main [role="status"]')).toHaveText('Lagret.');

  await page.reload();
  const again = rowIn(page, 'Meldinger', name);
  await again.locator('summary').click();
  await expect(again.getByLabel(/Internt notat/)).toHaveValue('Svarer i morgen');
});
