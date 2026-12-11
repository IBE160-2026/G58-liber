import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import content from '../src/content/content.json';

const { privacy } = content;

// Story 2.1: the privacy statement on /personvern.
const TITLE = 'Slik behandles opplysningene dine';
// CONTACT_EMAIL in .env.example.
const MAILTO = 'mailto:andreas@example.test';

const mailLink = (page: Page) => page.locator(`main a[href="${MAILTO}"]`);

async function expectNoSeriousAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );
  expect(serious.map(({ id, nodes }) => `${id}: ${nodes.map((n) => n.target).join(', ')}`)).toEqual(
    [],
  );
}

async function expectPrivacyPage(page: Page) {
  await expect(page).toHaveURL(/\/personvern$/);
  await expect(page).toHaveTitle(`${TITLE} · Dimmen Dronefoto`);
  await expect(page.getByRole('heading', { level: 1, name: TITLE })).toBeVisible();
  await expect(page.locator('h1')).toHaveCount(1);
}

test('lenken i bunnseksjonen går til personvernerklæringen', async ({ page }) => {
  await page.goto('/');
  await page.locator('footer').getByRole('link', { name: 'Personvernerklæring' }).click();
  await expectPrivacyPage(page);
});

test('lenken ved bestillingsskjemaet åpner erklæringen i ny fane og beholder skjemaet', async ({
  page,
}) => {
  await page.goto('/bestill');
  const name = page.locator('main').getByLabel('Navn', { exact: true });
  await name.fill('Kari Nordmann');
  const popup = page.waitForEvent('popup');
  await page
    .locator('main')
    .getByRole('link', { name: 'Slik behandles opplysningene dine (åpnes i ny fane)' })
    .click();
  await expectPrivacyPage(await popup);
  await expect(page).toHaveURL(/\/bestill$/);
  await expect(name).toHaveValue('Kari Nordmann');
});

test('siden har seksjonene, lagringstiden og e-postlenken', async ({ page }) => {
  await page.goto('/personvern');
  await expectPrivacyPage(page);
  const main = page.locator('main');
  await expect(main.getByRole('heading', { level: 2 })).toHaveText([
    'Hva som samles inn',
    'Hva opplysningene brukes til',
    'Hvem som får dem',
    'Cookies og sporing',
    'Hvor lenge',
    'Kontakt om opplysningene dine',
  ]);
  await expect(main.getByText(privacy.eyebrow, { exact: true })).toBeVisible();
  await expect(main.getByText(privacy.lead, { exact: true })).toBeVisible();
  for (const paragraph of privacy.sections.flatMap((section) => section.paragraphs)) {
    await expect(main).toContainText(paragraph);
  }
  await expect(main).toContainText(privacy.contactText);
  await expect(main.getByText(privacy.storageTime)).toBeVisible();
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    privacy.description,
  );
  await expect(mailLink(page)).toHaveText('andreas@example.test');
  await expect(main).not.toContainText(/utkast/i);
});

test('siden står ikke i menyen', async ({ page }) => {
  await page.goto('/personvern');
  const menu = page.getByRole('navigation', { name: 'Hovedmeny' });
  await expect(menu.getByRole('link', { name: 'Forside' })).toBeVisible();
  // Neither the main menu nor the mobile panel (both in the header) links here.
  await expect(page.locator('header a[href="/personvern"]')).toHaveCount(0);
  await expect(menu.locator('[aria-current="page"]')).toHaveCount(0);
});

test('siden setter ingen cookies', async ({ page, context }) => {
  const response = await page.goto('/personvern');
  expect(response?.status()).toBe(200);
  expect(await response?.headerValue('set-cookie')).toBeNull();
  await page.waitForLoadState('load');
  expect(await context.cookies()).toEqual([]);
});

test('e-postlenken nås med tastatur og får den tofargede fokusringen', async ({ page }) => {
  await page.goto('/personvern');
  const link = mailLink(page);
  const isFocused = () => link.evaluate((el) => el === document.activeElement);
  for (let presses = 0; presses < 30 && !(await isFocused()); presses++) {
    await page.keyboard.press('Tab');
  }
  await expect(link).toBeFocused();
  // Light outline plus dark halo.
  await expect(link).toHaveCSS('outline-style', 'solid');
  await expect(link).toHaveCSS('outline-width', '3px');
  await expect(link).not.toHaveCSS('box-shadow', 'none');
});

test('axe finner ingen alvorlige brudd på /personvern', async ({ page }) => {
  await page.goto('/personvern');
  await expectNoSeriousAxeViolations(page);
});

test.describe('mobil 360 px', () => {
  test.use({ viewport: { width: 360, height: 740 } });

  test('ingen vannrett scroll, og innholdet kan leses', async ({ page }) => {
    await page.goto('/personvern');
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
    ).toBeLessThanOrEqual(0);
    await expect(page.getByRole('heading', { level: 1, name: TITLE })).toBeInViewport({
      ratio: 1,
    });
    await mailLink(page).scrollIntoViewIfNeeded();
    await expect(mailLink(page)).toBeInViewport({ ratio: 1 });
    expect((await mailLink(page).boundingBox())!.height).toBeGreaterThanOrEqual(48);
    await expectNoSeriousAxeViolations(page);
  });
});
