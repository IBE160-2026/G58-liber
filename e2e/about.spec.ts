import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import content from '../src/content/content.json';

// Story 4.5: «Om oss».
const { about, frame } = content;

async function expectNoSeriousAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );
  expect(serious.map(({ id, nodes }) => `${id}: ${nodes.map((n) => n.target).join(', ')}`)).toEqual(
    [],
  );
}

test('«Om» i menyen åpner siden med egen tittel og beskrivelse', async ({ page }) => {
  await page.goto('/');
  const menu = page.getByRole('navigation', { name: 'Hovedmeny' });
  await menu.getByRole('link', { name: 'Om', exact: true }).click();

  await expect(page).toHaveURL(/\/om-oss$/);
  await expect(page).toHaveTitle(`${about.title} · Dimmen Dronefoto`);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    about.description,
  );
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Om Andreas');
  await expect(menu.getByRole('link', { name: 'Om', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  );
});

test('profilen har navnet, sertifikatene, erfaringen og et bilde i 4:5', async ({ page }) => {
  await page.goto('/om-oss');
  const profile = page.getByRole('region', { name: about.profile.heading });
  await expect(profile).toContainText('Andreas');
  await expect(profile).toContainText('over fire år');
  await expect(profile).toContainText('A1/A3');
  await expect(profile).toContainText('DJI Mini 4 Pro');

  const image = profile.getByRole('img', { name: about.profile.image.alt });
  await expect(image).toBeVisible();
  const box = (await image.boundingBox())!;
  expect(box.width / box.height).toBeCloseTo(4 / 5, 1);
});

test('profilen har bilde og tekst side om side fra 900 px, og under hverandre på mobil', async ({
  page,
}) => {
  const image = page.getByRole('img', { name: about.profile.image.alt });
  const text = page.getByRole('heading', { level: 2, name: about.profile.heading });

  await page.setViewportSize({ width: 900, height: 900 });
  await page.goto('/om-oss');
  const [wideImage, wideText] = [(await image.boundingBox())!, (await text.boundingBox())!];
  expect(wideText.x).toBeGreaterThan(wideImage.x + wideImage.width - 1);

  await page.setViewportSize({ width: 390, height: 900 });
  const [narrowImage, narrowText] = [(await image.boundingBox())!, (await text.boundingBox())!];
  expect(narrowText.y).toBeGreaterThan(narrowImage.y + narrowImage.height - 1);
});

test('tre store tall, faktalisten, mosaikken og avslutningsbåndet står på siden', async ({
  page,
}) => {
  await page.goto('/om-oss');
  const main = page.locator('main');
  await expect(main.locator('dl dt').filter({ hasText: about.numbers[0].value })).toBeVisible();
  for (const { value } of about.numbers) {
    await expect(main.getByText(value, { exact: true }).first()).toBeVisible();
  }
  for (const { label, text } of about.facts.items) {
    await expect(main.getByText(label, { exact: true })).toBeVisible();
    await expect(main.getByText(text, { exact: true }).first()).toBeVisible();
  }
  await expect(page.getByRole('heading', { level: 2, name: about.facts.heading })).toBeVisible();

  // The mosaic: four pictures, the fourth hidden on a phone.
  for (const { image } of about.examples.items) {
    await expect(main.getByRole('img', { name: image.alt })).toHaveCount(1);
  }

  const closing = page.getByRole('region', { name: about.closing.heading });
  await expect(closing.getByRole('heading', { level: 2 })).toHaveText(about.closing.heading);
  await expect(closing.getByRole('link', { name: about.closing.link })).toHaveAttribute(
    'href',
    '/bestill',
  );
  // The link is outlined, so it is not a filled button.
  await expect(closing.locator('.button-primary')).toHaveCount(0);
});

test('bare én fylt hovedknapp er synlig, også ved avslutningsbåndet', async ({ page }) => {
  await page.goto('/om-oss');
  await expect(page.locator('main .button-primary')).toHaveCount(0);
  await page.getByRole('region', { name: about.closing.heading }).scrollIntoViewIfNeeded();
  await expect(page.locator('.button-primary:visible')).toHaveText([frame.orderButton]);
});

test('siden bruker ingen informasjonskapsler og ingen eksterne ressurser', async ({
  page,
  context,
  baseURL,
}) => {
  const origins = new Set<string>();
  page.on('request', (request) => origins.add(new URL(request.url()).origin));
  await page.goto('/om-oss');
  expect([...origins]).toEqual([new URL(baseURL!).origin]);
  expect(await context.cookies()).toEqual([]);
});

test('axe finner ingen alvorlige brudd på /om-oss', async ({ page }) => {
  await page.goto('/om-oss');
  await expectNoSeriousAxeViolations(page);
});

for (const width of [320, 390]) {
  test.describe(`mobil ${width} px`, () => {
    test.use({ viewport: { width, height: 800 } });

    test('ingenting går utenfor skjermen, og axe er rolig', async ({ page }) => {
      await page.goto('/om-oss');
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        ),
      ).toBeLessThanOrEqual(0);
      await expectNoSeriousAxeViolations(page);
    });

    test('de tre tallene står under hverandre', async ({ page }) => {
      await page.goto('/om-oss');
      const tops = await page
        .locator('main dl dt')
        .evaluateAll((items) =>
          items.slice(0, 3).map((item) => Math.round(item.getBoundingClientRect().left)),
        );
      expect(new Set(tops).size).toBe(1);
    });
  });
}

test.describe('PC', () => {
  test.use({ viewport: { width: 1280, height: 900 } });

  test('de tre tallene står i tre kolonner fra 700 px', async ({ page }) => {
    await page.goto('/om-oss');
    const lefts = await page
      .locator('main dl')
      .first()
      .locator('dt')
      .evaluateAll((items) => items.map((item) => Math.round(item.getBoundingClientRect().left)));
    expect(new Set(lefts).size).toBe(3);
  });
});
