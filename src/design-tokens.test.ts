import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

// Story 1.2: colours live only in src/app/tokens.css; components use the variables.
const SRC = path.join(process.cwd(), 'src');
const TOKENS = path.join(SRC, 'app', 'tokens.css');
const RAW_COLOR = /#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(/gi;

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.(css|tsx?)$/.test(entry.name) && !entry.name.endsWith('.test.ts') ? [full] : [];
  });
}

describe('design tokens', () => {
  it('only tokens.css contains raw colour values', () => {
    const offenders = sourceFiles(SRC)
      .filter((file) => file !== TOKENS)
      .flatMap((file) =>
        [...readFileSync(file, 'utf8').matchAll(RAW_COLOR)].map(
          (match) => `${path.relative(process.cwd(), file)}: ${match[0]}`,
        ),
      );
    expect(offenders).toEqual([]);
  });

  it('tokens.css has every colour token from DESIGN.md', () => {
    const tokens = readFileSync(TOKENS, 'utf8');
    for (const name of [
      'background',
      'alt',
      'surface',
      'surface-hover',
      'footer',
      'text',
      'muted',
      'accent',
      'button',
      'on-button',
      'field-border',
      'line',
      'error',
      'placeholder',
      'top-bar',
      'overlay',
    ]) {
      expect(tokens).toMatch(new RegExp(`--color-${name}: #[0-9a-f]{6,8};`));
    }
  });

  it('globals.css imports tokens.css and uses no web fonts', () => {
    const globals = readFileSync(path.join(SRC, 'app', 'globals.css'), 'utf8');
    expect(globals).toContain("@import './tokens.css';");
    const all = sourceFiles(SRC).map((file) => readFileSync(file, 'utf8'));
    expect(all.some((code) => /@font-face|next\/font|fonts\.googleapis/.test(code))).toBe(false);
  });
});
