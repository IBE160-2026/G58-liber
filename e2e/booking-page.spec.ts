import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

// Story 1.3: choose a service and fill in the booking. Sending is in booking-submit.spec.ts.
const MOBILE = { width: 390, height: 844 };
const DESKTOP = { width: 1440, height: 900 };

const SERVICES = [
  { slug: 'boligfoto', name: 'Boligfoto', price: '2 000' },
  { slug: 'video', name: 'Video', price: '3 000' },
  { slug: 'tomt-naeringsbygg', name: 'Tomt/næringsbygg', price: '2 000' },
  { slug: 'annet-dronefoto', name: 'Annet dronefoto', price: '2 000' },
] as const;

const sentence = (service: (typeof SERVICES)[number]) =>
  `Du bestiller ${service.name} · ${service.price}\u00a0kr per oppdrag`;

const radio = (page: Page, slug: string) => page.locator(`input[name="service"][value="${slug}"]`);
const summaryLine = (page: Page) => page.locator('[data-summary-line]');
const summaryCard = (page: Page) => page.locator('[data-summary-card]');
const liveRegion = (page: Page) => page.locator('[data-service-announcement]');

/** Today in Europe/Oslo, YYYY-MM-DD, computed the same way as the server. */
const todayInOslo = () =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Oslo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

async function expectNoSeriousAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );
  expect(serious.map(({ id, nodes }) => `${id}: ${nodes.map((n) => n.target).join(', ')}`)).toEqual(
    [],
  );
}

async function expectChecked(page: Page, slug: string) {
  for (const service of SERVICES) {
    if (service.slug === slug) await expect(radio(page, service.slug)).toBeChecked();
    else await expect(radio(page, service.slug)).not.toBeChecked();
  }
}

