import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import content from '../src/content/content.json';

// Story 3.3: one page per service.
const { services, servicesPage, servicePage, facts, videoSpecs } = content;

const TECHNICAL = /4K|Mbps|Mini 4 Pro/;
const orderButton = (page: Page) => page.locator('#bestill-tjeneste');

async function expectNoHorizontalScroll(page: Page) {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    ),
  ).toBeLessThanOrEqual(0);
}

for (const service of services) {
  test.describe(service.name, () => {
    const path = `/tjenester/${service.slug}`;

    test('siden har navn, pris, bilder, fakta og veien videre', async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveTitle(`${service.name} · Dimmen Dronefoto`);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        'content',
        new RegExp(`^${service.name}: `),
      );
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(service.name);

      const section = page.getByRole('region', { name: service.name, exact: true });
      await expect(section.getByRole('listitem')).toHaveText([service.amount, facts.priceText]);
      await expect(section.getByText(servicesPage.priceNote)).toBeVisible();
      for (const image of service.images) {
        await expect(page.getByRole('img', { name: image.alt })).toBeAttached();
      }
      await expect(page.getByRole('region', { name: facts.heading })).toContainText(service.amount);

      const others = page.getByRole('navigation', { name: servicePage.otherServices });
      const otherServices = services.filter((other) => other.slug !== service.slug);
      for (const [index, other] of otherServices.entries()) {
        await expect(others.getByRole('listitem').nth(index).getByRole('link')).toHaveAttribute(
          'href',
          `/tjenester/${other.slug}`,
        );
      }
      await expect(others.getByRole('listitem')).toHaveCount(3);
      await expect(others.getByRole('link', { name: servicePage.backLink })).toHaveAttribute(
        'href',
        '/tjenester',
      );
    });

    test('den faste knappen og «Bestill <tjeneste>» velger tjenesten', async ({ page }) => {
      await page.goto(path);
      await orderButton(page).click();
      await expect(page).toHaveURL(new RegExp(`/bestill\\?service=${service.slug}$`));
      await expect(page.locator(`input[name="service"][value="${service.slug}"]`)).toBeChecked();

      await page.goto(path);
      await page
        .locator('main')
        .getByRole('link', { name: `Bestill ${service.name.toLowerCase()}`, exact: true })
        .click();
      await expect(page).toHaveURL(new RegExp(`/bestill\\?service=${service.slug}$`));
    });

    test('tekniske tall om dronen står bare på Video-siden', async ({ page }) => {
      await page.goto(path);
      const main = page.locator('main');
      if (service.slug === 'video') {
        await expect(page.getByRole('region', { name: videoSpecs.heading })).toContainText(
          videoSpecs.items[0].text,
        );
      } else {
        await expect(main).not.toContainText(TECHNICAL);
      }
    });

    test('ingen vannrett scroll ved 320 px', async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 700 });
      await page.goto(path);
      await expectNoHorizontalScroll(page);
    });
  });
}

test('«Les mer» på Tjenester går til tjenestesiden, og menyen viser hvor du er', async ({
  page,
}) => {
  await page.goto('/tjenester');
  await expect(page.locator('main')).not.toContainText(TECHNICAL);
  await page.getByRole('link', { name: 'Les mer om video' }).click();
  await expect(page).toHaveURL(/\/tjenester\/video$/);
  await expect(
    page.getByRole('navigation', { name: 'Hovedmeny' }).getByRole('link', { name: 'Tjenester' }),
  ).toHaveAttribute('aria-current', 'true');
});

test('på andre sider går «Bestill tjeneste» til bestillingen uten valg', async ({ page }) => {
  await page.goto('/tjenester/video');
  await expect(orderButton(page)).toHaveAttribute('href', '/bestill?service=video');
  // Moving on inside the site updates the button.
  await page.getByRole('link', { name: servicePage.backLink }).click();
  await expect(page).toHaveURL(/\/tjenester$/);
  await expect(orderButton(page)).toHaveAttribute('href', '/bestill');
  await orderButton(page).click();
  await expect(page.locator('input[name="service"][value="boligfoto"]')).toBeChecked();
});

test.describe('mobil', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('«Bestill tjeneste» i mobilmenyen velger også tjenesten', async ({ page }) => {
    await page.goto('/tjenester/video');
    await page.getByRole('button', { name: 'Meny' }).click();
    await page
      .getByRole('navigation', { name: 'Mobilmeny' })
      .getByRole('link', { name: 'Bestill tjeneste' })
      .click();
    await expect(page).toHaveURL(/\/bestill\?service=video$/);
  });
});

test.describe('uten JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('den faste knappen har tjenesten i adressen', async ({ page }) => {
    await page.goto('/tjenester/video');
    await expect(orderButton(page)).toHaveAttribute('href', '/bestill?service=video');
  });
});

test('en ukjent tjeneste gir 404-siden', async ({ page }) => {
  const response = await page.goto('/tjenester/droner');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(content.notFound.title);
  await expect(orderButton(page)).toHaveAttribute('href', '/bestill');
});

for (const slug of ['video', 'boligfoto']) {
  test(`ingen alvorlige axe-brudd på /tjenester/${slug}`, async ({ page }) => {
    await page.goto(`/tjenester/${slug}`);
    const results = await new AxeBuilder({ page }).analyze();
    expect(
      results.violations
        .filter((v) => v.impact === 'serious' || v.impact === 'critical')
        .map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`),
    ).toEqual([]);
  });
}
