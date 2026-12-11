import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import content from '../src/content/content.json';

// Story 3.2: «Tjenester» with price and what is included.
const { servicesPage, services, facts } = content;

const price = (priceNok: number) =>
  new RegExp(`^${String(priceNok).replace(/(\d)(?=(\d{3})+$)/, '$1\\s')}\\skr$`);

async function expectNoSeriousAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  expect(
    results.violations
      .filter((v) => v.impact === 'serious' || v.impact === 'critical')
      .map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`),
  ).toEqual([]);
}

test('«Tjenester» i menyen viser de fire tjenestene med pris og innhold', async ({ page }) => {
  await page.goto('/');
  const menu = page.getByRole('navigation', { name: 'Hovedmeny' });
  await menu.getByRole('link', { name: 'Tjenester' }).click();
  await expect(page).toHaveURL(/\/tjenester$/);
  await expect(menu.getByRole('link', { name: 'Tjenester' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await expect(page).toHaveTitle(new RegExp(servicesPage.title));
  await expect(page.getByRole('heading', { level: 1, name: servicesPage.title })).toBeVisible();

  for (const service of services) {
    const section = page.getByRole('region', { name: service.name, exact: true });
    await expect(section.getByRole('heading', { level: 2 })).toHaveText(service.name);
    await expect(section.getByText(service.lead)).toBeVisible();
    await expect(section.getByRole('listitem')).toHaveText([service.amount, facts.priceText]);
    await expect(section.getByText(price(service.priceNok))).toBeVisible();
    await expect(section.getByText(servicesPage.priceNote)).toBeVisible();
    await expect(section.getByRole('img', { name: service.images[0].alt })).toBeVisible();
  }
  await expect(page.locator('main')).not.toContainText(/(inkl|eks)\. mva/i);
});

test('faktalisten har alt det kunden må vite', async ({ page }) => {
  await page.goto('/tjenester');
  const list = page.getByRole('region', { name: facts.heading });
  for (const text of [
    facts.priceText,
    facts.delivery,
    facts.rights,
    facts.area,
    facts.airspace,
    ...services.map((service) => `${service.name}: ${service.amount}`),
  ]) {
    await expect(list.getByText(text, { exact: true })).toBeVisible();
  }
});

test('«Bestill Video» åpner bestillingen med Video valgt', async ({ page }) => {
  await page.goto('/tjenester');
  await page.locator('main').getByRole('link', { name: 'Bestill Video' }).click();
  await expect(page).toHaveURL(/\/bestill\?service=video$/);
  await expect(page.locator('input[name="service"][value="video"]')).toBeChecked();
});

test('på PC står bildet annenhver gang til venstre og til høyre', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/tjenester');
  const sides: string[] = [];
  for (const service of services) {
    const section = page.locator(`#${service.slug}`);
    const image = (await section.getByRole('img').boundingBox())!;
    const heading = (await section.getByRole('heading').boundingBox())!;
    sides.push(image.x < heading.x ? 'venstre' : 'høyre');
  }
  expect(sides).toEqual(['venstre', 'høyre', 'venstre', 'høyre']);
});

test('et bilde som ikke lastes, beholder flaten og den alternative teksten', async ({ page }) => {
  await page.route('**/_next/image**', (route) => route.abort());
  await page.goto('/tjenester');
  const image = page.locator(`#${services[0].slug} img`);
  await expect(image).toHaveAttribute('alt', services[0].images[0].alt);
  // First make sure the picture really failed, or the rest proves nothing.
  await expect
    .poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth === 0))
    .toBe(true);
  const box = (await image.boundingBox())!;
  // The frame is still 4:3, and the cover with the alt text lies over the broken image.
  expect(box.width / box.height).toBeCloseTo(4 / 3, 1);
  expect(await image.evaluate((img) => getComputedStyle(img, '::after').position)).toBe('absolute');
});

test.describe('mobil 320 px', () => {
  test.use({ viewport: { width: 320, height: 700 } });

  test('ingen vannrett scroll, store nok lenker og ingen alvorlige axe-brudd', async ({ page }) => {
    await page.goto('/tjenester');
    for (const link of await page.locator('main a').all()) {
      expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(48);
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBeLessThanOrEqual(0);
    await expectNoSeriousAxeViolations(page);
  });
});
