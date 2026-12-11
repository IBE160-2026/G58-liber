// Formatting shared by the pages and the e-mails.

/** «2000» -> «2 000». */
export function formatPriceNok(priceNok: number): string {
  return String(priceNok).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}
