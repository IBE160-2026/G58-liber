import { expect, test, type Page } from '@playwright/test';

// Story 7.4: the soft scroll effects on the front page.
test.use({ viewport: { width: 390, height: 844 } });

const waiting = (page: Page) => page.locator('main > [data-reveal="waiting"]');
const lastSection = (page: Page) => page.locator('main > section').last();
const picture = (page: Page) => page.locator('[data-hero] [data-film]');

const scrollTo = (page: Page, top: number) =>
  page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), top);

test('seksjoner under skjermen tones inn første gang de synes', async ({ page }) => {
  await page.goto('/');
  await expect(waiting(page).first()).toHaveCSS('opacity', '0');
  const band = lastSection(page);
  await expect(band).toHaveAttribute('data-reveal', 'waiting');

  await band.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(band).toHaveAttribute('data-reveal', 'shown');
  await expect(band).toHaveCSS('opacity', '1');

  // Only the first time: it stays when scrolled away and back.
  await scrollTo(page, 0);
  await band.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(band).toHaveAttribute('data-reveal', 'shown');
  await expect(band).toHaveCSS('opacity', '1');
});

test('etter «tilbake» har kunden sett siden før, så ingenting skjules', async ({ page }) => {
  await page.goto('/');
  await expect(waiting(page).first()).toBeAttached();
  await scrollTo(page, 1500);
  // Clicked from the script, so the page is not scrolled to the link first.
  await page
    .getByRole('contentinfo')
    .getByRole('link', { name: 'Personvern' })
    .evaluate((link: HTMLElement) => link.click());
  await expect(page).toHaveURL(/\/personvern$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  // The browser scrolls softly back down, past the sections.
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(1400);
  await expect(picture(page)).toHaveAttribute('style', /--scroll-lag/);
  await expect(page.locator('main > [data-reveal]')).toHaveCount(0);
});

test('bestillingsknappen i avslutningsbåndet tones ikke, bare flyttes', async ({ page }) => {
  await page.goto('/');
  const band = lastSection(page);
  await expect(band).toHaveAttribute('data-reveal', 'waiting');
  // The fixed button hides as soon as this one is on screen (FR-13), so it must be visible.
  await expect(band).toHaveCSS('opacity', '1');
});

test('toppbildet henger litt etter siden', async ({ page }) => {
  await page.goto('/');
  await expect(waiting(page).first()).toBeAttached();
  await expect(picture(page)).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');

  await scrollTo(page, 400);
  await expect(picture(page)).not.toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
  // A fifth of what has left the screen: slower than the page, and no gap above.
  const [lag, passed] = await picture(page).evaluate((film) => [
    new DOMMatrix(getComputedStyle(film).transform).m42,
    -film.parentElement!.getBoundingClientRect().top,
  ]);
  expect(passed).toBeGreaterThan(0);
  expect(lag).toBeCloseTo(passed * 0.2, 0);
});

test('fokus i en skjult seksjon viser den straks', async ({ page }) => {
  await page.goto('/');
  const band = lastSection(page);
  await expect(band).toHaveAttribute('data-reveal', 'waiting');

  await band.getByRole('link').evaluate((link) => link.focus({ preventScroll: true }));
  await expect(band).not.toHaveAttribute('data-reveal');
  expect(await band.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
});

test.describe('redusert bevegelse', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('alt synes, ingenting flytter seg og ingen myk scrolling', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('main > [data-reveal]').first()).toBeAttached();
    await expect(lastSection(page)).toHaveCSS('opacity', '1');
    await expect(lastSection(page)).toHaveCSS('transform', 'none');
    await scrollTo(page, 400);
    await expect(picture(page)).toHaveCSS('transform', 'none');
    await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  });
});

test.describe('uten JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('alt synes', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-reveal]')).toHaveCount(0);
    await expect(lastSection(page)).toHaveCSS('opacity', '1');
  });
});