test.describe('mobil 390 × 844', () => {
  test.use({ viewport: MOBILE });

  for (const service of SERVICES) {
    test(`?service=${service.slug} velger ${service.name}`, async ({ page }) => {
      await page.goto(`/bestill?service=${service.slug}`);
      await expectChecked(page, service.slug);
      await expect(summaryLine(page)).toHaveText(sentence(service));
    });
  }

  for (const url of [
    '/bestill',
    '/bestill?service=droner',
    '/bestill?service=video&service=video',
  ]) {
    test(`${url} velger Boligfoto`, async ({ page }) => {
      await page.goto(url);
      await expectChecked(page, 'boligfoto');
      await expect(summaryLine(page)).toHaveText(sentence(SERVICES[0]));
    });
  }

  test('piltastene bytter tjeneste, og oppsummeringen og polite-regionen følger med', async ({
    page,
  }) => {
    await page.goto('/bestill');
    await expect(liveRegion(page)).toHaveText('');
    await radio(page, 'boligfoto').focus();
    await page.keyboard.press('ArrowRight');
    await expectChecked(page, 'video');
    await expect(summaryLine(page)).toHaveText(sentence(SERVICES[1]));
    await expect(liveRegion(page)).toHaveText(sentence(SERVICES[1]));

    await page.keyboard.press('ArrowDown');
    await expectChecked(page, 'tomt-naeringsbygg');
    await expect(summaryLine(page)).toHaveText(sentence(SERVICES[2]));

    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await expectChecked(page, 'boligfoto');
    await expect(summaryLine(page)).toHaveText(sentence(SERVICES[0]));
    await expect(liveRegion(page)).toHaveText(sentence(SERVICES[0]));
  });

  test('ingen «Bestill tjeneste» og ingen «Hopp til bestilling»', async ({ page }) => {
    await page.goto('/bestill');
    await expect(page.locator('#bestill-tjeneste')).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'Hopp til bestilling' })).toHaveCount(0);
    // The footer's plain text link to /bestill stays; the header and dock have none.
    await expect(
      page.locator('header').getByRole('link', { name: 'Bestill tjeneste' }),
    ).toHaveCount(0);
    await expect(page.locator('.button-primary:visible')).toHaveCount(1);
    await expect(page.locator('.button-primary:visible')).toHaveText('Send bestilling');
    await page.getByRole('button', { name: 'Meny' }).click();
    await expect(page.locator('.button-primary:visible')).toHaveCount(1);
  });

  test('feltene har synlige etiketter, faste navn, required og riktige typer', async ({ page }) => {
    await page.goto('/bestill');
    const fields = [
      ['Adresse for oppdraget', 'address', 'text', 'off'],
      ['Ønsket dato', 'desiredDate', 'date', null],
      ['Navn', 'name', 'text', 'name'],
      ['E-post', 'email', 'email', 'email'],
      ['Telefon', 'phone', 'tel', 'tel'],
    ] as const;
    for (const [label, name, type, autocomplete] of fields) {
      const input = page.locator('main').getByLabel(label, { exact: true });
      await expect(input).toBeVisible();
      await expect(input).toHaveAttribute('name', name);
      await expect(input).toHaveAttribute('type', type);
      await expect(input).toHaveAttribute('required', '');
      if (autocomplete) await expect(input).toHaveAttribute('autocomplete', autocomplete);
      const id = await input.getAttribute('id');
      await expect(page.locator(`label[for="${id}"]`)).toHaveText(label);
      const box = await input.boundingBox();
      expect(box!.height).toBeCloseTo(52, 0);
      const fontSize = await input.evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
      expect(fontSize).toBeGreaterThanOrEqual(16);
    }
    await expect(
      page.locator('main').getByLabel('Adresse for oppdraget'),
    ).toHaveAccessibleDescription(
      'Adressen der bildene skal tas. Dimmen tar oppdrag i Oslo, Asker, Drammen og Lillestrøm.',
    );
    const date = page.locator('main').getByLabel('Ønsket dato');
    await expect(date).toHaveAttribute('min', todayInOslo());
    expect(await date.evaluate((el) => getComputedStyle(el).colorScheme)).toBe('dark');

    await expect(page.getByRole('group', { name: 'Tjeneste' })).toBeVisible();
    for (const service of SERVICES) {
      await expect(radio(page, service.slug)).toHaveAttribute('required', '');
    }
    await expect(
      page.locator('main').getByRole('link', { name: 'Slik behandles opplysningene dine' }),
    ).toHaveAttribute('href', '/personvern');
  });

  test('tjenestekortene står i én kolonne under 600 px', async ({ page }) => {
    await page.goto('/bestill');
    const first = await radio(page, 'boligfoto').locator('..').boundingBox();
    const second = await radio(page, 'video').locator('..').boundingBox();
    expect(second!.y).toBeGreaterThan(first!.y);
    expect(second!.x).toBeCloseTo(first!.x, 0);
  });

  test('tomt skjema: knappen er aktiv, ingenting sendes og adressen er uendret', async ({
    page,
  }) => {
    await page.goto('/bestill?service=video');
    const button = page.getByRole('button', { name: 'Send bestilling' });
    await expect(button).toBeEnabled();
    await button.click();
    await expect(page).toHaveURL(/\/bestill\?service=video$/);
    // The browser's own required-check stops the send at the first empty field.
    await expect(page.locator('main').getByLabel('Adresse for oppdraget')).toBeFocused();
    expect(
      await page
        .locator('main')
        .getByLabel('Adresse for oppdraget')
        .evaluate((el) => (el as HTMLInputElement).validity.valueMissing),
    ).toBe(true);
  });

  test('et sendt skjema legger ikke data i adressen', async ({ page }) => {
    await page.goto('/bestill');
    await page.locator('main').getByLabel('Adresse for oppdraget').fill('Testveien 1, 0150 Oslo');
    await page.locator('main').getByLabel('Ønsket dato').fill(todayInOslo());
    await page.locator('main').getByLabel('Navn').fill('Kari Testesen');
    await page.locator('main').getByLabel('E-post').fill('kari@example.test');
    await page.locator('main').getByLabel('Telefon').fill('400 00 001');
    await page.getByRole('button', { name: 'Send bestilling' }).click();
    await expect(page.locator('[data-confirmation]')).toBeVisible();
    await expect(page).toHaveURL(/\/bestill$/);
    await expect(page.locator('main').getByLabel('Navn')).toHaveValue('Kari Testesen');
  });

  test('axe finner ingen alvorlige brudd', async ({ page }) => {
    await page.goto('/bestill');
    await expectNoSeriousAxeViolations(page);
  });
});

