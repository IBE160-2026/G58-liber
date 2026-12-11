import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { E2E_ADMIN } from './admin-user';

// Story 5.2: the admin page lists bookings and messages, newest first, with the status
// of the e-mail as text. The rows are made through the real forms, so «Sendt» is real.

const todayInOslo = () =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Oslo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

/** A name no other test uses, to find this test's rows among the others. */
const uniqueName = (prefix: string) =>
  `${prefix} ${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

async function sendBooking(page: Page, name: string, failsToSend = false) {
  await page.goto('/bestill?service=video');
  const main = page.locator('main');
  await main.getByLabel('Adresse for oppdraget').fill('Testveien 1, 0150 Oslo');
  await main.getByLabel('Ønsket dato').fill(todayInOslo());
  await main.getByLabel('Navn').fill(name);
  await main.getByLabel('E-post').fill('kari@example.test');
  await main.getByLabel('Telefon').fill('400 00 001');
  await page.getByRole('button', { name: 'Send bestilling' }).click();
  if (failsToSend) {
    await expect(page.locator('main form [role="alert"]')).not.toHaveText('');
    return;
  }
  await expect(page.locator('[data-confirmation]')).toContainText('Bestilling sendt kl.');
}

async function sendMessage(page: Page, name: string, text: string) {
  await page.goto('/kontakt');
  const form = page.locator('#kontaktskjema');
  await form.getByLabel('Navn').fill(name);
  await form.getByLabel('E-post').fill('ola@example.test');
  await form.getByLabel('Melding').fill(text);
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

const section = (page: Page, heading: string) =>
  page.locator('section').filter({ has: page.getByRole('heading', { name: heading }) });
const rowWith = (page: Page, heading: string, text: string) =>
  section(page, heading).locator('[data-row]').filter({ hasText: text });

test('bestillingen står øverst i listen med status «Sendt», og raden åpnes med alle feltene', async ({
  page,
}) => {
  const older = uniqueName('Eldre');
  const newer = uniqueName('Nyere');
  await sendBooking(page, older);
  await sendBooking(page, newer);
  await signIn(page);

  const rows = section(page, 'Bestillinger').locator('[data-row]');
  const names = await rows.evaluateAll((elements) =>
    elements.map((element) => element.textContent ?? ''),
  );
  const newerIndex = names.findIndex((text) => text.includes(newer));
  const olderIndex = names.findIndex((text) => text.includes(older));
  expect(newerIndex).toBeGreaterThanOrEqual(0);
  expect(newerIndex).toBeLessThan(olderIndex);

  const row = rowWith(page, 'Bestillinger', newer);
  const summary = row.locator('summary');
  await expect(summary).toContainText(/\d{2}\.\d{2}\.\d{4} kl\. \d{2}:\d{2}/);
  await expect(summary).toContainText('Video');
  await expect(summary).toContainText('Sendt');
  await expect(summary).not.toContainText('Ikke sendt');

  // Closed rows hide the fields; opening shows all seven, and e-mail and phone are links.
  await expect(row.getByText('Testveien 1, 0150 Oslo')).toBeHidden();
  await summary.click();
  for (const label of ['Tjeneste', 'Pris', 'Adresse', 'Ønsket dato', 'Navn', 'E-post', 'Telefon']) {
    await expect(row.getByText(label, { exact: true })).toBeVisible();
  }
  await expect(row.getByText('Testveien 1, 0150 Oslo')).toBeVisible();
  await expect(row.getByRole('link', { name: 'kari@example.test' })).toHaveAttribute(
    'href',
    'mailto:kari@example.test',
  );
  await expect(row.getByRole('link', { name: '400 00 001' })).toHaveAttribute(
    'href',
    'tel:40000001',
  );
});

test('meldingen står i sin egen liste med «Melding», og raden åpnes med teksten', async ({
  page,
}) => {
  const name = uniqueName('Ola');
  await sendMessage(page, name, 'Tar du oppdrag i Asker?');
  await signIn(page);

  const row = rowWith(page, 'Meldinger', name);
  await expect(row).toHaveCount(1);
  await expect(row.locator('summary')).toContainText('Melding');
  await expect(row.locator('summary')).toContainText('Sendt');
  // Not in the bookings list.
  await expect(rowWith(page, 'Bestillinger', name)).toHaveCount(0);

  await row.locator('summary').click();
  await expect(row.getByText('Tar du oppdrag i Asker?')).toBeVisible();
  await expect(row.getByRole('link', { name: 'ola@example.test' })).toHaveAttribute(
    'href',
    'mailto:ola@example.test',
  );
});

test('adminsiden har ingen alvorlige axe-brudd, og en rad kan åpnes med tastatur', async ({
  page,
}) => {
  // axe scans every row, and a full run has left many rows in the e2e database.
  test.setTimeout(90_000);
  await sendBooking(page, uniqueName('Tastatur'));
  await signIn(page);

  const serious = (await new AxeBuilder({ page }).analyze()).violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );
  expect(serious.map(({ id }) => id)).toEqual([]);

  const summary = section(page, 'Bestillinger').locator('summary').first();
  await summary.focus();
  await expect(summary).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(summary.locator('xpath=..')).toHaveJSProperty('open', true);
});

test('sammendraget øverst teller radene, og «Svar» åpner en e-post med emnet utfylt', async ({
  page,
}) => {
  const name = uniqueName('Svar');
  await sendBooking(page, name);
  await signIn(page);

  await expect(page.locator('main [data-summary]')).toHaveText(
    /^(Alt er sendt|\d+ ikke sendt) · (\d+ uleste? · )?\d+ bestilling(er)? · \d+ melding(er)?$/,
  );

  const row = rowWith(page, 'Bestillinger', name);
  await row.locator('summary').click();
  await expect(row.getByRole('link', { name: 'Svar' })).toHaveAttribute(
    'href',
    `mailto:kari@example.test?subject=${encodeURIComponent('Din bestilling hos Dimmen Dronefoto')}`,
  );
});

test('en rad som ikke er sendt står over de sendte, selv om den er eldre', async ({ page }) => {
  // «FEIL-EN-GANG» in the name makes the first e-mail fail (EMAIL_FAIL_ONCE, Playwright only).
  const failed = uniqueName('Eldre FEIL-EN-GANG');
  const sent = uniqueName('Nyere');
  await sendBooking(page, failed, true);
  await sendBooking(page, sent);
  await signIn(page);

  const texts = await section(page, 'Bestillinger')
    .locator('[data-row]')
    .evaluateAll((elements) => elements.map((element) => element.textContent ?? ''));
  const failedIndex = texts.findIndex((text) => text.includes(failed));
  const sentIndex = texts.findIndex((text) => text.includes(sent));
  expect(failedIndex).toBeGreaterThanOrEqual(0);
  expect(failedIndex).toBeLessThan(sentIndex);
  await expect(rowWith(page, 'Bestillinger', failed)).toContainText('Ikke sendt');
});

test('en ny rad er «Ulest», og når Andreas har merket den som lest, er den lest for godt', async ({
  page,
}) => {
  const name = uniqueName('Lest');
  await sendMessage(page, name, 'Er du ledig i januar?');
  await signIn(page);

  const row = rowWith(page, 'Meldinger', name);
  await expect(row.locator('summary')).toContainText('Ulest');
  await row.getByRole('button', { name: 'Merk som lest' }).click();
  await expect(page.locator('main [role="status"]')).toHaveText('Markert som lest.');
  await expect(row.locator('summary')).not.toContainText('Ulest');
  // There is no way back: the button is gone.
  await expect(row.getByRole('button', { name: /Merk som/ })).toHaveCount(0);

  // The change is stored: it is still read after the page is loaded again.
  await page.reload();
  const again = rowWith(page, 'Meldinger', name);
  await expect(again.locator('summary')).not.toContainText('Ulest');
  await expect(again.getByRole('button', { name: /Merk som/ })).toHaveCount(0);
});
