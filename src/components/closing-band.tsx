import styles from './closing-band.module.css';

/**
 * The last thing on a page: a short heading, one line of text and the page's link to the
 * booking, given as `children`. The front page passes the filled order button (Story 6.3);
 * «Om oss» passes an outlined link (Story 4.5), so «Bestill tjeneste» stays the only filled
 * button.
 */
export function ClosingBand({
  id,
  heading,
  text,
  children,
}: {
  /** The id of the heading, for the section's `aria-labelledby`. */
  id: string;
  heading: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <section className={styles.band} aria-labelledby={id}>
      <div className="wrap">
        <h2 id={id}>{heading}</h2>
        <p className={styles.text}>{text}</p>
        {children}
      </div>
    </section>
  );
}
