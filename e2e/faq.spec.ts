import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import content from '../src/content/content.json';

const { faq } = content;

// Story 2.3: questions and answers in the footer.
const section = (page: Page) => page.locator('#sporsmal-og-svar');
const item = (page: Page, index: number) => section(page).locator('details').nth(index);
const question = (page: Page, index: number) => item(page, index).locator('summary');
const answer = (page: Page, index: number) => item(page, index).getByText(faq.items[index].answer);

/** Opens and closes with Enter and Space; two items can be open at once. */
async function expectKeyboardToOpenAndClose(page: Page) {
  await expect(answer(page, 0)).toBeHidden();
  await question(page, 0).focus();
  await page.keyboard.press('Enter');
  await expect(answer(page, 0)).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(answer(page, 0)).toBeHidden();
  await page.keyboard.press('Space');
  await expect(answer(page, 0)).toBeVisible();

  await page.keyboard.press('Tab');
  await expect(question(page, 1)).toBeFocused();
  await page.keyboard.press('Space');
  await expect(answer(page, 1)).toBeVisible();
  await expect(answer(page, 0)).toBeVisible();
  await page.keyboard.press('Space');
  await expect(answer(page, 1)).toBeHidden();
}

test('alle spørsmålene vises lukket, med rader på minst 60 px og skillelinje', async ({ page }) => {
  await page.goto('/');
  await expect(section(page).getByRole('heading', { level: 2, name: faq.heading })).toBeVisible();
  await expect(section(page).locator('summary')).toHaveText(faq.items.map((i) => i.question));
  for (let index = 0; index < faq.items.length; index++) {
    await expect(item(page, index)).not.toHaveAttribute('open');
    expect((await question(page, index).boundingBox())!.height).toBeGreaterThanOrEqual(60);
    await expect(item(page, index)).toHaveCSS('border-top-width', '1px');
  }
});

test('tastaturet åpner og lukker, og spørsmålet får den tofargede fokusringen', async ({
  page,
}) => {
  await page.goto('/');
  await expectKeyboardToOpenAndClose(page);
  await expect(question(page, 1)).toHaveCSS('outline-style', 'solid');
  await expect(question(page, 1)).toHaveCSS('outline-width', '3px');
  await expect(question(page, 1)).not.toHaveCSS('box-shadow', 'none');
});

test('prissvaret har en lenke til prisene under Tjenester', async ({ page }) => {
  await page.goto('/');
  const index = faq.items.findIndex((i) => i.servicesLink);
  await question(page, index).click();
  await expect(answer(page, index)).toBeVisible();
  const results = await new AxeBuilder({ page }).include('#sporsmal-og-svar').analyze();
  expect(results.violations.map(({ id }) => id)).toEqual([]);

  await item(page, index).getByRole('link', { name: faq.items[index].servicesLink }).click();
  await expect(page).toHaveURL(/\/tjenester$/);
  await expect(
    page.getByRole('heading', { level: 1, name: content.servicesPage.title }),
  ).toBeVisible();
});

test('«+» roteres til «×» når svaret er åpent', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const icon = question(page, 0).locator('span');
  await expect(icon).toHaveCSS('transform', 'none');
  await question(page, 0).click();
  await expect(icon).not.toHaveCSS('transform', 'none');
});

test('med redusert bevegelse roteres ingenting, men tegnet blir «×»', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const icon = question(page, 0).locator('span');
  const glyph = () => icon.evaluate((el) => getComputedStyle(el, '::after').content);
  expect(await glyph()).toBe('"+"');
  await question(page, 0).click();
  await expect(icon).toHaveCSS('transform', 'none');
  expect(await glyph()).toBe('"×"');
});

test.describe('plassering', () => {
  const boxes = async (page: Page) => ({
    form: (await page.locator('#kontaktskjema').boundingBox())!,
    faq: (await section(page).boundingBox())!,
  });

  test('i høyre kolonne fra 900 px', async ({ page }) => {
    await page.setViewportSize({ width: 900, height: 800 });
    await page.goto('/');
    const { form, faq: list } = await boxes(page);
    expect(list.x).toBeGreaterThanOrEqual(form.x + form.width);
    expect(list.y).toBeCloseTo(form.y, 0);
  });

  test('under kontaktskjemaet på mobil, uten vannrett scroll ved 320 px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/');
    const { form, faq: list } = await boxes(page);
    expect(list.y).toBeGreaterThanOrEqual(form.y + form.height);
    for (const summary of await section(page).locator('summary').all()) await summary.click();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBeLessThanOrEqual(0);
  });
});

test.describe('uten JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('spørsmålene åpnes og lukkes med tastatur', async ({ page }) => {
    await page.goto('/');
    await expectKeyboardToOpenAndClose(page);
  });
});
