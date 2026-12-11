import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

// Story 2.2: send a question from the footer. The server writes e-mails as .eml files to
// mail-out/e2e and runs with SPAM_MIN_MS=0 (playwright.config.ts).
const MAIL_DIR = path.join(process.cwd(), 'mail-out', 'e2e');
const MOBILE = { width: 390, height: 844 };
// CONTACT_EMAIL in .env.example.
const OWNER = 'andreas@example.test';
const SEND_FAILED =
  'Meldingen ble ikke sendt. Det du har skrevet er beholdt. Prøv igjen, eller send e-post direkte.';
const SENT = /^Melding sendt kl\. \d{2}:\d{2}\.$/;
const NAME_ERROR = 'Skriv inn navnet ditt.';
const EMAIL_ERROR = 'E-postadressen ser ikke riktig ut. Eksempel: navn@eksempel.no';
const MESSAGE_ERROR = 'Skriv inn meldingen din.';

/** A customer e-mail address no other test uses, to find this test's .eml files. */
const uniqueEmail = () =>
  `ola.${Date.now()}.${Math.random().toString(36).slice(2, 8)}@example.test`;

const section = (page: Page) => page.locator('#kontaktskjema');
const field = (page: Page, label: string) => section(page).getByLabel(label, { exact: true });
const status = (page: Page) => section(page).locator('[role="status"]');
const alertRegion = (page: Page) => section(page).locator('[role="alert"]');
const sendButton = (page: Page) => section(page).getByRole('button', { name: 'Send melding' });

