import { defineConfig } from 'drizzle-kit';

// Used by `npm run db:generate` only. Migrations are applied by `npm run db:migrate`
// (scripts/migrate.ts), which uses the same PGlite connection as the app.
export default defineConfig({
  dialect: 'postgresql',
  schema: './src/server/db/schema.ts',
  out: './src/server/db/migrations',
  casing: 'snake_case',
});
