import path from 'node:path';
import { ESLint } from 'eslint';
import { describe, expect, it } from 'vitest';

// Proves the AD-2 layer rules in eslint.config.mjs (no-restricted-imports).
const eslint = new ESLint({ cwd: process.cwd() });

async function restrictedImportErrors(code: string, file: string): Promise<string[]> {
  const [result] = await eslint.lintText(code, { filePath: path.join(process.cwd(), file) });
  return result.messages
    .filter((message) => message.ruleId === 'no-restricted-imports')
    .map((message) => message.message);
}

const valueImport = (name: string, from: string) =>
  `import { ${name} } from '${from}';\nexport const used = ${name};\n`;

const COMPONENT = 'src/components/probe.tsx';
const PAGE = 'src/app/probe/page.tsx';
const CONTENT = 'src/content/probe.ts';

describe('ESLint layer rules (AD-2)', () => {
  it.each([
    // [file, imported name, module]
    [COMPONENT, 'getDb', '@/server/db/client'],
    [COMPONENT, 'getDb', '../server/db/client'],
    [COMPONENT, 'getDeps', '@/server/deps'],
    [COMPONENT, 'getEmailSender', '@/server/email'],
    [COMPONENT, 'getPublicContact', '@/server/config'],
    [COMPONENT, 'requireAdmin', '@/server/auth'],
    [COMPONENT, 'isSpam', '@/server/actions/spam'],
    [PAGE, 'getDb', '@/server/db/client'],
    [PAGE, 'getDb', '../../server/db/client'],
    [PAGE, 'getDeps', '@/server/deps'],
    [PAGE, 'getEmailSender', '@/server/email'],
    [PAGE, 'getEmailSender', '../../server/email'],
    [PAGE, 'getConfig', '@/server/config'],
    [PAGE, 'getConfig', '../../server/config'],
    [PAGE, 'createAuth', '@/server/auth/config'],
    [PAGE, 'createAuth', '../../server/auth/config'],
    [PAGE, 'notifyOwner', '@/server/services/notify'],
    [CONTENT, 'getDb', '@/server/db/client'],
    [CONTENT, 'fieldErrors', '../server/messages'],
  ])('%s may not import %s from %s', async (file, name, from) => {
    expect(await restrictedImportErrors(valueImport(name, from), file)).toHaveLength(1);
  });

  it.each([
    [COMPONENT, 'submitBooking', '@/server/actions/booking-actions'],
    [COMPONENT, 'submitBooking', '../server/actions/booking-actions'],
    [PAGE, 'requireAdmin', '@/server/auth'],
    [PAGE, 'requireAdmin', '../../server/auth'],
    [PAGE, 'getPublicContact', '@/server/config'],
    [PAGE, 'getPublicContact', '../../server/config'],
    [PAGE, 'getBookingCount', '@/server/services/admin'],
    [PAGE, 'adminTexts', '@/server/messages'],
    [PAGE, 'submitBooking', '@/server/actions/booking-actions'],
  ])('%s may import %s from %s', async (file, name, from) => {
    expect(await restrictedImportErrors(valueImport(name, from), file)).toEqual([]);
  });

  it.each([COMPONENT, PAGE, CONTENT])(
    '%s may use import type from anywhere in src/server',
    async (file) => {
      const code = "import type { Db } from '@/server/db/client';\nexport type Used = Db;\n";
      expect(await restrictedImportErrors(code, file)).toEqual([]);
    },
  );

  it('the real auth route passes', async () => {
    const code =
      "import { toNextJsHandler } from 'better-auth/next-js';\nimport { getAuth } from '@/server/auth';\nexport const { GET, POST } = toNextJsHandler((request) => getAuth().handler(request));\n";
    expect(await restrictedImportErrors(code, 'src/app/api/auth/[...all]/route.ts')).toEqual([]);
  });
});
