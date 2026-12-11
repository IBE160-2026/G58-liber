import styles from './admin-list.module.css';
import { CaseForm } from './case-form';
import { ConfirmBookingButton } from './confirm-booking';
import { MarkReadButton, ResendEmailButton } from './resend-email';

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
  /** Picks the icon in front of the status text; the text still says it all. */
  state: 'pending' | 'sending' | 'sent' | 'failed';
  /** «Ikke sendt», or undefined when the e-mail needs no attention. */
  unsent?: string;
  fields: AdminField[];
  /** Andreas has marked the row as read. An unread row gets the badge «Ulest». */
  read: boolean;
  /** «Bekreftet» when the booking has been confirmed to the customer (Story 5.6). */
  confirmed?: string;
  /** Set on a booking that is not confirmed: the date field starts at `defaultDate`. */
  confirm?: { defaultDate: string; min: string };
  /** The badge for the case status, e.g. «Avtalt». Left out while the status is «Ny». */
  caseBadge?: string;
  /** The form in the opened row. `status` and `options` only for a booking. */
  caseForm: { status?: string; options?: { value: string; label: string }[]; note: string };
  /** «Svar»: a `mailto:` link to the customer with a ready-made subject. */
  reply?: { href: string; label: string };
  /** Set when the e-mail to Andreas is `failed` or `pending`: the row gets «Send e-post på nytt». */
  resend?: { kind: 'booking' | 'contact'; id: string };
};

/** A small icon for the e-mail state. Decoration only: the status text is next to it. */
function StateIcon({ state }: { state: AdminRow['state'] }) {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {state === 'sent' && <path d="M3 8.5l3.2 3L13 4.5" />}
      {state === 'failed' && (
        <>
          <path d="M8 3v6" />
          <circle cx="8" cy="12.2" r="0.6" />
        </>
      )}
      {state === 'pending' && (
        <>
          <circle cx="8" cy="8" r="5.6" />
          <path d="M8 5v3.2l2 1.3" />
        </>
      )}
      {state === 'sending' && (
        <>
          <circle cx="3.5" cy="8" r="0.6" />
          <circle cx="8" cy="8" r="0.6" />
          <circle cx="12.5" cy="8" r="0.6" />
        </>
      )}
    </svg>
  );
}

/**
 * One of the two admin lists (Story 5.2): a heading and a row per booking or message,
 * each row a `<details>` that opens to show every field. Status is text, never colour
 * alone. The server components pass in rows already newest first.
 */
export function AdminList({
  title,
  empty,
  unreadLabel,
  kind,
  noteMaxLength,
  rows,
}: {
  title: string;
  empty: string;
  /** «Ulest». */
  unreadLabel: string;
  /** What the rows are, for the read buttons. */
  kind: 'booking' | 'contact';
  noteMaxLength: number;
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
            <li
              key={row.id}
              className={styles.item}
              data-row=""
              data-tone={row.unsent ? 'bad' : row.state === 'sent' ? 'ok' : 'wait'}
            >
              <details className={styles.row}>
                <summary className={styles.summary}>
                  <span className={styles.time}>{row.time}</span>
                  <span className={styles.title}>{row.title}</span>
                  <span className={`${styles.name} ${row.read ? '' : styles.nameUnread}`}>
                    {row.name}
                  </span>
                  <span className={styles.status}>
                    {!row.read && (
                      <span className={`${styles.badge} ${styles.unread}`}>{unreadLabel}</span>
                    )}
                    <span className={styles.badge}>
                      <StateIcon state={row.state} />
                      {row.status}
                    </span>
                    {row.caseBadge && (
                      <span className={`${styles.badge} ${styles.confirmed}`}>{row.caseBadge}</span>
                    )}
                    {row.confirmed && (
                      <span className={`${styles.badge} ${styles.confirmed}`}>{row.confirmed}</span>
                    )}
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
                <CaseForm
                  kind={kind}
                  id={row.id}
                  status={row.caseForm.status}
                  options={row.caseForm.options}
                  note={row.caseForm.note}
                  noteMaxLength={noteMaxLength}
                />
                {row.reply && (
                  <p className={styles.reply}>
                    <a className={styles.replyLink} href={row.reply.href}>
                      {row.reply.label}
                    </a>
                  </p>
                )}
              </details>
              {(!row.read || row.resend || row.confirm) && (
                <div className={styles.actions}>
                  {!row.read && <MarkReadButton kind={kind} id={row.id} />}
                  {row.confirm && (
                    <ConfirmBookingButton
                      id={row.id}
                      defaultDate={row.confirm.defaultDate}
                      min={row.confirm.min}
                    />
                  )}
                  {row.resend && <ResendEmailButton kind={row.resend.kind} id={row.resend.id} />}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
