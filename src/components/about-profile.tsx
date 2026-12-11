import type { AboutTexts } from '@/content';
import { Photo } from './photo';
import styles from './about-profile.module.css';

const HEADING_ID = 'om-profil';

/**
 * Andreas and what he says about himself (Story 4.5): a picture in 4:5 and the text, side
 * by side from 900 px. Without a picture in content.json, only the text is shown.
 */
export function AboutProfile({ profile }: { profile: AboutTexts['profile'] }) {
  return (
    <section
      className={`wrap ${styles.profile}`}
      data-with-image={profile.image ? '' : undefined}
      aria-labelledby={HEADING_ID}
    >
      {profile.image && (
        <figure className={styles.figure}>
          <Photo
            className={styles.portrait}
            image={profile.image}
            sizes="(min-width: 900px) 380px, 90vw"
            eager
          />
        </figure>
      )}
      <div className={styles.text}>
        <h2 id={HEADING_ID}>{profile.heading}</h2>
        {profile.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
