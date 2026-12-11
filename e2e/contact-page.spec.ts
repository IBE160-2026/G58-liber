import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import content from '../src/content/content.json';

const { contactPage } = content;

// Story 2.4: the contact page. The values are CONTACT_EMAIL and CONTACT_PHONE in .env.example.
const MAILTO = 'mailto:andreas@example.test';
const TEL = 'tel:+4740000000';

const mailLink = (page: Page) => page.locator(`main a[href="${MAILTO}"]`);
const phoneLink = (page: Page) => page.locator(`main a[href="${TEL}"]`);
const orderLink = (page: Page) =>
  page.locator('main').getByRole('link', { name: contactPage.orderLink });

async function expectNoSeriousAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );
  expect(serious.map(({ id, nodes }) => `${id}: ${nodes.map((n) => n.target).join(', ')}`)).toEqual(
    [],
  );
}

test('«Kontakt» i menyen åpner siden og er markert som gjeldende', async ({ page }) => {
  await page.goto('/');
  const menu = page.getByRole('navigation', { name: 'Hovedmeny' });
  await menu.getByRole('link', { name: 'Kontakt' }).click();
  await expect(page).toHaveURL(/\/kontakt$/);
  await expect(menu.getByRole('link', { name: 'Kontakt' })).toHaveAttribute('aria-current', 'page');
  await expect(menu.locator('[aria-current]')).toHaveCount(1);
  await expect(page).toHaveTitle(`${contactPage.title} · Dimmen Dronefoto`);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    contactPage.description,
  );
  await expect(page.getByRole('heading', { level: 1, name: contactPage.title })).toBeVisible();
  await expect(page.locator('h1')).toHaveCount(1);
});

test('siden har e-post, telefon, område og svartid', async ({ page }) => {
  const response = await page.goto('/kontakt');
  expect(response?.status()).toBe(200);
  const main = page.locator('main');
  await expect(main.getByText(contactPage.eyebrow, { exact: true })).toBeVisible();
  await expect(main.getByText(contactPage.lead, { exact: true })).toBeVisible();
  await expect(mailLink(page)).toHaveText('andreas@example.test');
  await expect(phoneLink(page)).toHaveText('+47 400 00 000');
  await expect(main.getByText(contactPage.area)).toBeVisible();
  await expect(main.getByText(contactPage.responseTime)).toBeVisible();
  await expect(page.locator('footer').locator(`a[href="${TEL}"]`)).toHaveText('+47 400 00 000');
});

test('lenken til bestillingen er uten fyll og virker', async ({ page }) => {
  await page.goto('/kontakt');
  await expect(orderLink(page)).toHaveClass(/button-ghost/);
  await expect(page.locator('main .button-primary')).toHaveCount(0);
  await expect(page.locator('.button-primary:visible')).toHaveText(['Bestill tjeneste']);
  await orderLink(page).click();
  await expect(page).toHaveURL(/\/bestill$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Bestill tjeneste' })).toBeVisible();
});

test('ingen kart, skript fra andre eller cookies', async ({ page, context, baseURL }) => {
  const origins = new Set<string>();
  page.on('request', (request) => origins.add(new URL(request.url()).origin));
  await page.goto('/kontakt');
  // Not 'networkidle': the prefetches of menu pages that are not built yet stay open.
  await page.waitForLoadState('load');
  await page.waitForTimeout(1000);
  expect([...origins]).toEqual([new URL(baseURL!).origin]);
  await expect(page.locator('iframe, embed, object')).toHaveCount(0);
  expect(await context.cookies()).toEqual([]);
});

test('axe finner ingen alvorlige brudd på /kontakt', async ({ page }) => {
  await page.goto('/kontakt');
  await expectNoSeriousAxeViolations(page);
});

for (const width of [320, 390]) {
  test.describe(`mobil ${width} px`, () => {
    test.use({ viewport: { width, height: 800 } });

    test('lenkene er minst 48 px høye, og ingenting går utenfor skjermen', async ({ page }) => {
      await page.goto('/kontakt');
      for (const link of [mailLink(page), phoneLink(page), orderLink(page)]) {
        await expect(link).toBeVisible();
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
}
