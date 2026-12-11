import type { Metadata } from 'next';
import { DroneSymbol } from '@/components/drone-symbol';
import { AdminLoginForm } from '@/components/admin-login-form';
import { signIn } from '@/server/actions/admin-actions';
import { LOGIN_PATH } from '@/server/auth';
import { adminTexts } from '@/server/messages';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: adminTexts.login.title,
  robots: { index: false, follow: false },
};

// Rendered per request: the layout reads the session cookie.
export default function LoginPage() {
  const { login } = adminTexts;
  return (
    <main className={styles.main}>
      <DroneSymbol className={styles.drone} />
      <h1 className={styles.title}>{login.title}</h1>
      <AdminLoginForm action={signIn} texts={login} permalink={LOGIN_PATH} />
    </main>
  );
}
