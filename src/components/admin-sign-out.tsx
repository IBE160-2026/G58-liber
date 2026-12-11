import styles from './admin-sign-out.module.css';

type SignOutAction = () => Promise<void>;

/** «Logg ut»: a plain form that posts to the sign-out Server Function. */
export function AdminSignOut({ action, label }: { action: SignOutAction; label: string }) {
  return (
    <form action={action}>
      <button className={`button-ghost ${styles.button}`} type="submit">
        {label}
      </button>
    </form>
  );
}
