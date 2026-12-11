import styles from './section-head.module.css';

/**
 * The top of a section on the front page: a numbered eyebrow and the heading, with a
 * short text beside them from 900 px (DESIGN.md, «Seksjonshode»).
 */
export function SectionHead({
  id,
  number,
  eyebrow,
  heading,
  text,
}: {
  /** The id of the heading, for the section's `aria-labelledby`. */
  id: string;
  /** «01», like a line in a flight log. */
  number: string;
  eyebrow: string;
  heading: string;
  text: string;
}) {
  return (
    <div className={styles.head}>
      <div>
        <p className="eyebrow">
          <span className={styles.number} aria-hidden="true">
            {number}
          </span>
          {eyebrow}
        </p>
        <h2 id={id} className={styles.heading}>
          {heading}
        </h2>
      </div>
      <p className={styles.text}>{text}</p>
    </div>
  );
}
