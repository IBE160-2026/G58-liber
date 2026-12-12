import { expect, test, type Page } from '@playwright/test';

// Story 7.2: the drone transition between public pages. Which clicks get it is also
// tested in src/components/drone-link.test.ts.
const veil = (page: Page) => page.locator('[data-drone-veil]');
const menuLink = (page: Page, name: string) =>
  page.getByRole('navigation', { name: 'Hovedmeny' }).getByRole('link', { name });

type Recorded = { veilPhases: string[]; pushes: { after: number; phase: string | null }[] };

/** Notes every phase the veil has, and when and under what the address changes. */
async function record(page: Page) {
  await page.evaluate(() => {
    const log: Recorded = { veilPhases: [], pushes: [] };
    Object.assign(window, { log });
    const phase = () =>
      document.querySelector('[data-drone-veil]')?.getAttribute('data-drone-veil') ?? null;
    new MutationObserver(() => {
      const now = phase();
      if (now && log.veilPhases.at(-1) !== now) log.veilPhases.push(now);
    }).observe(document.body, { subtree: true, childList: true, attributes: true });
    let clicked = 0;
    window.addEventListener('click', () => (clicked = performance.now()), true);
    const push = history.pushState.bind(history);
    history.pushState = (...args) => {
      log.pushes.push({ after: performance.now() - clicked, phase: phase() });
      push(...args);
    };
  });
}

const recorded = (page: Page) => page.evaluate(() => (window as unknown as { log: Recorded }).log);

test('ingen overgang når en side åpnes', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(veil(page)).toHaveCount(0);
});

test('en intern lenke flyr dronen dit, bytter side etter 0,2 s og rydder opp', async ({ page }) => {
  await page.goto('/');
  await record(page);

  await menuLink(page, 'Galleri').click();
  await expect(veil(page)).toHaveAttribute('aria-hidden', 'true');
  await expect(page.locator('main')).toHaveAttribute('inert', '');
  await expect(page).toHaveURL(/\/galleri$/);
  await expect(veil(page)).toHaveCount(0, { timeout: 4000 });
  await expect(page.locator('main')).not.toHaveAttribute('inert', '');

  const log = await recorded(page);
  expect(log.veilPhases).toEqual(['leave', 'wait', 'arrive']);
  // The address changes once, under the veil, about 0.2 s after the click.
  expect(log.pushes).toHaveLength(1);
  expect(log.pushes[0].phase).not.toBeNull();
  expect(log.pushes[0].after).toBeGreaterThanOrEqual(190);
  expect(log.pushes[0].after).toBeLessThan(400);
});

test('fra bestillingen og tilbake til en offentlig side virker også', async ({ page }) => {
  await page.goto('/bestill');
  await menuLink(page, 'Galleri').click();
  await expect(page).toHaveURL(/\/galleri$/);
  await expect(veil(page)).toHaveCount(0, { timeout: 4000 });
  await expect(page.locator('main')).not.toHaveAttribute('inert', '');
});

test('Ctrl-klikk, gjeldende side og anker gir ingen overgang', async ({ page, context }) => {
  await page.goto('/galleri');
  await record(page);

  const newTab = context.waitForEvent('page');
  await menuLink(page, 'Kontakt').click({ modifiers: ['ControlOrMeta'] });
  await (await newTab).close();
  await expect(page).toHaveURL(/\/galleri$/);

  await menuLink(page, 'Galleri').click();
  await page.getByRole('link', { name: 'Hopp til innhold' }).press('Enter');
  await expect(page).toHaveURL(/#innhold$/);

  expect((await recorded(page)).veilPhases).toEqual([]);
});

test('med «reduser bevegelse» byttes siden uten overgang', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await record(page);
  await menuLink(page, 'Galleri').click();
  await expect(page).toHaveURL(/\/galleri$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  expect((await recorded(page)).veilPhases).toEqual([]);
});

test('tilbake i nettleseren viser bare slutten av animasjonen', async ({ page }) => {
  await page.goto('/');
  await menuLink(page, 'Galleri').click();
  await expect(page).toHaveURL(/\/galleri$/);
  await expect(veil(page)).toHaveCount(0, { timeout: 4000 });
  await record(page);

  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect.poll(async () => (await recorded(page)).veilPhases).toEqual(['arrive']);
  await expect(veil(page)).toHaveCount(0);
});

test('et tastetrykk fjerner sløret straks, og siden byttes likevel', async ({ page }) => {
  await page.goto('/');
  await record(page);
  await menuLink(page, 'Galleri').click();
  await expect(veil(page)).toHaveCount(1);
  await page.keyboard.press('Shift');
  await expect(veil(page)).toHaveCount(0, { timeout: 200 });
  await expect(page).toHaveURL(/\/galleri$/);
  await expect(page.locator('main')).not.toHaveAttribute('inert', '');
});

test('tilbake midt i flyturen stopper sidebyttet', async ({ page }) => {
  await page.goto('/');
  // An anchor first, so «back» stays on the same page.
  await page.getByRole('link', { name: 'Hopp til innhold' }).press('Enter');
  await expect(page).toHaveURL(/#innhold$/);

  await menuLink(page, 'Galleri').click();
  await expect(veil(page)).toHaveCount(1);
  await page.evaluate(() => history.back());
  await expect(veil(page)).toHaveCount(0, { timeout: 1000 });
  // The page change was due 0.2 s after the click.
  await page.waitForTimeout(600);
  await expect(page).toHaveURL(/\/$/);
});

test('sløret forsvinner etter 4 s selv om den nye siden aldri kommer', async ({ page }) => {
  // Next fetches the content of another page with the «rsc» header: never answer those.
  await page.route('**/*', (route) => {
    if (route.request().headers()['rsc']) return;
    return route.continue();
  });
  await page.goto('/');
  await menuLink(page, 'Galleri').click();
  const clicked = Date.now();
  await expect(veil(page)).toHaveCount(1);
  await expect(veil(page)).toHaveCount(0, { timeout: 6000 });
  expect(Date.now() - clicked).toBeGreaterThanOrEqual(3000);
});

test('overgangen lagrer ingenting i nettleseren', async ({ page, context }) => {
  await page.goto('/');
  await menuLink(page, 'Galleri').click();
  await expect(page).toHaveURL(/\/galleri$/);
  await expect(veil(page)).toHaveCount(0, { timeout: 4000 });
  expect(await context.cookies()).toEqual([]);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
});

test.describe('mobil', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('menyen lukkes, og overgangen går som vanlig', async ({ page }) => {
    await page.goto('/');
    const button = page.getByRole('button', { name: 'Meny' });
    await button.click();
    await record(page);
    await page
      .getByRole('navigation', { name: 'Mobilmeny' })
      .getByRole('link', { name: 'Galleri' })
      .click();
    await expect(page).toHaveURL(/\/galleri$/);
    await expect(veil(page)).toHaveCount(0, { timeout: 4000 });
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    expect((await recorded(page)).veilPhases).toEqual(['leave', 'wait', 'arrive']);
  });
});
