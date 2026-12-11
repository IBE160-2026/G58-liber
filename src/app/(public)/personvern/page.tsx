import type { Metadata } from 'next';
import { PageHeader } from '@/components/page-header';
import { content } from '@/content';
import { getPublicContact } from '@/server/config';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: content.privacy.title,
  description: content.privacy.description,
};

/**
 * The privacy statement (Story 2.1, FR-24). Prerendered from content.json; linked from the
 * footer and the booking form, not from the menu.
 */
export default function PrivacyPage() {
  const { privacy } = content;
  const { email } = getPublicContact();

  return (
    <>
      <PageHeader eyebrow={privacy.eyebrow} title={privacy.title} lead={privacy.lead} />
      <div className={`wrap ${styles.body}`}>
        {privacy.sections.map((section) => (
          <section key={section.heading} className={styles.section}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
        <section className={styles.section}>
          <h2>{privacy.storageHeading}</h2>
          <p>{privacy.storageTime}</p>
        </section>
        <section className={styles.section}>
          <h2>{privacy.contactHeading}</h2>
          <p>{privacy.contactText}</p>
          <a href={`mailto:${email}`} className={`text-link ${styles.email}`}>
            {email}
          </a>
        </section>
      </div>
    </>
  );
}
