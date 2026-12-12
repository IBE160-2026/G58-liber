import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import sharp from 'sharp';
import content from '../src/content/content.json';

// Epic 6: the front page.
const { home, frame, services } = content;
const MOBILE = { width: 390, height: 844 };
const DESKTOP = { width: 1440, height: 900 };

const hero = (page: Page) => page.locator('[data-hero]');
const heroOrder = (page: Page) => page.locator('[data-hero-order]');
const fixedOrder = (page: Page) => page.locator('#bestill-tjeneste');

/**
 * How many filled order buttons the customer can see on the screen right now. Opacity
 * counts: Playwright's own «visible» does not look at it.
 */
const filledButtonsOnScreen = (page: Page) =>
  page.evaluate(
    () =>
      [...document.querySelectorAll('.button-primary')].filter((button) => {
        if (!button.checkVisibility({ opacityProperty: true, visibilityProperty: true })) {
          return false;
        }
        const box = button.getBoundingClientRect();
        // The top bar is 68 px: a button in the page that has scrolled under it is not seen.
        const top = button.closest('[data-order-dock]') ? 0 : 68;
        return box.bottom > top && box.top < window.innerHeight;
      }).length,
  );

/** Scrolls until the whole picture at the top is out of view. */
const scrollPastHero = (page: Page) =>
  page.evaluate(() => {
    const bottom = document.querySelector('[data-hero]')!.getBoundingClientRect().bottom;
    window.scrollTo({ top: window.scrollY + bottom, behavior: 'instant' });
  });

