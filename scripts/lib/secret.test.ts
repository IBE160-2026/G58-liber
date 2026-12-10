import { describe, expect, it } from 'vitest';
import { withSecret } from './secret';

const secret = 'x'.repeat(43);

describe('withSecret', () => {
  it('fills in an empty BETTER_AUTH_SECRET', () => {
    expect(withSecret('A=1\nBETTER_AUTH_SECRET=\nB=2\n', () => secret)).toBe(
      `A=1\nBETTER_AUTH_SECRET=${secret}\nB=2\n`,
    );
  });

  it('adds the line when it is missing', () => {
    expect(withSecret('A=1\n', () => secret)).toBe(`A=1\nBETTER_AUTH_SECRET=${secret}\n`);
  });

  it('replaces a secret shorter than 32 characters', () => {
    expect(withSecret('BETTER_AUTH_SECRET=short\n', () => secret)).toBe(
      `BETTER_AUTH_SECRET=${secret}\n`,
    );
  });

  it('keeps a secret that is long enough', () => {
    expect(withSecret(`BETTER_AUTH_SECRET=${'y'.repeat(32)}\n`, () => secret)).toBeNull();
  });
});
