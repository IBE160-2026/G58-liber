import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

// Layer rules (AD-2): imports only go down. Both `@/server/...` and relative paths
// into src/server are matched. Type-only imports are allowed (they never reach the browser).

/** Components may import only Server Functions (`src/server/actions/*-actions`). */
const componentsMayNotImport = {
  regex: '^(@/|(\\.\\./)+)server/(?!actions/[^/]+-actions$)',
  allowTypeImports: true,
  message: 'Components may import only Server Functions from src/server/actions/*-actions (AD-2).',
};

/**
 * Server Components in src/app may also import auth (requireAdmin, the Better Auth
 * handler), getPublicContact from config.ts, the readers in services/admin.ts and
 * the system texts in messages.ts.
 */
const appMayNotImport = {
  regex:
    '^(@/|(\\.\\./)+)server/(?!(actions/[^/]+-actions|auth|auth/index|config|services/admin|messages)$)',
  allowTypeImports: true,
  message:
    'Pages may import only Server Functions, @/server/auth, getPublicContact, services/admin and messages from src/server (AD-2).',
};

/** From config.ts, pages may import only getPublicContact (AD-7). */
const appConfigOnlyPublicContact = {
  regex: '^(@/|(\\.\\./)+)server/config$',
  allowImportNames: ['getPublicContact'],
  allowTypeImports: true,
  message: 'Pages may import only getPublicContact from src/server/config (AD-2, AD-7).',
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ['src/components/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [componentsMayNotImport] }],
    },
  },
  {
    files: ['src/app/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: [appMayNotImport, appConfigOnlyPublicContact] },
      ],
    },
  },
  {
    // Content is shared, read-only data: it must not depend on server code.
    files: ['src/content/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^(@/|(\\.\\./)+)server/',
              allowTypeImports: true,
              message: 'src/content may not import src/server (AD-2).',
            },
          ],
        },
      ],
    },
  },
  // Turns off ESLint rules that would fight Prettier. Must come last.
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    // Not our code:
    '_bmad/**',
    '.claude/**',
    '.docs/**',
    'playwright-report/**',
    'test-results/**',
    'data/**',
  ]),
]);

export default eslintConfig;