test.describe('mobil 390 × 844', () => {
  test.use({ viewport: MOBILE });

  test('FR-1: navn, setning og «Bestill tjeneste» synes uten å scrolle', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Dimmen Dronefoto');
    await expect(
      page.locator('header').getByRole('link', { name: 'Dimmen Dronefoto', exact: true }),
    ).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole('heading', { level: 1, name: home.title })).toBeInViewport({
      ratio: 1,
    });
    await expect(page.getByText(home.lead)).toBeInViewport({ ratio: 1 });
    await expect(heroOrder(page)).toBeInViewport({ ratio: 1 });
    await expect(heroOrder(page)).toHaveText(frame.orderButton);
    await expect(heroOrder(page)).toHaveAttribute('href', '/bestill');
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    await expect(page.locator('main')).not.toContainText(/leverer droner/i);
  });

  test('den faste knappen er skjult til kunden har scrollet forbi hovedbildet', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(fixedOrder(page).locator('..')).toHaveCSS('opacity', '0');
    expect(await filledButtonsOnScreen(page)).toBe(1);

    await scrollPastHero(page);
    await expect(fixedOrder(page).locator('..')).toHaveCSS('opacity', '1');
    await expect(fixedOrder(page)).toBeInViewport({ ratio: 1 });
    expect(await filledButtonsOnScreen(page)).toBe(1);

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(fixedOrder(page).locator('..')).toHaveCSS('opacity', '0');
  });

  test('med åpen meny synes bare knappen i menyen', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Meny' }).click();
    await expect(heroOrder(page)).toBeHidden();
    await expect(fixedOrder(page)).toBeHidden();
    expect(await filledButtonsOnScreen(page)).toBe(1);
  });

  test('hovedbildet er høyst 88 % av skjermen og lastes først', async ({ page }) => {
    await page.goto('/');
    expect((await hero(page).boundingBox())!.height).toBeLessThanOrEqual(MOBILE.height * 0.88 + 1);
    const image = hero(page).getByRole('img', { name: home.image.alt });
    await expect(image).toHaveAttribute('loading', 'eager');
    await expect(image).toHaveAttribute('fetchpriority', 'high');
  });

  test('tillitslinjen har de tre løftene og ingen omtaler', async ({ page }) => {
    await page.goto('/');
    await expect(hero(page).getByRole('listitem')).toHaveText(home.trust);
    await expect(page.locator('main')).not.toContainText(/uforpliktende|★|stjerner|anmeldelse/i);
  });

  test('hovedbildet har bare bestillingsknappen', async ({ page }) => {
    await page.goto('/');
    await expect(hero(page).getByRole('link')).toHaveText([frame.orderButton]);
  });

  test('den faste knappen synes på neste side', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: home.services.pricesLink }).click();
    await expect(page).toHaveURL(/\/tjenester$/);
    // The hidden state does not follow the customer to the next page.
    await expect(fixedOrder(page).locator('..')).toHaveCSS('opacity', '1');
  });

  test('axe finner ingen alvorlige brudd på forsiden', async ({ page }) => {
    // Sections that have not faded in yet are not measured by axe (Story 7.4).
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const results = await new AxeBuilder({ page }).analyze();
    expect(
      results.violations
        .filter((v) => v.impact === 'serious' || v.impact === 'critical')
        .map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`),
    ).toEqual([]);
  });
});

test.describe('PC 1440 × 900', () => {
  test.use({ viewport: DESKTOP });

  test('bare én fylt knapp, før og etter hovedbildet', async ({ page }) => {
    await page.goto('/');
    expect((await hero(page).boundingBox())!.height).toBeLessThanOrEqual(DESKTOP.height * 0.88 + 1);
    await expect(heroOrder(page)).toBeInViewport({ ratio: 1 });
    await expect(fixedOrder(page).locator('..')).toHaveCSS('opacity', '0');
    expect(await filledButtonsOnScreen(page)).toBe(1);

    await scrollPastHero(page);
    await expect(fixedOrder(page).locator('..')).toHaveCSS('opacity', '1');
    expect(await filledButtonsOnScreen(page)).toBe(1);
  });
});

test.describe('uten JavaScript', () => {
  test.use({ viewport: MOBILE, javaScriptEnabled: false });

  test('både knappen i hovedbildet og den faste knappen vises (FR-13)', async ({ page }) => {
    await page.goto('/');
    await expect(heroOrder(page)).toBeVisible();
    await expect(fixedOrder(page)).toBeVisible();
    await expect(fixedOrder(page).locator('..')).toHaveCSS('opacity', '1');
    // Those two and the one at the bottom of the page, and no more: the open menu panel
    // has no button of its own here.
    await expect(
      page.locator('a.button-primary:visible', { hasText: frame.orderButton }),
    ).toHaveCount(3);
  });
});

test.describe('når JavaScript-filene ikke lastes', () => {
  test.use({ viewport: MOBILE });

  test('den faste knappen kommer likevel etter noen sekunder (FR-13)', async ({ page }) => {
    await page.route('**/_next/static/**/*.js', (route) => route.abort());
    await page.goto('/');
    await expect(heroOrder(page)).toHaveAttribute('data-pending', '');
    await expect(fixedOrder(page).locator('..')).toHaveCSS('opacity', '1', { timeout: 8000 });
  });
});

test.describe('bare en stripe av knappen i hovedbildet synes', () => {
  test.use({ viewport: MOBILE });

  test('da vises den faste knappen', async ({ page }) => {
    await page.goto('/');
    await expect(fixedOrder(page).locator('..')).toHaveCSS('opacity', '0');
    // Scroll until only 5 px of the button are left under the top bar.
    await page.evaluate(() => {
      const { bottom } = document.querySelector('[data-hero-order]')!.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + bottom - 68 - 5, behavior: 'instant' });
    });
    await expect(fixedOrder(page).locator('..')).toHaveCSS('opacity', '1');
  });
});

// Story 6.2: the service rows and the example pictures.
const rows = (page: Page) => page.getByRole('region', { name: home.services.heading });
const examples = (page: Page) => page.getByRole('region', { name: home.examples.heading });
const row = (page: Page, slug: string) => rows(page).locator(`a[href="/tjenester/${slug}"]`);

for (const service of services) {
  test(`tjenesteraden «${service.name}» går til tjenestesiden`, async ({ page }) => {
    await page.goto('/');
    const link = row(page, service.slug);
    await expect(link.getByRole('heading', { level: 3 })).toHaveText(service.name);
    await expect(link).toContainText(service.summary);
    await link.click();
    await expect(page).toHaveURL(new RegExp(`/tjenester/${service.slug}$`));
    await expect(page.getByRole('heading', { level: 1, name: service.name })).toBeVisible();
  });
}

test('forsiden beskriver firmaet, uten priser', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText(home.services.about)).toBeVisible();
  const main = page.locator('main');
  await expect(main).not.toContainText(/\d\s?kr\b|kroner/i);
  await rows(page).getByRole('link', { name: home.services.pricesLink }).click();
  await expect(page).toHaveURL(/\/tjenester$/);
});

test('minst tre bilder med tjenestenavn, lastet sent', async ({ page }) => {
  await page.goto('/');
  const figures = examples(page).locator('figure');
  await expect(figures).toHaveCount(home.examples.items.length);
  expect(home.examples.items.length).toBeGreaterThanOrEqual(3);
  for (const [index, item] of home.examples.items.entries()) {
    const figure = figures.nth(index);
    const name = services.find((service) => service.slug === item.service)!.name;
    await expect(figure.locator('figcaption')).toHaveText(name);
    const image = figure.getByRole('img', { name: item.image.alt });
    await expect(image).toHaveAttribute('loading', 'lazy');
    await expect(image).toHaveAttribute('width', String(item.image.width));
  }
});

test('lenken til Galleriet går til /galleri', async ({ page }) => {
  await page.goto('/');
  await examples(page).getByRole('link', { name: home.examples.galleryLink }).click();
  await expect(page).toHaveURL(/\/galleri$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(content.gallery.title);
});

for (const { width, thumb, columns } of [
  { width: 320, thumb: [56, 56], columns: 1 },
  { width: 390, thumb: [72, 72], columns: 1 },
  { width: 899, thumb: [72, 72], columns: 1 },
  { width: 900, thumb: [112, 84], columns: 2 },
  { width: 1440, thumb: [112, 84], columns: 2 },
]) {
  test(`tjenesteradene ved ${width} px: bildestørrelse, kolonner og ingen vannrett scroll`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const lefts = new Set<number>();
    for (const service of services) {
      const link = row(page, service.slug);
      const image = (await link.locator('img').boundingBox())!;
      expect([Math.round(image.width), Math.round(image.height)]).toEqual(thumb);
      const box = (await link.boundingBox())!;
      lefts.add(Math.round(box.x));
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
    expect(lefts.size).toBe(columns);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBeLessThanOrEqual(0);
  });
}

for (const { motion, lift } of [
  { motion: 'no-preference', lift: -2 },
  { motion: 'reduce', lift: 0 },
] as const) {
  test(`pekeren over en rad: ny flate, og ${lift} px løft med motion «${motion}»`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: motion });
    await page.setViewportSize(DESKTOP);
    await page.goto('/');
    const link = row(page, services[0].slug);
    const look = () =>
      link.evaluate((element) => {
        const style = getComputedStyle(element);
        return {
          background: style.backgroundColor,
          lift: new DOMMatrix(style.transform === 'none' ? undefined : style.transform).m42,
        };
      });
    const before = await look();
    await link.hover();
    await expect.poll(async () => (await look()).lift).toBe(lift);
    await expect.poll(async () => (await look()).background).not.toBe(before.background);
  });
}

test('axe finner ingen alvorlige brudd på forsiden på PC', async ({ page }) => {
  await page.setViewportSize(DESKTOP);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const results = await new AxeBuilder({ page }).analyze();
  expect(
    results.violations
      .filter((v) => v.impact === 'serious' || v.impact === 'critical')
      .map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`),
  ).toEqual([]);
});

