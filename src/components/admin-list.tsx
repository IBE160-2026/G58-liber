import styles from './admin-list.module.css';
import { ResendEmailButton } from './resend-email';

/** One line in an opened row: a label and a value, which may be a link. */
export type AdminField = {
  label: string;
  value: string;
  /** `mailto:` or `tel:`; the value is then shown as a link. */
  href?: string;
};

/** A row, with every text already made by the page (time in Europe/Oslo, status as text). */
export type AdminRow = {
  id: string;
  time: string;
  /** The service name, or «Melding». */
  title: string;
  name: string;
  /** «Venter», «Sendes», «Sendt» or «Feilet». */
  status: string;
  /** «Ikke sendt», or undefined when the e-mail needs no attention. */
  unsent?: string;
  fields: AdminField[];
  /** Set when the e-mail to Andreas is `failed` or `pending`: the row gets «Send e-post på nytt». */
  resend?: { kind: 'booking' | 'contact'; id: string };
};

/**
 * One of the two admin lists (Story 5.2): a heading and a row per booking or message,
 * each row a `<details>` that opens to show every field. Status is text, never colour
 * alone. The server components pass in rows already newest first.
 */
export function AdminList({
  title,
  empty,
  rows,
}: {
  title: string;
  empty: string;
  rows: AdminRow[];
}) {
  const headingId = `admin-list-${title.toLowerCase()}`;
  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <h2 className={styles.heading} id={headingId}>
        {title}
      </h2>
      {rows.length === 0 ? (
        <p className={styles.empty}>{empty}</p>
      ) : (
        <ul className={styles.list}>
          {rows.map((row) => (
            <li key={row.id} data-row="">
              <details className={styles.row}>
                <summary className={styles.summary}>
                  <span className={styles.time}>{row.time}</span>
                  <span className={styles.title}>{row.title}</span>
                  <span className={styles.name}>{row.name}</span>
                  <span className={styles.status}>
                    <span className={styles.badge}>{row.status}</span>
                    {row.unsent && (
                      <span className={`${styles.badge} ${styles.unsent}`}>{row.unsent}</span>
                    )}
                  </span>
                </summary>
                <dl className={styles.fields}>
                  {row.fields.map((field) => (
                    <div className={styles.field} key={field.label}>
                      <dt>{field.label}</dt>
                      <dd>
                        {field.href ? (
                          <a className={styles.link} href={field.href}>
                            {field.value}
                          </a>
                        ) : (
                          field.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </details>
              {row.resend && (
                <div className={styles.actions}>
                  <ResendEmailButton kind={row.resend.kind} id={row.resend.id} />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