async function fillMessage(page: Page, email: string) {
  await field(page, 'Navn').fill('Ola Testesen');
  await field(page, 'E-post').fill(email);
  await field(page, 'Melding').fill('Tar du oppdrag i Asker?');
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

/** One e-mail to Andreas with the message and Reply-To, and one receipt to the customer. */
async function expectTwoMails(email: string) {
  await expect.poll(async () => (await mailsMentioning(email)).length).toBe(2);
  const mails = await mailsMentioning(email);
  const toOwner = mails.filter((mail) => header(mail, 'To') === OWNER);
  const receipts = mails.filter((mail) => header(mail, 'To') === email);
  expect(toOwner).toHaveLength(1);
  expect(receipts).toHaveLength(1);
  expect(header(toOwner[0], 'Reply-To')).toBe(email);
  expect(toOwner[0]).toContain('Ola Testesen');
  expect(toOwner[0]).toContain('Tar du oppdrag i Asker?');
  expect(receipts[0]).toContain('innen 24 timer');
}

async function expectEmpty(page: Page) {
  for (const label of ['Navn', 'E-post', 'Melding']) {
    await expect(field(page, label)).toHaveValue('');
    await expect(field(page, label)).not.toHaveAttribute('readonly');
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

test.describe('kontaktskjemaet', () => {
  test.use({ viewport: MOBILE });

  test('har tre felt med riktige attributter og en strekknapp', async ({ page }) => {
    await page.goto('/');
    await expect(section(page).getByRole('heading', { level: 2, name: 'Kontakt' })).toBeVisible();
    await expect(field(page, 'Navn')).toHaveAttribute('name', 'name');
    await expect(field(page, 'Navn')).toHaveAttribute('autocomplete', 'name');
    await expect(field(page, 'E-post')).toHaveAttribute('name', 'email');
    await expect(field(page, 'E-post')).toHaveAttribute('type', 'email');
    await expect(field(page, 'E-post')).toHaveAttribute('autocomplete', 'email');
    await expect(field(page, 'Melding')).toHaveAttribute('name', 'message');
    await expect(field(page, 'Melding')).toHaveAttribute('maxlength', '2000');
    expect(await field(page, 'Melding').evaluate((el) => el.tagName)).toBe('TEXTAREA');
    for (const name of ['website', 'startedAt', 'submissionId']) {
      await expect(section(page).locator(`input[name="${name}"]`)).toHaveCount(1);
    }
    await expect(section(page).locator('input[type="radio"]')).toHaveCount(0);
    await expect(sendButton(page)).toHaveClass(/button-ghost/);
    await expect(sendButton(page)).not.toHaveClass(/button-primary/);
    expect((await sendButton(page).boundingBox())!.height).toBeGreaterThanOrEqual(48);
    await expect(status(page)).toHaveText('');
    await expect(alertRegion(page)).toHaveText('');
  });

  test('en melding fra forsiden sendes: tidspunktet vises, skjemaet tømmes og to e-poster skrives', async ({
    page,
  }) => {
    const email = uniqueEmail();
    await page.goto('/');
    await fillMessage(page, email);
    await sendButton(page).click();

    await expect(status(page)).toHaveText(SENT);
    await expect(status(page)).toBeVisible();
    expect((await status(page).boundingBox())!.height).toBeGreaterThan(10);
    await expectEmpty(page);
    await expect(sendButton(page)).toBeVisible();
    // Focus is not moved.
    await expect(sendButton(page)).toBeFocused();
    await expect(page).toHaveURL(/\/$/);
    await expectTwoMails(email);
    await expectNoSeriousAxeViolations(page);

    // A new message can be sent right away.
    const second = uniqueEmail();
    await fillMessage(page, second);
    await sendButton(page).click();
    await expectTwoMails(second);
    await expectEmpty(page);
  });

  test('mens den sendes: «Sender …», skrivebeskyttede felt og bare én sending', async ({
    page,
  }) => {
    const posts: string[] = [];
    await page.route('**/*', async (route) => {
      if (route.request().method() === 'POST') {
        posts.push(route.request().url());
        await new Promise((resolve) => setTimeout(resolve, 800));
      }
      await route.fallback();
    });
    await page.goto('/');
    await fillMessage(page, uniqueEmail());
    await sendButton(page).click();

    const pending = section(page).getByRole('button', { name: 'Sender …' });
    await expect(pending).toHaveAttribute('aria-disabled', 'true');
    for (const label of ['Navn', 'E-post', 'Melding']) {
      await expect(field(page, label)).toHaveAttribute('readonly', '');
    }
    await pending.click({ force: true });
    await field(page, 'E-post').press('Enter');

    await expect(status(page)).toHaveText(SENT);
    expect(posts).toHaveLength(1);
  });

  test('serveren avviser tomme felt: meldinger ved feltene, fokus på det første, teksten står', async ({
    page,
  }) => {
    await page.goto('/');
    // Bypass the browser's own check, so the server decides.
    await section(page)
      .locator('form')
      .evaluate((form: HTMLFormElement) => (form.noValidate = true));
    await field(page, 'E-post').fill('ola@');
    await sendButton(page).click();

    for (const [label, message] of [
      ['Navn', NAME_ERROR],
      ['E-post', EMAIL_ERROR],
      ['Melding', MESSAGE_ERROR],
    ]) {
      await expect(field(page, label)).toHaveAttribute('aria-invalid', 'true');
      await expect(field(page, label)).toHaveAccessibleDescription(message);
    }
    await expect(field(page, 'Navn')).toBeFocused();
    await expect(field(page, 'E-post')).toHaveValue('ola@');
    await expect(alertRegion(page)).toHaveText('');
    await expectNoSeriousAxeViolations(page);

    await field(page, 'Navn').fill('Ola');
    await expect(section(page).getByText(NAME_ERROR)).toHaveCount(0);
    await expect(section(page).getByText(MESSAGE_ERROR)).toBeVisible();
  });

  test('spam vises som en vanlig feil med telefon og e-post, og ingenting sendes', async ({
    page,
  }) => {
    const email = uniqueEmail();
    await page.goto('/');
    await fillMessage(page, email);
    await section(page)
      .locator('input[name="website"]')
      .evaluate((input: HTMLInputElement) => (input.value = 'https://spam.example'));
    await sendButton(page).click();

    await expect(alertRegion(page)).toContainText(SEND_FAILED);
    await expect(alertRegion(page).locator('a[href="tel:+4740000000"]')).toBeVisible();
    await expect(alertRegion(page).locator(`a[href="mailto:${OWNER}"]`)).toBeVisible();
    await expect(alertRegion(page)).not.toContainText(/spam/i);
    await expect(field(page, 'Melding')).toHaveValue('Tar du oppdrag i Asker?');
    expect(await mailsMentioning(email)).toHaveLength(0);
  });

  test('brudd i forbindelsen: feilen vises, teksten står, og neste forsøk går gjennom', async ({
    page,
  }) => {
    const email = uniqueEmail();
    let failNext = true;
    await page.route('**/*', async (route) => {
      if (route.request().method() === 'POST' && failNext) {
        failNext = false;
        await route.abort('internetdisconnected');
        return;
      }
      await route.fallback();
    });
    await page.goto('/');
    await fillMessage(page, email);
    await sendButton(page).click();

    await expect(alertRegion(page)).toContainText(SEND_FAILED);
    await expect(sendButton(page)).toBeFocused();
    await expect(field(page, 'Melding')).toHaveValue('Tar du oppdrag i Asker?');
    await expect(status(page)).toHaveText('');

    await sendButton(page).click();
    await expect(status(page)).toHaveText(SENT);
    await expect(alertRegion(page)).toHaveText('');
    await expectTwoMails(email);
  });

  test('personvernlenken åpner i ny fane, og det du har skrevet står igjen', async ({ page }) => {
    await page.goto('/');
    await field(page, 'Melding').fill('Hei');
    const popup = page.waitForEvent('popup');
    await section(page)
      .getByRole('link', { name: 'Slik behandles opplysningene dine (åpnes i ny fane)' })
      .click();
    await expect(await popup).toHaveURL(/\/personvern$/);
    await expect(field(page, 'Melding')).toHaveValue('Hei');
  });

  test('på /bestill har de to skjemaene ulike id-er, og etikettene peker riktig', async ({
    page,
  }) => {
    await page.goto('/bestill');
    const ids = await page.locator('[id]').evaluateAll((all) => all.map((element) => element.id));
    expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);
    for (const label of ['Navn', 'E-post']) {
      const booking = page.locator('main').getByLabel(label, { exact: true });
      const contact = field(page, label);
      await expect(booking).toHaveCount(1);
      await expect(contact).toHaveCount(1);
      expect(await booking.getAttribute('id')).not.toBe(await contact.getAttribute('id'));
    }
    // Still only one filled button on the page.
    await expect(page.locator('.button-primary:visible')).toHaveText(['Send bestilling']);

    const email = uniqueEmail();
    await fillMessage(page, email);
    await sendButton(page).click();
    await expect(status(page)).toHaveText(SENT);
    await expect(page.locator('[data-confirmation]')).toHaveCount(0);
    await expectTwoMails(email);
  });
});

test.describe('bare tastatur', () => {
  test.use({ viewport: MOBILE });

  test('en melding fra start til slutt med tastaturet', async ({ page }) => {
    const email = uniqueEmail();
    await page.goto('/');
    await field(page, 'Navn').focus();
    await page.keyboard.type('Ola Testesen');
    await page.keyboard.press('Tab');
    await expect(field(page, 'E-post')).toBeFocused();
    await page.keyboard.type(email);
    await page.keyboard.press('Tab');
    await expect(field(page, 'Melding')).toBeFocused();
    await page.keyboard.type('Tar du oppdrag i Asker?');
    await page.keyboard.press('Tab');
    await expect(sendButton(page)).toBeFocused();
    await expect(sendButton(page)).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Enter');

    await expect(status(page)).toHaveText(SENT);
    await expectTwoMails(email);
  });
});

test.describe('uten JavaScript', () => {
  test.use({ viewport: MOBILE, javaScriptEnabled: false });

  // '/finnes-ikke' is the 404 page, which has the same footer.
  for (const url of ['/', '/personvern', '/bestill', '/finnes-ikke']) {
    test(`meldingen sendes fra ${url}, og svaret vises etter ny lasting`, async ({ page }) => {
      const email = uniqueEmail();
      await page.goto(url);
      await fillMessage(page, email);
      await sendButton(page).click();

      await expect(status(page)).toHaveText(SENT);
      // The reloaded page is at the form, not at the top.
      await expect(page).toHaveURL(/#kontaktskjema$/);
      expect(page.url()).not.toContain('_not-found');
      await expect(status(page)).toBeInViewport();
      await expectEmpty(page);
      await expectTwoMails(email);
    });
  }

  test('feil vises ved feltene etter ny lasting, og verdiene står igjen', async ({ page }) => {
    await page.goto('/');
    await section(page)
      .locator('form')
      .evaluate((form: HTMLFormElement) => (form.noValidate = true));
    await field(page, 'Navn').fill('Ola Testesen');
    await field(page, 'E-post').fill('ola@');
    await sendButton(page).click();

    await expect(field(page, 'E-post')).toHaveAccessibleDescription(EMAIL_ERROR);
    await expect(field(page, 'Melding')).toHaveAccessibleDescription(MESSAGE_ERROR);
    await expect(field(page, 'Navn')).toHaveValue('Ola Testesen');
    await expect(field(page, 'E-post')).toHaveValue('ola@');
  });

  test('honningkrukken virker også uten JavaScript', async ({ page }) => {
    const email = uniqueEmail();
    await page.goto('/');
    await fillMessage(page, email);
    await section(page).locator('input[name="website"]').fill('https://spam.example');
    await sendButton(page).click();

    await expect(alertRegion(page)).toContainText(SEND_FAILED);
    await expect(field(page, 'Melding')).toHaveValue('Tar du oppdrag i Asker?');
    expect(await mailsMentioning(email)).toHaveLength(0);
  });
});
