import { expect, test, type Page } from '@playwright/test';

// Story 7.5: the landing lights around «Bestill tjeneste».
const lights = (page: Page) => page.locator('[data-landing-lights]');
const fixedButton = (page: Page) => page.locator('[data-order-dock] a');

type Seen = { hidden: string | null; animation: string; z: string; veil: boolean; path: string };

/** Notes what the lights looked like when they came on. */
async function record(page: Page) {
  await page.evaluate(() => {
    const seen: Seen[] = [];
    Object.assign(window, { seen });
    new MutationObserver((changes) => {
      for (const node of changes.flatMap((change) => [...change.addedNodes])) {
        if (!(node instanceof HTMLElement) || !node.hasAttribute('data-landing-lights')) continue;
        const style = getComputedStyle(node);
        seen.push({
          hidden: node.getAttribute('aria-hidden'),
          animation: style.animationName,
          z: style.zIndex,
          veil: document.querySelector('[data-drone-veil]') !== null,
          path: window.location.pathname,
        });
      }
    }).observe(document.body, { subtree: true, childList: true });
  });
}

const seen = (page: Page) => page.evaluate(() => (window as unknown as { seen: Seen[] }).seen);

/** Next fetches another page with the «rsc» header: without an answer, the page stays. */
async function stayOnThePage(page: Page) {
  await page.route('**/*', (route) => {
    if (route.request().headers()['rsc']) return;
    return route.continue();
  });
}

test('lysene tennes over sløret før siden byttes, og er slukket på /bestill', async ({ page }) => {
  await page.goto('/galleri');
  await record(page);
  await fixedButton(page).click();
  await expect(page).toHaveURL(/\/bestill$/);
  await expect(lights(page)).toHaveCount(0, { timeout: 1500 });

  const [first, ...rest] = await seen(page);
  expect(rest).toEqual([]);
  expect(first.hidden).toBe('true');
  expect(first.path).toBe('/galleri');
  expect(Number(first.z)).toBeGreaterThan(200);
  expect(first.animation).not.toBe('none');

  await page.goBack();
  await expect(page).toHaveURL(/\/galleri$/);
  await expect(lights(page)).toHaveCount(0);
});

test('lysene ligger rundt knappen og slukkes når siden hentes fra hurtigbufferen', async ({
  page,
}) => {
  await stayOnThePage(page);
  await page.goto('/galleri');
  const button = (await fixedButton(page).boundingBox())!;
  await fixedButton(page).click();
  const box = (await lights(page).boundingBox())!;
  expect(box.x).toBeCloseTo(button.x - 8, 0);
  expect(box.y).toBeCloseTo(button.y - 8, 0);
  expect(box.width).toBeCloseTo(button.width + 16, 0);

  // The ordinary `pageshow` after a slow first load leaves them on.
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow')));
  await expect(lights(page)).toHaveCount(1);
  await page.evaluate(() =>
    window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })),
  );
  await expect(lights(page)).toHaveCount(0);
});

test('lysene slukkes når kunden går tilbake mens de er tent', async ({ page }) => {
  await stayOnThePage(page);
  await page.goto('/galleri');
  await fixedButton(page).click();
  await expect(lights(page)).toHaveCount(1);
  await page.evaluate(() => window.dispatchEvent(new PopStateEvent('popstate')));
  await expect(lights(page)).toHaveCount(0);
});

test('mens dronen flyr, synes lysene i ca. 0,4 s', async ({ page }) => {
  await page.goto('/galleri');
  await page.evaluate(() => {
    let on = 0;
    new MutationObserver(() => {
      const lit = document.querySelector('[data-landing-lights]') !== null;
      if (lit && !on) on = performance.now();
      else if (!lit && on) Object.assign(window, { litFor: performance.now() - on });
    }).observe(document.body, { subtree: true, childList: true });
  });
  await fixedButton(page).click();
  await expect(page).toHaveURL(/\/bestill$/);
  await expect(lights(page)).toHaveCount(0, { timeout: 1500 });
  const litFor = await page.evaluate(() => (window as unknown as { litFor: number }).litFor);
  expect(litFor).toBeGreaterThanOrEqual(350);
});

test('lysene slukkes etter 4 s selv om siden aldri byttes', async ({ page }) => {
  await stayOnThePage(page);
  await page.goto('/galleri');
  await fixedButton(page).click();
  await expect(lights(page)).toHaveCount(1);
  await expect(lights(page)).toHaveCount(0, { timeout: 6000 });
});

test('Ctrl-klikk, høyreklikk og midtklikk tenner ingen lys', async ({ page, context }) => {
  await page.goto('/galleri');
  await record(page);
  const newTab = context.waitForEvent('page');
  await fixedButton(page).click({ modifiers: ['ControlOrMeta'] });
  await (await newTab).close();
  await fixedButton(page).click({ button: 'right' });
  const middleTab = context.waitForEvent('page');
  await fixedButton(page).click({ button: 'middle' });
  await (await middleTab).close();
  expect(await seen(page)).toEqual([]);
});

test('med «reduser bevegelse» tennes lysene uten overgang', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/galleri');
  await record(page);
  await fixedButton(page).click();
  await expect(page).toHaveURL(/\/bestill$/);
  await expect(lights(page)).toHaveCount(0, { timeout: 1500 });
  expect((await seen(page)).map((light) => light.animation)).toEqual(['none']);
});

test('knappen i toppbildet tenner lys', async ({ page }) => {
  await page.goto('/');
  await record(page);
  await page.locator('[data-hero-order]').click();
  await expect(page).toHaveURL(/\/bestill$/);
  expect(await seen(page)).toHaveLength(1);
});

test.describe('mobil', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('knappen i mobilmenyen tenner lys, også når menyen lukkes', async ({ page }) => {
    await page.goto('/galleri');
    await page.getByRole('button', { name: 'Meny' }).click();
    await record(page);
    await page
      .getByRole('navigation', { name: 'Mobilmeny' })
      .getByRole('link', { name: 'Bestill tjeneste' })
      .click();
    await expect(page).toHaveURL(/\/bestill$/);
    await expect(lights(page)).toHaveCount(0);
    expect(await seen(page)).toHaveLength(1);
  });
});
