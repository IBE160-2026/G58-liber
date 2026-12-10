import { describe, expect, it } from 'vitest';
import { formatOsloTime } from './oslo-time';

describe('formatOsloTime', () => {
  it('uses UTC+1 in winter, with a colon', () => {
    expect(formatOsloTime('2026-12-10T13:32:00.000Z')).toBe('14:32');
  });

  it('uses UTC+2 in summer and 24-hour time past midnight', () => {
    expect(formatOsloTime('2026-07-01T22:05:00.000Z')).toBe('00:05');
  });
});
