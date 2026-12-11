import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { E2E_ADMIN } from './admin-user';

// Story 1.2: page frame, logo and the simple front page.
const MOBILE = { width: 390, height: 844 };
const DESKTOP = { width: 1440, height: 900 };
const MISSING = '/finnes-ikke';

const orderButton = (page: Page) => page.locator('#bestill-tjeneste');
const menuButton = (page: Page) => page.getByRole('button', { name: 'Meny' });

async function expectNoSeriousAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );
  expect(serious.map(({ id, nodes }) => `${id}: ${nodes.map((n) => n.target).join(', ')}`)).toEqual(
    [],
  );
}

async function expectNoHorizontalScroll(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
}

test.describe('mobil 390 × 844', () => {
  test.use({ viewport: MOBILE });

  test('FR-1: navn, setning og «Bestill tjeneste» synes uten å scrolle', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Dimmen Dronefoto/);
    await expect(page.getByRole('heading', { level: 1, name: 'Dimmen Dronefoto' })).toBeInViewport({
      ratio: 1,
    });
    await expect(
      page.getByText('Dimmen tar bildene med egen drone og sender dem til deg på e-post.'),
    ).toBeInViewport({ ratio: 1 });
    await expect(orderButton(page)).toBeInViewport({ ratio: 1 });
    await expect(orderButton(page)).toHaveText('Bestill tjeneste');
    await expect(orderButton(page)).toHaveAttribute('href', '/bestill');
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });

  test('hopp-lenkene er først i tabulatorrekkefølgen', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    await expect(page.locator(':focus')).toHaveText('Hopp til innhold');
    await page.keyboard.press('Enter');
    await expect(page.locator('main')).toBeFocused();

    await page.reload();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(page.locator(':focus')).toHaveText('Hopp til bestilling');
    await page.keyboard.press('Enter');
    await expect(orderButton(page)).toBeFocused();
  });

  test('mobilmenyen åpnes og lukkes med tastatur, og fokus går tilbake til knappen', async ({
    page,
  }) => {
    await page.goto('/');
    const button = menuButton(page);
    const panel = page.getByRole('navigation', { name: 'Mobilmeny' });
    // Closed after hydration.
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();

    const box = await button.boundingBox();
    expect(box?.width).toBeGreaterThanOrEqual(48);
    expect(box?.height).toBeGreaterThanOrEqual(48);

    await button.focus();
    await page.keyboard.press('Enter');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toBeVisible();
    for (const label of ['Forside', 'Tjenester', 'Galleri', 'Om', 'Kontakt']) {
      await expect(panel.getByRole('link', { name: label, exact: true })).toBeVisible();
    }
    await expect(panel.getByRole('link', { name: 'Forside' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await expect(panel.getByRole('link', { name: 'Bestill tjeneste' })).toBeVisible();
    // Only one filled order button while the panel is open.
    await expect(orderButton(page)).toBeHidden();

    await page.keyboard.press('Tab');
    await page.keyboard.press('Escape');
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();
    await expect(button).toBeFocused();

    await page.keyboard.press('Enter');
    await expect(panel).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(panel).toBeHidden();
    await expect(button).toBeFocused();
  });

  test('en lenke i mobilpanelet lukker panelet', async ({ page }) => {
    await page.goto('/');
    const button = menuButton(page);
    const panel = page.getByRole('navigation', { name: 'Mobilmeny' });
    await button.click();
    await expect(panel).toBeVisible();
    await panel.getByRole('link', { name: 'Forside' }).click();
    await expect(panel).toBeHidden();
    await expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  test('bestillingsknappen ligger fast nederst og dekker ikke elementet med fokus', async ({
    page,
  }) => {
    // No smooth scrolling, so the position can be measured right after scrolling.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const dock = orderButton(page);
    await expect(dock).toBeVisible();
    const dockBox = await dock.boundingBox();
    expect(dockBox!.y + dockBox!.height).toBeLessThanOrEqual(MOBILE.height);
    expect(dockBox!.width).toBeGreaterThan(MOBILE.width - 48);

    // Order button in the DOM between </main> and <footer>.
    const between = await page.evaluate(() => {
      const button = document.getElementById('bestill-tjeneste');
      const main = document.querySelector('main');
      const footer = document.querySelector('footer');
      if (!button || !main || !footer) return false;
      return (
        Boolean(main.compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING) &&
        Boolean(button.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING)
      );
    });
    expect(between).toBe(true);

    // Tab to the last link on the page and check that the dock does not cover it.
    const privacy = page.getByRole('link', { name: 'Personvernerklæring' });
    await privacy.focus();
    await page.evaluate(() => document.activeElement?.scrollIntoView({ block: 'end' }));
    const linkBox = await privacy.boundingBox();
    const dockAfter = await dock.boundingBox();
    expect(linkBox!.y + linkBox!.height).toBeLessThanOrEqual(dockAfter!.y);
  });

  test('bunnseksjonen har lenker, telefon og personvern uten plassholdere', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    const nav = footer.getByRole('navigation', { name: 'Alle sider' });
    for (const label of ['Forside', 'Tjenester', 'Galleri', 'Om', 'Kontakt']) {
      await expect(nav.getByRole('link', { name: label, exact: true })).toBeAttached();
    }
    await expect(footer.locator('a[href^="tel:"]')).toHaveAttribute('href', 'tel:+4740000000');
    await expect(footer.getByRole('link', { name: 'Personvernerklæring' })).toHaveAttribute(
      'href',
      '/personvern',
    );
    await expect(page.locator('a[href="#"], a[href="tel:"], a[href=""]')).toHaveCount(0);
  });

  test('axe finner ingen alvorlige brudd på forsiden og 404-siden', async ({ page }) => {
    await page.goto('/');
    await expectNoSeriousAxeViolations(page);
    await page.goto(MISSING);
    await expectNoSeriousAxeViolations(page);
  });
});

test.describe('uten JavaScript', () => {
  test.use({ viewport: MOBILE, javaScriptEnabled: false });

  test('mobilpanelet står åpent og alle lenkene kan nås', async ({ page }) => {
    await page.goto('/');
    const panel = page.getByRole('navigation', { name: 'Mobilmeny' });
    await expect(panel).toBeVisible();
    for (const label of ['Forside', 'Tjenester', 'Galleri', 'Om', 'Kontakt']) {
      await expect(panel.getByRole('link', { name: label, exact: true })).toBeVisible();
    }
    // Only one filled «Bestill tjeneste»: the panel's. The dock is hidden without JS.
    await expect(
      page.locator('a.button-primary:visible', { hasText: 'Bestill tjeneste' }),
    ).toHaveCount(1);
  });
});

test.describe('smal PC, 900 × 800', () => {
  test.use({ viewport: { width: 900, height: 800 } });

  test('toppfeltet er 68 px, og bestillingsknappen dekker ikke «Kontakt»', async ({ page }) => {
    await page.goto('/');
    expect((await page.locator('header').boundingBox())!.height).toBeCloseTo(68, 0);
    const kontakt = await page
      .getByRole('navigation', { name: 'Hovedmeny' })
      .getByRole('link', { name: 'Kontakt' })
      .boundingBox();
    const order = await orderButton(page).boundingBox();
    const overlaps =
      kontakt!.x < order!.x + order!.width &&
      order!.x < kontakt!.x + kontakt!.width &&
      kontakt!.y < order!.y + order!.height &&
      order!.y < kontakt!.y + kontakt!.height;
    expect(overlaps).toBe(false);
  });
});

test.describe('PC fra 900 px', () => {
  test.use({ viewport: DESKTOP });

  test('toppfeltet har logo, menyen og «Bestill tjeneste», 68 px høyt', async ({ page }) => {
    await page.goto('/');
    const header = page.locator('header');
    expect((await header.boundingBox())!.height).toBeCloseTo(68, 0);
    await expect(header.getByRole('link', { name: 'Dimmen Dronefoto', exact: true })).toBeVisible();
    const menu = page.getByRole('navigation', { name: 'Hovedmeny' });
    for (const label of ['Forside', 'Tjenester', 'Galleri', 'Om', 'Kontakt']) {
      await expect(menu.getByRole('link', { name: label, exact: true })).toBeVisible();
    }
    await expect(menu.getByRole('link', { name: 'Forside' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await expect(menuButton(page)).toBeHidden();

    // The order button sits in the top bar and stays there when the page scrolls.
    const button = orderButton(page);
    await expect(button).toBeVisible();
    expect((await button.boundingBox())!.y + 48).toBeLessThanOrEqual(68);
    await page.mouse.wheel(0, 2000);
    await expect(button).toBeInViewport({ ratio: 1 });
    expect((await button.boundingBox())!.y + 48).toBeLessThanOrEqual(68);
  });

  test('axe finner ingen alvorlige brudd på forsiden og 404-siden', async ({ page }) => {
    await page.goto('/');
    await expectNoSeriousAxeViolations(page);
    await page.goto(MISSING);
    await expectNoSeriousAxeViolations(page);
  });
});

test('rammen har landemerker, én h1 og lang="nb"', async ({ page }) => {
  for (const url of ['/', MISSING]) {
    await page.goto(url);
    await expect(page.locator('html')).toHaveAttribute('lang', 'nb');
    await expect(page.locator('header')).toHaveCount(1);
    await expect(page.locator('main')).toHaveCount(1);
    await expect(page.locator('footer')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveCount(1);
  }
});

test('404-siden har samme ramme, en kort melding og lenker til forsiden og bestilling', async ({
  page,
}) => {
  const response = await page.goto(MISSING);
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1, name: 'Fant ikke siden' })).toBeVisible();
  const main = page.locator('main');
  await expect(main.getByRole('link', { name: 'Til forsiden' })).toHaveAttribute('href', '/');
  await expect(main.getByRole('link', { name: 'Til bestillingen' })).toHaveAttribute(
    'href',
    '/bestill',
  );
  await expect(page.locator('header')).toBeVisible();
  await expect(page.locator('footer')).toBeAttached();
});

test('offentlige sider setter ingen cookies og bruker ikke localStorage eller sessionStorage', async ({
  page,
  context,
}) => {
  await page.addInitScript(() => {
    const used: string[] = [];
    (window as unknown as { __storageUsed: string[] }).__storageUsed = used;
    for (const name of ['localStorage', 'sessionStorage'] as const) {
      const real = window[name];
      Object.defineProperty(window, name, {
        get() {
          used.push(name);
          return real;
        },
      });
    }
  });
  for (const url of ['/', MISSING]) {
    await page.goto(url);
    await page.waitForLoadState('load');
    expect(
      await page.evaluate(() => (window as unknown as { __storageUsed: string[] }).__storageUsed),
    ).toEqual([]);
  }
  expect(await context.cookies()).toEqual([]);
});

test.describe('320 px og forstørrelse', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('ingen vannrett scroll på forsiden, 404-siden og med åpen meny', async ({ page }) => {
    await page.goto('/');
    await expectNoHorizontalScroll(page);
    await menuButton(page).click();
    await expectNoHorizontalScroll(page);
    await page.goto(MISSING);
    await expectNoHorizontalScroll(page);
  });
});

test('/admin har ikke den offentlige rammen eller bestillingsknappen', async ({ page }) => {
  const response = await page.request.post('/api/auth/sign-in/email', {
    data: { email: E2E_ADMIN.email, password: E2E_ADMIN.password },
  });
  expect(response.ok()).toBe(true);
  await page.goto('/admin');
  await expect(page).toHaveURL(/\/admin$/);
  await expect(page.locator('header')).toHaveCount(0);
  await expect(page.locator('footer')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Bestill tjeneste' })).toHaveCount(0);
});
