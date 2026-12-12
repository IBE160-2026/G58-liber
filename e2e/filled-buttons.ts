import type { Page } from '@playwright/test';

/**
 * How many filled buttons the customer can see on the screen right now. Opacity
 * counts: Playwright's own «visible» does not look at it.
 */
export const filledButtonsOnScreen = (page: Page) =>
  page.evaluate(
    () =>
      [...document.querySelectorAll('.button-primary')].filter((button) => {
        if (!button.checkVisibility({ opacityProperty: true, visibilityProperty: true })) {
          return false;
        }
        const box = button.getBoundingClientRect();
        // The top bar is 68 px: a button in the page that has scrolled under it is not seen.
        const top = button.closest('[data-order-dock]') ? 0 : 68;
        return box.bottom > top && box.top < window.innerHeight;
      }).length,
  );
