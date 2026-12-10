import { describe, expect, it } from 'vitest';
import { isSpam } from './spam';

const now = 1_800_000_000_000;

describe('isSpam', () => {
  it('rejects a filled-in honeypot', () => {
    expect(
      isSpam(
        { website: 'https://spam.example', startedAt: String(now - 60_000) },
        { minMs: 3000, now },
      ),
    ).toBe(true);
  });

  it('rejects the honeypot even when the time check is off', () => {
    expect(isSpam({ website: 'x' }, { minMs: 0, now })).toBe(true);
  });

  it('rejects a form sent faster than SPAM_MIN_MS', () => {
    expect(isSpam({ website: '', startedAt: String(now - 1000) }, { minMs: 3000, now })).toBe(true);
  });

  it('rejects a startedAt that is not a number', () => {
    expect(isSpam({ startedAt: 'abc' }, { minMs: 3000, now })).toBe(true);
  });

  it('accepts a normal submission', () => {
    expect(isSpam({ website: '', startedAt: String(now - 3000) }, { minMs: 3000, now })).toBe(
      false,
    );
  });

  it('accepts a submission when the browser clock is ahead of the server clock', () => {
    expect(isSpam({ website: '', startedAt: String(now + 60_000) }, { minMs: 3000, now })).toBe(
      false,
    );
  });

  it('accepts a submission without JavaScript (no startedAt)', () => {
    expect(isSpam({ website: '' }, { minMs: 3000, now })).toBe(false);
  });

  it('skips the time check when SPAM_MIN_MS is 0 (Playwright)', () => {
    expect(isSpam({ website: '', startedAt: String(now) }, { minMs: 0, now })).toBe(false);
  });
});
