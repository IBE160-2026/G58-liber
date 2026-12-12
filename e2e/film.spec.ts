import { expect, test, type Page } from '@playwright/test';
import content from '../src/content/content.json';

// Story 7.1: the house film at the top of the front page.
const { home } = content;

const hero = (page: Page) => page.locator('[data-hero]');
const slides = (page: Page) => page.locator('[data-film] > div');
const pause = (page: Page) => page.getByRole('button', { name: home.film.pauseLabel });

/** Which picture is on top, counted from 0. */
const onScreen = (page: Page) =>
  slides(page).evaluateAll((all) =>
    all.findIndex((slide) => slide.getAttribute('data-state') === 'current'),
  );

const zoomState = (page: Page) =>
  page
    .locator('[data-film] [data-state="current"] img')
    .evaluate((image) => getComputedStyle(image).animationPlayState);

/** Opens the front page with a clock the test controls, and starts the film. */
async function open(page: Page) {
  await page.clock.install();
  await page.goto('/');
  await page.clock.runFor(1600);
  await expect(pause(page)).toBeVisible();
  await expect(slides(page)).toHaveCount(4);
  await expect
    .poll(() =>
      slides(page)
        .locator('img')
        .evaluateAll((all) => all.every((image) => (image as HTMLImageElement).complete)),
    )
    .toBe(true);
}

test('bare det første bildet ligger i HTML-en fra serveren', async ({ request }) => {
  const html = await (await request.get('/')).text();
  expect(html).toContain('bilde-03.jpg');
  expect(html.match(/<img[^>]*fetchPriority="high"/gi)).toHaveLength(1);
  // The label is in the data for the client component, but there is no button yet.
  expect(html).not.toContain(`aria-label="${home.film.pauseLabel}"`);
});

test('de andre bildene legges til først 1,5 s etter at siden er lastet', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-12T10:00:00') });
  await page.clock.pauseAt(new Date('2026-12-12T11:00:00'));
  await page.goto('/');
  // The order button in the picture has been measured: the page runs its JavaScript.
  await expect(page.locator('[data-hero-order]')).not.toHaveAttribute('data-pending');
  await page.clock.runFor(1400);
  await expect(slides(page)).toHaveCount(1);
  await page.clock.runFor(200);
  await expect(slides(page)).toHaveCount(4);
});

test('fire bilder etter tur, hvert i 6 sekunder, og så rundt igjen', async ({ page }) => {
  await open(page);
  for (const expected of [0, 1, 2, 3, 0]) {
    await expect.poll(() => onScreen(page)).toBe(expected);
    const current = page.locator('[data-film] [data-state="current"] img');
    expect(await current.evaluate((image) => getComputedStyle(image).animationName)).toMatch(
      /film-zoom/,
    );
    // The one before stays whole underneath, so no background shows during the fade.
    if (await page.locator('[data-film] [data-state="under"]').count()) {
      await expect(page.locator('[data-film] [data-state="under"]')).toHaveCSS('opacity', '1');
    }
    await page.clock.runFor(6000);
  }
  await expect(hero(page)).not.toContainText(/video/i);
});

test('pauseknappen stopper og starter med tastatur', async ({ page }) => {
  await open(page);
  await expect(pause(page)).toHaveAttribute('aria-pressed', 'false');
  expect(await zoomState(page)).toBe('running');

  await pause(page).focus();
  await page.keyboard.press('Enter');
  await expect(pause(page)).toHaveAttribute('aria-pressed', 'true');
  expect(await zoomState(page)).toBe('paused');
  await page.clock.runFor(20_000);
  expect(await onScreen(page)).toBe(0);

  await page.keyboard.press('Space');
  await expect(pause(page)).toHaveAttribute('aria-pressed', 'false');
  await page.clock.runFor(6000);
  await expect.poll(() => onScreen(page)).toBe(1);
});

