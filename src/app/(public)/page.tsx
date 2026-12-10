import type { Metadata } from 'next';
import { content } from '@/content';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: { absolute: content.site.name },
  description: content.site.description,
};

/**
 * Simple front page (FR-1, basic form). «Bestill tjeneste» comes from the frame: the
 * dock below 900 px and the top bar from 900 px, so only one filled button is visible.
 * Epic 6 replaces this with the hero, trust line and service rows.
 */
export default function HomePage() {
  const { home } = content;
  return (
    <section className={`wrap ${styles.intro}`}>
      <p className="eyebrow">{home.eyebrow}</p>
      <h1 className={styles.title}>{home.title}</h1>
      <p className="lead">{home.lead}</p>
    </section>
  );
}
