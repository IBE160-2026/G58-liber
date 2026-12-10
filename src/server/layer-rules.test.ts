import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

// Checks the file-level rules of AD-2 / AR-5 / AR-6 that ESLint does not cover.
const serverDir = path.join(process.cwd(), 'src', 'server');

const NO_SERVER_ONLY = new Set(['db/schema.ts', 'auth/config.ts']);
const isActionsFile = (file: string) => /-actions\.ts$/.test(file);

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === 'migrations' ? [] : sourceFiles(full);
    return /\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name) ? [full] : [];
  });
}

const files = sourceFiles(serverDir).map((full) => ({
  file: path.relative(serverDir, full).split(path.sep).join('/'),
  text: readFileSync(full, 'utf8'),
}));

/** First statement, ignoring comments and blank lines. */
function firstStatement(text: string): string {
  return (
    text
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .split('\n')
      .map((line) => line.trim())
      .find((line) => line !== '' && !line.startsWith('//')) ?? ''
  );
}

describe('src/server file rules', () => {
  it('finds the server files', () => {
    expect(files.length).toBeGreaterThan(10);
  });

  it.each(files.filter(({ file }) => !NO_SERVER_ONLY.has(file) && !isActionsFile(file)))(
    "$file starts with import 'server-only'",
    ({ text }) => {
      expect(firstStatement(text)).toBe("import 'server-only';");
    },
  );

  it.each(files.filter(({ file }) => !isActionsFile(file)))(
    "$file has no 'use server'",
    ({ text }) => {
      expect(text).not.toMatch(/^\s*['"]use server['"]/m);
    },
  );

  it.each(files.filter(({ file }) => isActionsFile(file)))(
    "$file starts with 'use server'",
    ({ text }) => {
      expect(firstStatement(text)).toMatch(/^['"]use server['"];?$/);
    },
  );
});
