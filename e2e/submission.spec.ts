import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import content from '../src/content/content.json';
import { filledButtonsOnScreen } from './filled-buttons';

// Story 6.4 (AR-27): the checks before submission, for every page in one place.
const SIZES = [
  { name: 'mobil', viewport: { width: 390, height: 844 } },
  { name: 'desktop', viewport: { width: 1440, height: 900 } },
];

const PUBLIC_PAGES = [
  '/',
  '/tjenester',
  ...content.services.map((service) => `/tjenester/${service.slug}`),
  '/galleri',
  '/om-oss',
  '/kontakt',
  '/personvern',
  '/bestill',
];

const CHECKED_PAGES = [...PUBLIC_PAGES, '/finnes-ikke', '/admin/logg-inn'];

const seriousViolations = async (page: Page) =>
  (await new AxeBuilder({ page }).analyze()).violations
    .filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')
    .map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target).join(', ')}`);

/** The buttons at the top of the page and at the bottom, once the page has settled. */
async function expectFilledButtons(page: Page, path: string) {
  // The order buttons inside the page are measured before the fixed one is shown.
  await expect(page.locator('[data-pending]')).toHaveCount(0);
  const isForm = path === '/bestill' || path === '/admin/logg-inn';
  if (isForm) await expect(page.locator('main .button-primary')).toHaveCount(1);

  for (const position of ['top', 'bottom']) {
    await page.evaluate((to) => {
      const top = to === 'top' ? 0 : document.documentElement.scrollHeight;
      window.scrollTo({ top, behavior: 'instant' });
    }, position);
    const message = `filled buttons at the ${position} of ${path}`;

    if (isForm) {
      // Only the button that sends the form, and it can be below the fold.
      await expect.poll(() => filledButtonsOnScreen(page), { message }).toBeLessThanOrEqual(1);
    } else {
      await expect.poll(() => filledButtonsOnScreen(page), { message }).toBe(1);
    }
  }
}

for (const { name, viewport } of SIZES) {
  test.describe(`${name} ${viewport.width} × ${viewport.height}`, () => {
    // Reduced motion shows every section at once, so axe sees the whole page.
    test.use({ viewport, contextOptions: { reducedMotion: 'reduce' } });

    for (const path of CHECKED_PAGES) {
      test(`${path}: ingen alvorlige axe-brudd, høyst én fylt knapp`, async ({ page }) => {
        const response = await page.goto(path);
        expect(response?.status()).toBe(path === '/finnes-ikke' ? 404 : 200);

        expect(await seriousViolations(page)).toEqual([]);
        await expectFilledButtons(page, path);
      });
    }
  });
}

test('/bestill har ingen «Bestill tjeneste»-knapp', async ({ page }) => {
  await page.goto('/bestill');
  await expect(page.locator('[data-order-dock]')).toHaveCount(0);
  await expect(page.locator('.button-primary')).toHaveText([content.booking.submitButton]);
});

test('hver offentlig side har sin egen tittel og beskrivelse', async ({ page }) => {
  const titles: string[] = [];
  const descriptions: string[] = [];

  for (const path of PUBLIC_PAGES) {
    await page.goto(path);
    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(title, `title of ${path}`).toBeTruthy();
    expect(description, `description of ${path}`).toBeTruthy();
    titles.push(title);
    descriptions.push(description ?? '');
  }

  const duplicates = (values: string[]) =>
    values.filter((value, index) => values.indexOf(value) !== index);
  expect(duplicates(titles)).toEqual([]);
  expect(duplicates(descriptions)).toEqual([]);
});
