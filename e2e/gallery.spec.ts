import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import content from '../src/content/content.json';

// Story 4.1: the gallery.
const { gallery, services } = content;

const figures = (page: Page) => page.locator('main ul figure');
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
    // With JavaScript the link is a button for the lightbox (Story 4.2), but it keeps its address.
    await expect(figure.locator(`a[href="${item.image.src}"]`)).toBeVisible();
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
    // Still a plain link: no button role and no lightbox label.
    const link = figures(page).first().getByRole('link', { name: first.image.alt });
    await expect(link).not.toHaveAttribute('role', /.*/);
    await expect(link).not.toHaveAttribute('aria-label', /.*/);
    await link.click();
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

// Story 4.2: the lightbox.
const { enlarge, close } = gallery;
const opener = (page: Page, index = 0) =>
  figures(page)
    .nth(index)
    .getByRole('button', { name: `${enlarge} ${gallery.items[index].image.alt}` });
const lightbox = (page: Page) => page.getByRole('dialog');

test.describe('lysboksen', () => {
  test('et trykk åpner bildet stort, med tekst, kreditering og «Lukk» i fokus', async ({
    page,
  }) => {
    const item = gallery.items[1];
    await page.goto('/galleri');
    // The picture becomes a button once JavaScript has run.
    await opener(page, 1).click();

    const dialog = lightbox(page);
    await expect(page).toHaveURL(/\/galleri$/);
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleName(item.text);
    await expect(dialog.getByRole('img', { name: item.image.alt })).toBeVisible();
    await expect(dialog.getByText(gallery.credit)).toBeVisible();
    await expect(dialog.getByRole('button', { name: close })).toBeFocused();
    // The page behind does not scroll.
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).toBe('hidden');
  });

  test('Esc lukker, og fokus er tilbake på bildet', async ({ page }) => {
    await page.goto('/galleri');
    await opener(page, 2).click();
    await expect(lightbox(page)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(lightbox(page)).toBeHidden();
    await expect(opener(page, 2)).toBeFocused();
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden');
  });

  test('«Lukk» og et trykk på bakgrunnen lukker også', async ({ page }) => {
    await page.goto('/galleri');
    await opener(page).click();
    await lightbox(page).getByRole('button', { name: close }).click();
    await expect(lightbox(page)).toBeHidden();
    await expect(opener(page)).toBeFocused();

    await opener(page).click();
    await expect(lightbox(page)).toBeVisible();
    // The top left corner is dark background, far from the picture and the button.
    await page.mouse.click(5, 300);
    await expect(lightbox(page)).toBeHidden();
    await expect(opener(page)).toBeFocused();

    // A tap on the picture itself keeps it open.
    await opener(page).click();
    await lightbox(page).getByRole('img').click();
    await expect(lightbox(page)).toBeVisible();
  });

  test('åpnes med Enter og med mellomrom fra tastaturet', async ({ page }) => {
    await page.goto('/galleri');
    for (const key of ['Enter', 'Space']) {
      await opener(page).focus();
      await page.keyboard.press(key);
      await expect(lightbox(page)).toBeVisible();
      await expect(lightbox(page).getByRole('button', { name: close })).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(lightbox(page)).toBeHidden();
      await expect(opener(page)).toBeFocused();
    }
    expect(page.url()).toMatch(/\/galleri$/);
  });

  test('«Lukk» er minst 44 px med en kant med 3:1 mot bakgrunnen og fokusringen', async ({
    page,
  }) => {
    await page.goto('/galleri');
    // Opened with the keyboard, so the focus ring shows.
    await expect(opener(page)).toBeVisible();
    await opener(page).focus();
    await page.keyboard.press('Enter');
    const closeButton = lightbox(page).getByRole('button', { name: close });
    const box = (await closeButton.boundingBox())!;
    expect(box.width).toBeGreaterThanOrEqual(44);
    expect(box.height).toBeGreaterThanOrEqual(44);
    const { border, background } = await closeButton.evaluate((button) => ({
      border: getComputedStyle(button).borderColor,
      background: getComputedStyle(button.closest('dialog')!).backgroundColor,
    }));
    expect(contrast(border, background)).toBeGreaterThanOrEqual(3);
    expect(await closeButton.evaluate((b) => getComputedStyle(b).outlineStyle)).toBe('solid');
  });

  for (const [width, height] of [
    [390, 844],
    [1440, 900],
  ]) {
    test(`bildet og teksten får plass ved ${width} × ${height} px`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto('/galleri');
      await opener(page).click();
      const dialog = lightbox(page);
      for (const locator of [
        dialog.getByRole('button', { name: close }),
        dialog.getByRole('img'),
        dialog.getByText(gallery.credit),
      ]) {
        const box = (await locator.boundingBox())!;
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.y).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
        expect(box.y + box.height).toBeLessThanOrEqual(height);
      }
    });
  }

  test('en telefon på siden: «Lukk» er i syne også når bildet og teksten er høyere enn skjermen', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 844, height: 390 });
    await page.goto('/galleri');
    await opener(page).click();
    const closeButton = lightbox(page).getByRole('button', { name: close });
    await expect(closeButton).toBeInViewport();
    // Scroll to the text at the bottom: «Lukk» follows.
    await lightbox(page).getByText(gallery.credit).scrollIntoViewIfNeeded();
    await expect(lightbox(page).getByText(gallery.credit)).toBeInViewport();
    await expect(closeButton).toBeInViewport();
    expect((await lightbox(page).getByRole('img').boundingBox())!.height).toBeGreaterThanOrEqual(
      200,
    );
  });

  test('ingen alvorlige axe-brudd med lysboksen åpen', async ({ page }) => {
    await page.goto('/galleri');
    await opener(page).click();
    await expect(lightbox(page)).toBeVisible();
    const results = await new AxeBuilder({ page }).analyze();
    expect(
      results.violations
        .filter((v) => v.impact === 'serious' || v.impact === 'critical')
        .map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`),
    ).toEqual([]);
  });

  test('et trykk med Ctrl åpner ikke lysboksen', async ({ page }) => {
    await page.goto('/galleri');
    const button = opener(page);
    await expect(button).toBeVisible();
    const newTab = page.context().waitForEvent('page');
    await button.click({ modifiers: ['Control'] });
    expect((await newTab).url()).toContain(gallery.items[0].image.src);
    await expect(lightbox(page)).toBeHidden();
  });
});

// Story 4.4: paging in the lightbox.
const { previous, next, of } = gallery;
const count = gallery.items.length;
const counter = (index: number) => `${index + 1} ${of} ${count}`;

async function expectShown(page: Page, index: number) {
  const item = gallery.items[index];
  const dialog = lightbox(page);
  await expect(dialog.getByText(counter(index), { exact: true })).toBeVisible();
  await expect(dialog).toHaveAccessibleName(item.text);
  await expect(dialog.getByRole('img', { name: item.image.alt })).toBeVisible();
}

/** A finger dragged from the middle of the picture, `dx` and `dy` pixels away. */
async function swipe(page: Page, dx: number, dy = 0) {
  const box = (await lightbox(page).getByRole('img').boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  const client = await page.context().newCDPSession(page);
  const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', points: object[]) =>
    client.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: points as { x: number; y: number }[],
    });
  await touch('touchStart', [{ x, y }]);
  await touch('touchMove', [{ x: x + dx / 2, y: y + dy / 2 }]);
  await touch('touchMove', [{ x: x + dx, y: y + dy }]);
  await touch('touchEnd', []);
  await client.detach();
}

test.describe('blaing i lysboksen', () => {
  const live = (page: Page) => lightbox(page).locator('[aria-live="polite"]');

  test('forrige og neste går rundt, leses opp og beholder fokus', async ({ page }) => {
    await page.goto('/galleri');
    await opener(page).click();
    await expectShown(page, 0);
    // Nothing is read on opening: the dialog has its own name.
    await expect(live(page)).toBeEmpty();

    const back = lightbox(page).getByRole('button', { name: previous });
    await back.click();
    await expectShown(page, count - 1);
    await expect(live(page)).toHaveText(`${counter(count - 1)}: ${gallery.items[count - 1].text}`);
    await expect(back).toBeFocused();

    const forward = lightbox(page).getByRole('button', { name: next });
    await forward.click();
    await forward.click();
    await expectShown(page, 1);
    await expect(live(page)).toHaveText(`${counter(1)}: ${gallery.items[1].text}`);
    await expect(forward).toBeFocused();

    // Focus still goes back to the picture that opened the lightbox.
    await page.keyboard.press('Escape');
    await expect(opener(page)).toBeFocused();
  });

  test('piltastene blar, men ikke sammen med Alt', async ({ page }) => {
    await page.goto('/galleri');
    await opener(page, 2).click();
    await page.keyboard.press('ArrowRight');
    await expectShown(page, 3);
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await expectShown(page, 1);
    await page.keyboard.press('Alt+ArrowRight');
    await expectShown(page, 1);
    await expect(lightbox(page).getByRole('button', { name: close })).toBeFocused();
  });

  test.describe('med fingeren', () => {
    test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

    test('et sveip til venstre gir neste bilde, til høyre forrige', async ({ page }) => {
      await page.goto('/galleri');
      await opener(page).click();
      await swipe(page, -120);
      await expectShown(page, 1);
      await swipe(page, 120);
      await swipe(page, 120);
      await expectShown(page, count - 1);
      // Too short, and mostly downwards: neither pages.
      await swipe(page, -30);
      await swipe(page, -60, 140);
      await expectShown(page, count - 1);
    });
  });

  for (const [width, height] of [
    [320, 700],
    [1440, 900],
  ]) {
    test(`knappene får plass på hver side av teksten ved ${width} × ${height} px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto('/galleri');
      await opener(page).click();
      const dialog = lightbox(page);
      const boxes = [];
      for (const locator of [
        dialog.getByRole('button', { name: previous }),
        dialog.getByText(gallery.credit),
        dialog.getByRole('button', { name: next }),
      ]) {
        boxes.push((await locator.boundingBox())!);
      }
      const [back, credit, forward] = boxes;
      for (const box of [back, forward]) {
        expect(box.width).toBeGreaterThanOrEqual(48);
        expect(box.height).toBeGreaterThanOrEqual(48);
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
        expect(box.y + box.height).toBeLessThanOrEqual(height);
      }
      expect(back.x + back.width).toBeLessThanOrEqual(credit.x);
      expect(forward.x).toBeGreaterThanOrEqual(credit.x + credit.width);
    });
  }
});

/** Contrast ratio of two `rgb(...)`/`rgba(...)` colours (WCAG). */
function contrast(a: string, b: string): number {
  const luminance = (color: string) => {
    const [r, g, bl] = (color.match(/[\d.]+/g) ?? []).slice(0, 3).map((v) => {
      const part = Number(v) / 255;
      return part <= 0.03928 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}
