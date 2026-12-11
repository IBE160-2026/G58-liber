import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { content } from './index';

// Story 3.2, FR-29: a price is typed in content.json and nowhere else, so one change
// there changes it everywhere.
const SRC = path.join(process.cwd(), 'src');

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    const isSource = /\.(css|tsx?|json)$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name);
    return isSource && entry.name !== 'content.json' ? [full] : [];
  });
}

/** Ways a price could be typed: «2 000», «2000 kr», «2000,-» or `priceNok: 2000`. */
function priceAsText(priceNok: number): RegExp {
  const digits = String(priceNok);
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, '[ \\u00a0\\u202f.]');
  return new RegExp(
    `(?<!\\d)(?:${grouped}(?!\\d)|${digits}\\s*(?:kr\\b|,-|NOK)|priceNok\\s*[:=]\\s*${digits})`,
    'i',
  );
}

/** Comments may use a price as an example; they are never shown. */
const withoutComments = (code: string) =>
  code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

describe('prices', () => {
  it('stand only in content.json', () => {
    const patterns = [...new Set(content.services.map((s) => s.priceNok))].map(priceAsText);
    const offenders = sourceFiles(SRC).flatMap((file) => {
      const code = withoutComments(readFileSync(file, 'utf8'));
      return patterns
        .map((pattern) => pattern.exec(code))
        .filter((match) => match !== null)
        .map((match) => `${path.relative(process.cwd(), file)}: ${match[0]}`);
    });
    expect(offenders).toEqual([]);
  });

  it('would be found if someone typed one', () => {
    const pattern = priceAsText(2000);
    for (const text of ['2 000 kr', '2 000', '2000 kr', '2000,-', 'priceNok: 2000']) {
      expect(text).toMatch(pattern);
    }
    // The same digits meaning something else.
    for (const text of ['maxLength={2000}', 'default(20000)', '12 0000']) {
      expect(text).not.toMatch(pattern);
    }
  });
});
