import { eq } from 'drizzle-orm';
import { getAuth } from '@/server/auth/config';
import { getConfig } from '@/server/config';
import { getDb, migrate } from '@/server/db/client';
import { user } from '@/server/db/schema';

// Tasks shared by the scripts. Run them only while the dev server is stopped (AD-3).

export async function runMigrations(): Promise<void> {
  await migrate(getDb());
  console.log(`Migrasjonene er kjørt (${getConfig().DATA_DIR}).`);
}

/** Creates the admin from ADMIN_EMAIL and ADMIN_PASSWORD, unless the user exists. */
export async function ensureAdmin(): Promise<void> {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = getConfig();
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error('ADMIN_EMAIL og ADMIN_PASSWORD må stå i .env (se .env.example).');
  }

  const [existing] = await getDb()
    .select({ id: user.id, role: user.role })
    .from(user)
    .where(eq(user.email, ADMIN_EMAIL.toLowerCase()));
  if (existing) {
    if (existing.role !== 'admin') {
      throw new Error(
        `Brukeren ${ADMIN_EMAIL} finnes allerede, men har ikke rollen admin. Bruk en annen ADMIN_EMAIL, eller slett ${getConfig().DATA_DIR} og kjør npm run setup på nytt.`,
      );
    }
    console.log('Admin finnes allerede.');
    return;
  }

  await getAuth().api.createUser({
    body: { email: ADMIN_EMAIL, password: ADMIN_PASSWORD, name: 'Admin', role: 'admin' },
  });
  console.log('Admin er laget.');
}