// Story 6.3: the figures, the mosaic, the steps and the band at the bottom.
const band = (page: Page) => page.getByRole('region', { name: home.closing.heading });

test('de tre store tallene og de tre stegene vises i rekkefølge', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('main dt')).toHaveText(home.numbers.map((number) => number.value));
  const steps = page.getByRole('region', { name: home.steps.heading });
  await expect(steps.getByRole('heading', { level: 3 })).toHaveText(
    home.steps.items.map((step) => step.title),
  );
  for (const [index, step] of home.steps.items.entries()) {
    const card = steps.getByRole('listitem').nth(index);
    await expect(card).toContainText(`0${index + 1}`);
    await expect(card).toContainText(step.text);
  }
});

for (const viewport of [MOBILE, DESKTOP]) {
  test(`nederst synes bare knappen i avslutningsbåndet, ${viewport.width} px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto('/');
    const button = band(page).getByRole('link', { name: frame.orderButton });
    await button.evaluate((element) =>
      element.scrollIntoView({ block: 'center', behavior: 'instant' }),
    );
    await expect(fixedOrder(page).locator('..')).toHaveCSS('opacity', '0');
    expect(await filledButtonsOnScreen(page)).toBe(1);
    await button.click();
    await expect(page).toHaveURL(/\/bestill$/);
  });
}

test('mosaikken har ett bredt og to små bilder på mobil', async ({ page }) => {
  await page.setViewportSize(MOBILE);
  await page.goto('/');
  const figures = examples(page).locator('figure');
  await expect(figures.nth(3)).toBeHidden();
  const [wide, left, right] = await Promise.all(
    [0, 1, 2].map(async (index) => (await figures.nth(index).boundingBox())!),
  );
  expect(wide.width).toBeGreaterThan(left.width * 1.9);
  expect(left.y).toBeGreaterThan(wide.y + wide.height - 1);
  expect(right.y).toBeCloseTo(left.y, 0);
});

test('mosaikken har ett stort og tre små bilder på PC', async ({ page }) => {
  await page.setViewportSize(DESKTOP);
  await page.goto('/');
  const figures = examples(page).locator('figure');
  const [big, ...small] = await Promise.all(
    [0, 1, 2, 3].map(async (index) => (await figures.nth(index).boundingBox())!),
  );
  for (const box of small) {
    expect(box.x).toBeGreaterThan(big.x + big.width - 1);
    expect(box.height).toBeLessThan(big.height / 1.8);
  }
});

// The lightest picture possible is a white one. The text is made invisible, and the
// lightest pixel left behind each piece of text is compared with its colour.
for (const viewport of [
  { width: 320, height: 640 },
  MOBILE,
  { width: 900, height: 700 },
  DESKTOP,
]) {
  test(`teksten har minst 4,5:1 mot et hvitt bilde, ${viewport.width} px`, async ({ page }) => {
    const white = await sharp({
      create: { width: 1600, height: 900, channels: 3, background: { r: 255, g: 255, b: 255 } },
    })
      .jpeg()
      .toBuffer();
    await page.route('**/_next/image**', (route) =>
      route.fulfill({ contentType: 'image/jpeg', body: white }),
    );
    await page.setViewportSize(viewport);
    await page.goto('/');
    await expect
      .poll(() =>
        hero(page)
          .locator('img')
          .first()
          .evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0),
      )
      .toBe(true);

    const texts = hero(page).locator('p, h1, li');
    const colors = await texts.evaluateAll((elements) =>
      elements.map((element) => getComputedStyle(element).color.match(/\d+/g)!.slice(0, 3)),
    );
    await page.addStyleTag({
      content:
        '[data-hero] p, [data-hero] h1, [data-hero] li { color: transparent !important; text-shadow: none !important; }' +
        '[data-hero] li::before { visibility: hidden; }',
    });
    const screenshot = await page.screenshot({ fullPage: true, scale: 'css' });

    for (const [index, element] of (await texts.all()).entries()) {
      const box = (await element.boundingBox())!;
      const pixels = await sharp(screenshot)
        .extract({
          left: Math.ceil(box.x),
          top: Math.ceil(box.y),
          width: Math.floor(box.width) - 1,
          height: Math.floor(box.height) - 1,
        })
        .removeAlpha()
        .raw()
        .toBuffer();
      let lightest = 0;
      for (let i = 0; i < pixels.length; i += 3) {
        lightest = Math.max(lightest, luminance([pixels[i], pixels[i + 1], pixels[i + 2]]));
      }
      const contrast = (luminance(colors[index].map(Number)) + 0.05) / (lightest + 0.05);
      expect(contrast, await element.innerText()).toBeGreaterThanOrEqual(4.5);
    }
  });
}

/** Relative luminance, as WCAG defines it. */
function luminance(rgb: number[]): number {
  const [r, g, b] = rgb.map((value) => {
    const part = value / 255;
    return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
