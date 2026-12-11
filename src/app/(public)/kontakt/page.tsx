import type { Metadata } from 'next';
import Link from 'next/link';
import { mailtoHref, telHref } from '@/components/contact-links';
import { PageHeader } from '@/components/page-header';
import { ROUTES } from '@/components/routes';
import { content } from '@/content';
import { getPublicContact } from '@/server/config';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: content.contactPage.title,
  description: content.contactPage.description,
};

/**
 * The contact page (Story 2.4, FR-21): e-mail and phone as links, where Dimmen takes
 * jobs, the response time and an unfilled link to the booking. Prerendered, so new
 * values in the environment show after the next build. No map, address or scripts.
 */
export default function ContactPage() {
  const { contactPage } = content;
  const { email, phone } = getPublicContact();
  const tel = telHref(phone);

  return (
    <>
      <PageHeader eyebrow={contactPage.eyebrow} title={contactPage.title} lead={contactPage.lead} />
      <div className={`wrap ${styles.body}`}>
        <dl className={styles.facts}>
          <div className={styles.row}>
            <dt className={styles.label}>{contactPage.emailLabel}</dt>
            <dd className={styles.value}>
              <a href={mailtoHref(email)} className={styles.link}>
                {email}
              </a>
            </dd>
          </div>
          {tel && (
            <div className={styles.row}>
              <dt className={styles.label}>{contactPage.phoneLabel}</dt>
              <dd className={styles.value}>
                <a href={tel} className={styles.link}>
                  {phone}
                </a>
              </dd>
            </div>
          )}
          <div className={styles.row}>
            <dt className={styles.label}>{contactPage.areaLabel}</dt>
            <dd className={styles.value}>{contactPage.area}</dd>
          </div>
          <div className={styles.row}>
            <dt className={styles.label}>{contactPage.responseLabel}</dt>
            <dd className={styles.value}>{contactPage.responseTime}</dd>
          </div>
        </dl>
        {/* Outlined, so «Bestill tjeneste» stays the only filled button (FR-13). */}
        <Link href={ROUTES.order} className={`button-ghost ${styles.order}`}>
          {contactPage.orderLink}
        </Link>
      </div>
    </>
  );
}
