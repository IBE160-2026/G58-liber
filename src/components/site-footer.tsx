import Link from 'next/link';
import { content } from '@/content';
import { telHref } from './contact-links';
import { getNavItems, ROUTES } from './routes';
import styles from './site-footer.module.css';

/**
 * The footer: reserved space for the contact form and FAQ (Epic 2 fills them), a link row
 * to all pages, the phone link and © with a link to the privacy page.
 * `phone` comes from getPublicContact() in the page (components may not import config, AD-2).
 */
export function SiteFooter({ phone }: { phone: string }) {
  const { frame } = content;
  const tel = telHref(phone);

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.slots}`}>
        {/* Epic 2: contact form. */}
        <div id="kontaktskjema" className={styles.slot} />
        {/* Epic 2: questions and answers. */}
        <div id="sporsmal-og-svar" className={styles.slot} />
      </div>
      <nav className={`wrap ${styles.links}`} aria-label={frame.footerMenuLabel}>
        {getNavItems().map((item) => (
          <Link key={item.href} href={item.href} className={styles.link}>
            {item.label}
          </Link>
        ))}
        <Link href={ROUTES.order} className={styles.link}>
          {frame.orderButton}
        </Link>
      </nav>
      {tel && (
        <p className={`wrap ${styles.call}`}>
          {frame.phoneLabel}{' '}
          <a href={tel} className={styles.phone}>
            {phone}
          </a>
        </p>
      )}
      <p className={`wrap ${styles.legal}`}>
        {frame.copyright} ·{' '}
        <Link href={ROUTES.privacy} className={styles.legalLink}>
          {frame.privacyLink}
        </Link>
      </p>
    </footer>
  );
}
