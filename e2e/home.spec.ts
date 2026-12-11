import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import sharp from 'sharp';
import content from '../src/content/content.json';

// Epic 6: the front page.
const { home, frame } = content;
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

  test('«Se tjenestene» går til Tjenester', async ({ page }) => {
    await page.goto('/');
    await hero(page).getByRole('link', { name: home.servicesButton }).click();
    await expect(page).toHaveURL(/\/tjenester$/);
    // The hidden state does not follow the customer to the next page.
    await expect(fixedOrder(page).locator('..')).toHaveCSS('opacity', '1');
  });

  test('axe finner ingen alvorlige brudd på forsiden', async ({ page }) => {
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
  });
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
