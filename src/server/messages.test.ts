import { describe, expect, it } from 'vitest';
import { formatDesiredDate, formatOsloDateTime, formatPriceNok, todayInOslo } from './messages';

describe('formatOsloDateTime', () => {
  it('uses UTC+1 in winter', () => {
    expect(formatOsloDateTime(new Date('2026-12-10T13:32:00Z'))).toBe('10.12.2026 kl. 14:32');
  });

  it('uses UTC+2 in summer', () => {
    expect(formatOsloDateTime(new Date('2026-07-01T22:05:00Z'))).toBe('02.07.2026 kl. 00:05');
  });
});

describe('formatDesiredDate', () => {
  it('turns YYYY-MM-DD into DD.MM.YYYY', () => {
    expect(formatDesiredDate('2026-12-24')).toBe('24.12.2026');
  });
});

describe('formatPriceNok', () => {
  it('groups thousands with a non-breaking space', () => {
    expect(formatPriceNok(2000)).toBe('2 000');
    expect(formatPriceNok(12000)).toBe('12 000');
    expect(formatPriceNok(500)).toBe('500');
  });
});

describe('todayInOslo', () => {
  it('uses the date in Europe/Oslo, not UTC', () => {
    // 10 December 2026 at 23:30 UTC is already 11 December in Oslo.
    expect(todayInOslo(new Date('2026-12-10T23:30:00Z'))).toBe('2026-12-11');
  });

  it('uses UTC+2 in summer', () => {
    expect(todayInOslo(new Date('2026-06-30T22:30:00Z'))).toBe('2026-07-01');
    expect(todayInOslo(new Date('2026-06-30T21:30:00Z'))).toBe('2026-06-30');
  });
});
