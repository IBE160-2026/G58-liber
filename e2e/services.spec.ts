import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import content from '../src/content/content.json';

const { servicesPage, services } = content;

// The price list under «Tjenester» (the first part of Story 3.2).
const price = (priceNok: number) =>
  new RegExp(`^${String(priceNok).replace(/(\d)(?=(\d{3})+$)/, '$1\\s')}\\skr$`);

test('«Tjenester» i menyen viser alle tjenestene med pris', async ({ page }) => {
  await page.goto('/');
  const menu = page.getByRole('navigation', { name: 'Hovedmeny' });
  await menu.getByRole('link', { name: 'Tjenester' }).click();
  await expect(page).toHaveURL(/\/tjenester$/);
  await expect(menu.getByRole('link', { name: 'Tjenester' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await expect(page.getByRole('heading', { level: 1, name: servicesPage.title })).toBeVisible();

  const rows = page.locator('main li');
  await expect(rows).toHaveCount(services.length);
  for (const [index, service] of services.entries()) {
    await expect(rows.nth(index).getByRole('heading', { level: 2 })).toHaveText(service.name);
    await expect(rows.nth(index).locator('p')).toHaveText(price(service.priceNok));
  }
});

test('lenken ved en tjeneste åpner bestillingen med den valgt', async ({ page }) => {
  await page.goto('/tjenester');
  await page.locator('main').getByRole('link', { name: 'Bestill video' }).click();
  await expect(page).toHaveURL(/\/bestill\?service=video$/);
  await expect(page.locator('input[name="service"][value="video"]')).toBeChecked();
});

test.describe('mobil 320 px', () => {
  test.use({ viewport: { width: 320, height: 700 } });

  test('ingen vannrett scroll, store nok lenker og ingen alvorlige axe-brudd', async ({ page }) => {
    await page.goto('/tjenester');
    for (const link of await page.locator('main li a').all()) {
      expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(48);
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBeLessThanOrEqual(0);
    const results = await new AxeBuilder({ page }).analyze();
    expect(
      results.violations
        .filter((v) => v.impact === 'serious' || v.impact === 'critical')
        .map((v) => v.id),
    ).toEqual([]);
  });
});
