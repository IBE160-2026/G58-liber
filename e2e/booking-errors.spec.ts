import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

// Story 1.5: when something goes wrong. Field errors with focus, the send-failure
// message with contact links, keyboard only from start to finish, and no JavaScript.
// The server runs with SPAM_MIN_MS=0 (playwright.config.ts).
const MOBILE = { width: 390, height: 844 };

const SEND_FAILED =
  'Bestillingen ble ikke sendt. Det kan være dårlig dekning. Det du har skrevet er beholdt, så du kan prøve igjen. Du kan også ringe eller sende e-post til Andreas.';
const PHONE_ERROR = 'Telefonnummeret ser ikke riktig ut.';
const NAME_ERROR = 'Skriv inn navnet ditt.';
const EMAIL_ERROR = 'E-postadressen ser ikke riktig ut. Eksempel: navn@eksempel.no';

/** Today in Europe/Oslo, YYYY-MM-DD, computed the same way as the server. */
const todayInOslo = () =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Oslo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

const uniqueEmail = () =>
  `kari.${Date.now()}.${Math.random().toString(36).slice(2, 8)}@example.test`;

const field = (page: Page, label: string) =>
  page.locator('main').getByLabel(label, { exact: true });
const alertRegion = (page: Page) => page.locator('main form [role="alert"]');

async function fillBooking(page: Page, overrides: Partial<Record<string, string>> = {}) {
  const values: Record<string, string> = {
    'Adresse for oppdraget': 'Testveien 1, 0150 Oslo',
    'Ønsket dato': todayInOslo(),
    Navn: 'Kari Testesen',
    'E-post': uniqueEmail(),
    Telefon: '400 00 001',
    ...overrides,
  };
  for (const [label, value] of Object.entries(values)) await field(page, label).fill(value);
  return values;
}

async function expectValues(page: Page, values: Record<string, string>) {
  for (const [label, value] of Object.entries(values)) {
    await expect(field(page, label)).toHaveValue(value);
  }
}

/** Presses Tab until `target` has focus, at most `max` times. */
async function tabTo(page: Page, target: ReturnType<Page['locator']>, max: number) {
  for (let presses = 0; presses < max; presses++) {
    await page.keyboard.press('Tab');
    if (await target.evaluate((element) => element === document.activeElement)) return;
  }
}

async function expectNoSeriousAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );
  expect(serious.map(({ id, nodes }) => `${id}: ${nodes.map((n) => n.target).join(', ')}`)).toEqual(
    [],
  );
}

/** The send-failure message, with phone and e-mail links, focus on the active button. */
async function expectSendFailed(page: Page) {
  await expect(alertRegion(page)).toContainText(SEND_FAILED);
  await expect(alertRegion(page).locator('a[href^="tel:"]')).toHaveCount(1);
  await expect(alertRegion(page).locator('a[href^="mailto:"]')).toHaveCount(1);
  await expect(page.locator('[data-confirmation]')).toHaveCount(0);
  await expect(page.getByText(/sendt kl\./)).toHaveCount(0);
  const send = page.getByRole('button', { name: 'Send bestilling' });
  await expect(send).not.toHaveAttribute('aria-disabled', 'true');
  await expect(send).toBeFocused();
}

test.describe('feil i bestillingen', () => {
  test.use({ viewport: MOBILE });

  test('feil telefonnummer: melding ved feltet, fokus dit, og meldingen forsvinner når det rettes', async ({
    page,
  }) => {
    await page.goto('/bestill?service=video');
    const values = await fillBooking(page, { Telefon: '12' });
    await page.getByRole('button', { name: 'Send bestilling' }).click();

    const phone = field(page, 'Telefon');
    await expect(phone).toHaveAttribute('aria-invalid', 'true');
    await expect(phone).toHaveAccessibleDescription(PHONE_ERROR);
    await expect(page.getByText(PHONE_ERROR)).toBeVisible();
    await expect(phone).toBeFocused();
    await expect(alertRegion(page)).toHaveText('');
    await expectValues(page, values);
    await expect(page.locator('input[name="service"][value="video"]')).toBeChecked();
    await expect(field(page, 'Navn')).not.toHaveAttribute('aria-invalid');

    await expectNoSeriousAxeViolations(page);

    await phone.fill('400 00 001');
    await expect(page.getByText(PHONE_ERROR)).toHaveCount(0);
    await expect(phone).not.toHaveAttribute('aria-invalid');
  });

  test('to feil: begge meldingene vises, og fokus går til den første i skjemaet', async ({
    page,
  }) => {
    await page.goto('/bestill');
    // Bypass the browser's own check, so the server decides.
    await page.locator('main form').evaluate((form: HTMLFormElement) => (form.noValidate = true));
    await fillBooking(page, { Navn: '', 'E-post': 'kari@' });
    await page.getByRole('button', { name: 'Send bestilling' }).click();

    await expect(page.getByText(NAME_ERROR)).toBeVisible();
    await expect(page.getByText(EMAIL_ERROR)).toBeVisible();
    await expect(field(page, 'Navn')).toBeFocused();
    await expect(field(page, 'E-post')).toHaveAttribute('aria-invalid', 'true');
    await expect(field(page, 'E-post')).toHaveValue('kari@');

    // Fixing the name hides only the name's message.
    await field(page, 'Navn').fill('Kari Testesen');
    await expect(page.getByText(NAME_ERROR)).toHaveCount(0);
    await expect(page.getByText(EMAIL_ERROR)).toBeVisible();
  });

  test('spam vises som en vanlig sendefeil med telefon og e-post', async ({ page }) => {
    await page.goto('/bestill');
    const values = await fillBooking(page);
    await page
      .locator('main input[name="website"]')
      .evaluate((input: HTMLInputElement) => (input.value = 'https://spam.example'));
    await page.getByRole('button', { name: 'Send bestilling' }).click();

    await expectSendFailed(page);
    await expect(alertRegion(page)).not.toContainText(/spam/i);
    await expectValues(page, values);
  });

  test('brudd i forbindelsen: sendefeil, verdiene beholdes, og neste forsøk går gjennom', async ({
    page,
  }) => {
    await page.goto('/bestill');
    const values = await fillBooking(page);
    let failNext = true;
    await page.route('**/bestill*', async (route) => {
      if (route.request().method() === 'POST' && failNext) {
        failNext = false;
        await route.abort('internetdisconnected');
        return;
      }
      await route.fallback();
    });

    await page.getByRole('button', { name: 'Send bestilling' }).click();
    await expectSendFailed(page);
    await expectValues(page, values);
    await expectNoSeriousAxeViolations(page);

    await page.getByRole('button', { name: 'Send bestilling' }).click();
    await expect(page.locator('[data-confirmation]')).toBeFocused();
    await expect(alertRegion(page)).toHaveText('');
  });
});

