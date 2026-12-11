import styles from './page-header.module.css';

/**
 * The top of a sub-page: eyebrow, the page's only `h1`, lead text and a divider line.
 * Eyebrow and lead can be left out. First used on /personvern (Story 2.1).
 */
export function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className={styles.head}>
      <div className="wrap">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className={styles.title}>{title}</h1>
        {lead && <p className={`lead ${styles.lead}`}>{lead}</p>}
      </div>
    </div>
  );
}