test('pauseknappen er først i hovedbildet, rund og 48 px', async ({ page }) => {
  await open(page);
  expect(await hero(page).evaluate((element) => element.firstElementChild!.tagName)).toBe('BUTTON');
  const box = (await pause(page).boundingBox())!;
  expect([box.width, box.height]).toEqual([48, 48]);
  await expect(pause(page)).toHaveCSS('border-radius', '9999px');
});

test('filmen står når fanen er skjult, og går videre når den vises', async ({ page }) => {
  await open(page);
  const setHidden = (hidden: boolean) =>
    page.evaluate((value) => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => value });
      document.dispatchEvent(new Event('visibilitychange'));
    }, hidden);

  await setHidden(true);
  await expect(page.locator('[data-film]')).toHaveAttribute('data-still', '');
  await page.clock.runFor(20_000);
  expect(await onScreen(page)).toBe(0);

  await setHidden(false);
  await expect(page.locator('[data-film]')).not.toHaveAttribute('data-still');
  await page.clock.runFor(6000);
  await expect.poll(() => onScreen(page)).toBe(1);

  // Paused by the customer: coming back to the tab does not start it.
  await pause(page).click();
  await setHidden(true);
  await setHidden(false);
  await page.clock.runFor(20_000);
  expect(await onScreen(page)).toBe(1);
});

test('redusert bevegelse slått på underveis stopper filmen, og av starter den igjen', async ({
  page,
}) => {
  await open(page);
  await page.clock.runFor(6000);
  await expect.poll(() => onScreen(page)).toBe(1);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(pause(page)).toHaveCount(0);
  await expect(slides(page)).toHaveCount(1);
  await expect(slides(page).locator('img')).toHaveCSS('animation-name', 'none');

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.clock.runFor(1600);
  await expect(pause(page)).toBeVisible();
  await expect(slides(page)).toHaveCount(4);
});

test('et bilde som ikke kan lastes, hoppes over', async ({ page }) => {
  await page.route(/_next\/image.*bilde-16/, (route) => route.abort());
  await open(page);
  await page.clock.runFor(6000);
  await expect.poll(() => onScreen(page)).toBe(2);
});

test('et tregt bilde venter filmen på', async ({ page }) => {
  let release = () => {};
  const held = new Promise<void>((done) => (release = done));
  await page.route(/_next\/image.*bilde-16/, async (route) => {
    await held;
    await route.continue();
  });
  await page.clock.install();
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('load');
  await page.clock.runFor(1600);
  await expect(pause(page)).toBeVisible();
  await page.clock.runFor(12_000);
  expect(await onScreen(page)).toBe(0);

  release();
  await expect
    .poll(async () => {
      await page.clock.runFor(6000);
      return onScreen(page);
    })
    .toBeGreaterThan(0);
});

for (const viewport of [
  { width: 320, height: 640 },
  { width: 1440, height: 900 },
]) {
  test(`pauseknappen dekker ingen tekst og gir ingen vannrett scroll, ${viewport.width} px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await open(page);
    const button = (await pause(page).boundingBox())!;
    for (const text of await hero(page).locator('p, h1, li, a').all()) {
      const box = (await text.boundingBox())!;
      const apart =
        box.y >= button.y + button.height ||
        box.y + box.height <= button.y ||
        box.x >= button.x + button.width ||
        box.x + box.width <= button.x;
      expect(apart, await text.innerText()).toBe(true);
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBeLessThanOrEqual(0);
  });
}

test.describe('redusert bevegelse', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('bare det første bildet, uten zoom og pauseknapp', async ({ page }) => {
    await page.clock.install();
    await page.goto('/');
    await page.clock.runFor(10_000);
    await expect(slides(page)).toHaveCount(1);
    await expect(pause(page)).toHaveCount(0);
    await expect(slides(page).locator('img')).toHaveCSS('animation-name', 'none');
  });
});

test.describe('uten JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('bare det første bildet, uten pauseknapp', async ({ page }) => {
    await page.goto('/');
    await expect(slides(page)).toHaveCount(1);
    await expect(hero(page).getByRole('img', { name: home.image.alt })).toBeVisible();
    await expect(hero(page).getByRole('button')).toHaveCount(0);
  });
});