test.describe('bare tastatur', () => {
  test.use({ viewport: MOBILE, locale: 'en-US' });

  test('en bestilling fra start til slutt med tastaturet', async ({ page }) => {
    await page.goto('/bestill');

    // Tab from the top of the page to the service choice.
    const boligfoto = page.locator('input[name="service"][value="boligfoto"]');
    await tabTo(page, boligfoto, 30);
    await expect(boligfoto).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('input[name="service"][value="video"]')).toBeChecked();

    await page.keyboard.press('Tab');
    await expect(field(page, 'Adresse for oppdraget')).toBeFocused();
    await page.keyboard.type('Testveien 1, 0150 Oslo');

    await page.keyboard.press('Tab');
    await expect(field(page, 'Ønsket dato')).toBeFocused();
    // en-US date field: month, day, year.
    const [year, month, day] = todayInOslo().split('-');
    await page.keyboard.type(`${month}${day}${year}`);
    await expect(field(page, 'Ønsket dato')).toHaveValue(todayInOslo());

    // The date field's segments and calendar button may take a Tab or two.
    await tabTo(page, field(page, 'Navn'), 4);
    await expect(field(page, 'Navn')).toBeFocused();
    await page.keyboard.type('Kari Testesen');
    await page.keyboard.press('Tab');
    await expect(field(page, 'E-post')).toBeFocused();
    await page.keyboard.type(uniqueEmail());
    await page.keyboard.press('Tab');
    await expect(field(page, 'Telefon')).toBeFocused();
    await page.keyboard.type('400 00 001');

    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: 'Send bestilling' })).toBeFocused();
    await page.keyboard.press('Enter');

    const confirmation = page.locator('[data-confirmation]');
    await expect(confirmation).toBeFocused();
    await expect(confirmation).toContainText(/Bestilling sendt kl\. \d{2}:\d{2}/);
  });
});

test.describe('uten JavaScript', () => {
  test.use({ viewport: MOBILE, javaScriptEnabled: false });

  test('bestillingen sendes, og bekreftelsen vises etter ny lasting', async ({ page }) => {
    await page.goto('/bestill?service=video');
    await fillBooking(page);
    await page.getByRole('button', { name: 'Send bestilling' }).click();

    await expect(page.locator('[data-confirmation]')).toContainText(
      /Bestilling sendt kl\. \d{2}:\d{2}/,
    );
    await expect(page.locator('[data-confirmation]')).toContainText(
      'Du får en bekreftelse på e-post. Andreas bekrefter tidspunktet.',
    );
  });

  test('feil vises ved feltene etter ny lasting, og verdiene står igjen', async ({ page }) => {
    await page.goto('/bestill?service=video');
    const values = await fillBooking(page, { Telefon: '12' });
    await page.getByRole('button', { name: 'Send bestilling' }).click();

    await expect(page.getByText(PHONE_ERROR)).toBeVisible();
    await expect(field(page, 'Telefon')).toHaveAttribute('aria-invalid', 'true');
    await expect(field(page, 'Telefon')).toHaveAccessibleDescription(PHONE_ERROR);
    await expectValues(page, values);
    await expect(page.locator('input[name="service"][value="video"]')).toBeChecked();
    await expect(alertRegion(page)).toHaveText('');
  });
});
