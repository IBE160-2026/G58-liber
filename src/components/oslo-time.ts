/**
 * «14:32»: the time of an ISO timestamp in Europe/Oslo, 24-hour with a colon.
 * Assembled by hand from `formatToParts`, not `toLocaleTimeString`, which can give
 * «14.32» depending on the browser's locale.
 */
export function formatOsloTime(iso: string): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Oslo',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(iso));
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '';
  return `${get('hour')}:${get('minute')}`;
}
