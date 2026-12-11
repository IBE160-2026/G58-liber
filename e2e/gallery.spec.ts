import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import content from '../src/content/content.json';

// Story 4.1: the gallery.
const { gallery, services } = content;

const figures = (page: Page) => page.locator('main figure');
const serviceName = (slug: string) => services.find((service) => service.slug === slug)!.name;

test('«Galleri» i menyen åpner siden med egen tittel og beskrivelse', async ({ page }) => {
  await page.goto('/');
  const menu = page.getByRole('navigation', { name: 'Hovedmeny' });
  await menu.getByRole('link', { name: 'Galleri' }).click();

  await expect(page).toHaveURL(/\/galleri$/);
  await expect(page).toHaveTitle(`${gallery.title} · Dimmen Dronefoto`);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    gallery.description,
  );
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(gallery.title);
  await expect(menu.getByRole('link', { name: 'Galleri' })).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('#bestill-tjeneste')).toHaveAttribute('href', '/bestill');
});

test('hvert bilde har tekst, tjenestenavn og kreditering, men ingen pris', async ({ page }) => {
  await page.goto('/galleri');
  await expect(figures(page)).toHaveCount(gallery.items.length);

  for (const [index, item] of gallery.items.entries()) {
    const figure = figures(page).nth(index);
    const image = figure.getByRole('img', { name: item.image.alt });
    // Only the first picture is loaded right away.
    await expect(image).toHaveAttribute('loading', index === 0 ? 'eager' : 'lazy');
    await expect(figure.getByRole('link', { name: item.image.alt })).toHaveAttribute(
      'href',
      item.image.src,
    );
    await expect(figure.locator('figcaption p')).toHaveText([item.text, gallery.credit]);
    await expect(
      figure.getByRole('link', { name: serviceName(item.service), exact: true }),
    ).toHaveAttribute('href', `/tjenester/${item.service}`);
  }
  await expect(page.locator('main')).not.toContainText(/\d\s?kr\b|kroner/i);
});

test('tjenestenavnet under et bilde går til riktig tjenesteside', async ({ page }) => {
  const item = gallery.items[1];
  await page.goto('/galleri');
  await figures(page)
    .nth(1)
    .getByRole('link', { name: serviceName(item.service) })
    .click();
  await expect(page).toHaveURL(new RegExp(`/tjenester/${item.service}$`));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(serviceName(item.service));
});

for (const { width, columns } of [
  { width: 320, columns: 1 },
  { width: 599, columns: 1 },
  { width: 600, columns: 2 },
  { width: 999, columns: 2 },
  { width: 1000, columns: 3 },
  { width: 1440, columns: 3 },
]) {
  test(`rutenettet ved ${width} px: ${columns} kolonner i 4:3, ingen vannrett scroll`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/galleri');
    const boxes = await figures(page)
      .locator('a:has(img)')
      .evaluateAll((links) => links.map((link) => link.getBoundingClientRect().toJSON()));

    expect(boxes.filter((box) => Math.abs(box.y - boxes[0].y) < 1)).toHaveLength(columns);
    expect(boxes[0].width / boxes[0].height).toBeCloseTo(4 / 3, 1);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBeLessThanOrEqual(0);
  });
}

test('ett bilde alene strekkes ikke over hele bredden', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 800 });
  await page.goto('/galleri');
  const grid = page.locator('main ul');
  await grid.evaluate((list) => {
    while (list.children.length > 1) list.lastElementChild!.remove();
  });
  const picture = (await grid.locator('li').boundingBox())!;
  expect(picture.width).toBeLessThan((await grid.boundingBox())!.width / 2);
});

test('bildet zoomes 4 % under pekeren, men ikke med redusert bevegelse', async ({ page }) => {
  const image = figures(page).first().locator('img');
  const scale = () => image.evaluate((element) => getComputedStyle(element).transform);

  await page.goto('/galleri');
  await image.hover();
  await expect.poll(scale).toBe('matrix(1.04, 0, 0, 1.04, 0, 0)');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await image.hover();
  expect(await scale()).toBe('none');
});

test.describe('uten JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('et trykk på et bilde åpner bildefilen', async ({ page }) => {
    const [first] = gallery.items;
    await page.goto('/galleri');
    await figures(page).first().getByRole('link', { name: first.image.alt }).click();
    await expect(page).toHaveURL(new RegExp(`${first.image.src}$`));
  });
});

test('ingen alvorlige axe-brudd på /galleri', async ({ page }) => {
  await page.goto('/galleri');
  const results = await new AxeBuilder({ page }).analyze();
  expect(
    results.violations
      .filter((v) => v.impact === 'serious' || v.impact === 'critical')
      .map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`),
  ).toEqual([]);
});
