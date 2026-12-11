import type { Metadata } from 'next';
import { AdminSignOut } from '@/components/admin-sign-out';
import { Logo } from '@/components/logo';
import { signOut } from '@/server/actions/admin-actions';
import { getAdmin } from '@/server/auth';
import { adminTexts } from '@/server/messages';
import styles from './layout.module.css';

// No page under /admin is indexed (AR-19).
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

/**
 * The admin pages' own plain layout (Story 5.1): the same tokens, but no menu, footer,
 * order button or drone transition. «Logg ut» is shown when an admin is signed in.
 * Reading the session makes every admin page render per request.
 */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await getAdmin();

  return (
    <div className={styles.shell}>
      <div className={styles.bar}>
        <Logo />
        {admin && <AdminSignOut action={signOut} label={adminTexts.signOut} />}
      </div>
      {children}
    </div>
  );
}