test.describe('PC 1440 × 900', () => {
  test.use({ viewport: DESKTOP });

  test('oppsummeringen står som kort ved siden av skjemaet med fire punkter', async ({ page }) => {
    await page.goto('/bestill?service=video');
    const card = summaryCard(page);
    await expect(card).toBeVisible();
    await expect(summaryLine(page)).toBeHidden();
    await expect(card).toContainText('Video');
    await expect(card).toContainText('3 000 kr');
    await expect(card.getByRole('listitem')).toHaveText([
      'Per oppdrag. Ingen mva. i tillegg.',
      'Alt er med i prisen',
      'Svar fra Andreas innen 24 timer',
      'Bildene på e-post 1–3 dager etter',
    ]);
    const form = await page.locator('main').getByLabel('Adresse for oppdraget').boundingBox();
    const cardBox = await card.boundingBox();
    expect(cardBox!.x).toBeGreaterThan(form!.x + form!.width);

    await radio(page, 'annet-dronefoto').locator('..').click();
    await expect(card).toContainText('Annet dronefoto');
    await expect(card).toContainText('2 000 kr');

    // Follows scrolling (sticky): a static card would have left the screen by now.
    await page.mouse.wheel(0, 600);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(300);
    await expect(card).toBeInViewport({ ratio: 1 });
    expect((await card.boundingBox())!.y).toBeGreaterThanOrEqual(68);
  });

  test('tjenestekortene står i to kolonner, og fokus synes på kortet', async ({ page }) => {
    await page.goto('/bestill');
    const first = await radio(page, 'boligfoto').locator('..').boundingBox();
    const second = await radio(page, 'video').locator('..').boundingBox();
    expect(second!.y).toBeCloseTo(first!.y, 0);
    expect(second!.x).toBeGreaterThan(first!.x);

    await radio(page, 'boligfoto').focus();
    await page.keyboard.press('ArrowRight');
    const outline = await radio(page, 'video')
      .locator('+ span')
      .evaluate((el) => getComputedStyle(el).outlineStyle);
    expect(outline).toBe('solid');
  });

  test('ingen «Bestill tjeneste» i toppfeltet', async ({ page }) => {
    await page.goto('/bestill');
    await expect(page.locator('#bestill-tjeneste')).toHaveCount(0);
    await expect(page.locator('.button-primary:visible')).toHaveCount(1);
  });

  test('axe finner ingen alvorlige brudd', async ({ page }) => {
    await page.goto('/bestill');
    await expectNoSeriousAxeViolations(page);
  });
});

test.describe('uten JavaScript', () => {
  test.use({ viewport: MOBILE, javaScriptEnabled: false });

  test('?service=video viser Video valgt og prisen, gjengitt på serveren', async ({ page }) => {
    await page.goto('/bestill?service=video');
    await expectChecked(page, 'video');
    await expect(summaryLine(page)).toHaveText(sentence(SERVICES[1]));
  });

  test('et utfylt skjema legger ikke personopplysninger i adressen', async ({ page }) => {
    await page.goto('/bestill');
    await page.locator('main').getByLabel('Adresse for oppdraget').fill('Testveien 1, 0150 Oslo');
    await page.locator('main').getByLabel('Ønsket dato').fill(todayInOslo());
    await page.locator('main').getByLabel('Navn').fill('Kari Testesen');
    await page.locator('main').getByLabel('E-post').fill('kari@example.test');
    await page.locator('main').getByLabel('Telefon').fill('400 00 001');
    await page.getByRole('button', { name: 'Send bestilling' }).click();
    await page.waitForLoadState('load');
    const url = new URL(page.url());
    expect(url.pathname).toBe('/bestill');
    expect(url.search).toBe('');
    expect(page.url()).not.toMatch(/Kari|Testesen|kari%40|kari@/i);
  });
});
