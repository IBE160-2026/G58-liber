import { expect, test, type Page } from '@playwright/test';

// Story 7.3: the propellers of the logo and the drone in the menu.
const DESKTOP = { width: 1280, height: 800 };

const logo = (page: Page) =>
  page.locator('header').getByRole('link', { name: 'Dimmen Dronefoto', exact: true });
const blade = (page: Page) => logo(page).locator('ellipse').first();
const menu = (page: Page) => page.getByRole('navigation', { name: 'Hovedmeny' });
const veil = (page: Page) => page.locator('[data-drone-veil]');

async function hold(page: Page, ms: number) {
  await logo(page).hover();
  await page.mouse.down();
  await page.waitForTimeout(ms);
}

test.describe('logoen', () => {
  test.use({ viewport: DESKTOP });

  test('propellene snurrer mens pekeren er over logoen', async ({ page }) => {
    await page.goto('/galleri');
    await expect(blade(page)).toHaveCSS('opacity', '0');
    await logo(page).hover();
    await expect(blade(page)).toHaveCSS('opacity', '0.65');
    await expect(blade(page)).not.toHaveCSS('animation-name', 'none');
    await page.mouse.move(600, 600);
    await expect(blade(page)).toHaveCSS('opacity', '0');
  });

  test('et kort trykk går til forsiden', async ({ page }) => {
    await page.goto('/galleri');
    await logo(page).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test('et trykk over 0,5 s snurrer bare, og Enter virker etterpå', async ({ page }) => {
    await page.goto('/galleri');
    await hold(page, 700);
    await expect(logo(page)).toHaveAttribute('data-held', '');
    await page.mouse.up();
    await page.waitForTimeout(500);
    await expect(veil(page)).toHaveCount(0);
    await expect(page).toHaveURL(/\/galleri$/);
    await expect(logo(page)).not.toHaveAttribute('data-held', '');

    await logo(page).press('Enter');
    await expect(page).toHaveURL(/\/$/);
  });

  test('langt trykk der musen går av og på logoen, åpner ikke siden', async ({ page }) => {
    await page.goto('/galleri');
    await hold(page, 700);
    await page.mouse.move(600, 600);
    await logo(page).hover();
    await page.mouse.up();
    await page.waitForTimeout(500);
    await expect(page).toHaveURL(/\/galleri$/);
  });

  test('slippes knappen utenfor logoen, stopper propellene', async ({ page }) => {
    await page.goto('/galleri');
    await hold(page, 100);
    await page.mouse.move(600, 600);
    await page.mouse.up();
    await expect(logo(page)).not.toHaveAttribute('data-pressed', '');
    await expect(blade(page)).toHaveCSS('opacity', '0');
  });

  test('et langt trykk med fingeren holder også når klikket kommer sent', async ({ page }) => {
    await page.goto('/galleri');
    const touch = { pointerType: 'touch', button: 0, bubbles: true };
    await logo(page).dispatchEvent('pointerdown', touch);
    await page.waitForTimeout(700);
    await logo(page).dispatchEvent('pointerup', touch);
    await logo(page).dispatchEvent('pointerout', touch);
    await page.waitForTimeout(100);
    await logo(page).dispatchEvent('click', { bubbles: true, cancelable: true });
    await page.waitForTimeout(500);
    await expect(page).toHaveURL(/\/galleri$/);
  });

  test('en avbrutt berøring stopper propellene, og lenkemenyen åpnes ikke', async ({ page }) => {
    await page.goto('/galleri');
    const touch = { pointerType: 'touch', button: 0, bubbles: true };
    await logo(page).dispatchEvent('pointerdown', touch);
    await expect(logo(page)).toHaveAttribute('data-pressed', '');
    await expect(blade(page)).toHaveCSS('opacity', '0.65');
    const allowed = await logo(page).evaluate((el) =>
      el.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true })),
    );
    expect(allowed).toBe(false);
    await logo(page).dispatchEvent('pointercancel', touch);
    await expect(logo(page)).not.toHaveAttribute('data-pressed', '');
    await expect(blade(page)).toHaveCSS('opacity', '0');
  });

  test('med «reduser bevegelse» snurrer ingenting, og et langt trykk åpner ikke siden', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/galleri');
    await hold(page, 700);
    await expect(blade(page)).toHaveCSS('opacity', '0');
    await expect(blade(page)).toHaveCSS('animation-name', 'none');
    const current = menu(page).getByRole('link', { name: 'Galleri', exact: true });
    await expect(current.locator('svg')).toBeVisible();
    // The drone is the mark: no line under the item as well.
    expect(await current.evaluate((link) => getComputedStyle(link, '::after').content)).toBe(
      'none',
    );
    await page.mouse.up();
    await page.waitForTimeout(500);
    await expect(page).toHaveURL(/\/galleri$/);
  });
});

test.describe('drone i menyen', () => {
  test('bare gjeldende side har en drone på 14 px, skjult for skjermlesere', async ({ page }) => {
    await page.setViewportSize(DESKTOP);
    await page.goto('/galleri');
    const drone = menu(page).locator('a svg');
    await expect(drone).toHaveCount(1);
    await expect(drone).toHaveAttribute('aria-hidden', 'true');
    expect((await drone.boundingBox())!.width).toBeCloseTo(14, 0);
    const current = menu(page).getByRole('link', { name: 'Galleri', exact: true });
    await expect(current).toHaveAttribute('aria-current', 'page');
    await expect(current.locator('svg')).toHaveCount(1);
  });

  test('en underside markerer seksjonen', async ({ page }) => {
    await page.setViewportSize(DESKTOP);
    await page.goto('/tjenester/boligfoto');
    await expect(menu(page).getByRole('link', { name: 'Tjenester' }).locator('svg')).toHaveCount(1);
    await expect(menu(page).locator('a svg')).toHaveCount(1);
  });

  test('menypunktene flytter seg ikke, og feltet er 68 px også ved 900 px', async ({ page }) => {
    await page.setViewportSize({ width: 900, height: 800 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const places = async () =>
      menu(page)
        .getByRole('link')
        .evaluateAll((links) => links.map((link) => Math.round(link.getBoundingClientRect().x)));
    await page.goto('/galleri');
    const onGallery = await places();
    expect((await page.locator('header').boundingBox())!.height).toBeCloseTo(68, 0);
    await page.goto('/kontakt');
    expect(await places()).toEqual(onGallery);
  });

  test('i mobilmenyen står dronen foran teksten og pilen til høyre', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/galleri');
    await page.getByRole('button', { name: 'Meny' }).click();
    const panel = page.getByRole('navigation', { name: 'Mobilmeny' });
    const current = panel.getByRole('link', { name: 'Galleri', exact: true });
    await expect(panel.locator('a svg')).toHaveCount(1);
    const row = (await current.boundingBox())!;
    const drone = (await current.locator('svg').boundingBox())!;
    const arrow = (await current.locator('span').boundingBox())!;
    expect(drone.x).toBeCloseTo(row.x, 0);
    expect(arrow.x + arrow.width).toBeCloseTo(row.x + row.width, 0);
  });
});
