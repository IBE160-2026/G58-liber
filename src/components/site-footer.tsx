import Link from 'next/link';
import { content } from '@/content';
import type { PublicContact } from './action-form';
import { ContactForm } from './contact-form';
import { telHref } from './contact-links';
import { getNavItems, ROUTES } from './routes';
import styles from './site-footer.module.css';

/**
 * The footer: the contact form (Story 2.2), reserved space for the FAQ, a link row to all
 * pages, the phone link and © with a link to the privacy page.
 * `contact` comes from getPublicContact() in the page (components may not import config, AD-2).
 */
export function SiteFooter({ contact }: { contact: PublicContact }) {
  const { frame, contactForm } = content;
  const { phone } = contact;
  const tel = telHref(phone);

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.slots}`}>
        <section id="kontaktskjema" className={styles.slot} aria-labelledby="kontaktskjema-tittel">
          <h2 id="kontaktskjema-tittel" className={styles.heading}>
            {contactForm.heading}
          </h2>
          <p className={styles.sub}>{contactForm.lead}</p>
          <ContactForm texts={contactForm} contact={contact} privacyHref={ROUTES.privacy} />
        </section>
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
