'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ContactFormTexts } from '@/content';
import { submitContactMessage } from '@/server/actions/contact-actions';
import type { FieldErrors } from '@/server/actions/result';
import { ActionForm, ActionFormFooter, SubmissionIdField, type PublicContact } from './action-form';
import styles from './contact-form.module.css';
import { ROUTES } from './routes';
import { SpamFields } from './spam-fields';

/** The form's place in the footer; a post without JavaScript comes back to it. */
export const CONTACT_FORM_ANCHOR = 'kontaktskjema';

// Their own ids: on /bestill the booking form has a name and an e-mail field too.
const IDS = {
  name: 'contact-name',
  email: 'contact-email',
  message: 'contact-message',
} as const;

type ErrorField = keyof typeof IDS;

const errorId = (field: ErrorField) => `${IDS[field]}-error`;

/** The message under an invalid field. The text comes from the server. */
function FieldError({ field, errors }: { field: ErrorField; errors?: FieldErrors }) {
  const message = errors?.[field];
  if (!message) return null;
  return (
    <p className={styles.error} id={errorId(field)}>
      {message}
    </p>
  );
}

/**
 * The contact form in the footer (Story 2.2): name, e-mail and message. Sent with
 * `submitContactMessage` through the shared `ActionForm`. After success «Melding sendt
 * kl. HH:MM.» stands under the button, focus stays and the form is empty again.
 */
export function ContactForm({
  texts,
  contact,
  privacyHref,
}: {
  texts: ContactFormTexts;
  /** Andreas' phone and e-mail, shown as links after a send error. */
  contact: PublicContact;
  privacyHref: string;
}) {
  const pathname = usePathname();
  // The 404 page is prerendered as «/_not-found», which is not an address to send
  // anyone to: its answer is shown on the contact page, which has the same form.
  const answerPage = pathname === '/_not-found' ? ROUTES.contact : pathname;

  return (
    <ActionForm
      action={submitContactMessage}
      className={styles.form}
      afterSuccess="clear"
      permalink={`${answerPage}#${CONTACT_FORM_ANCHOR}`}
    >
      {({ locked, values, fieldErrors: errors }) => {
        /** `aria-invalid`, `aria-describedby` and the error look of a field. */
        const invalidProps = (field: ErrorField) => {
          const invalid = Boolean(errors?.[field]);
          return {
            id: IDS[field],
            name: field,
            required: true,
            readOnly: locked,
            // Empty string, so that clearing after success really empties the field.
            defaultValue: values?.[field] ?? '',
            'aria-invalid': invalid ? ('true' as const) : undefined,
            'aria-describedby': invalid ? errorId(field) : undefined,
          };
        };
        const inputClass = (field: ErrorField) =>
          `${styles.input} ${errors?.[field] ? styles.invalid : ''}`;

        return (
          <>
            <p className={styles.required}>{texts.requiredNote}</p>

            <div className={styles.field}>
              <label className={styles.label} htmlFor={IDS.name}>
                {texts.labels.name}
              </label>
              <input
                {...invalidProps('name')}
                className={inputClass('name')}
                type="text"
                autoComplete="name"
                maxLength={100}
              />
              <FieldError field="name" errors={errors} />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor={IDS.email}>
                {texts.labels.email}
              </label>
              <input
                {...invalidProps('email')}
                className={inputClass('email')}
                type="email"
                autoComplete="email"
                maxLength={254}
              />
              <FieldError field="email" errors={errors} />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor={IDS.message}>
                {texts.labels.message}
              </label>
              <textarea
                {...invalidProps('message')}
                className={`${inputClass('message')} ${styles.textarea}`}
                rows={4}
                // The server has the same limit (MESSAGE_MAX_LENGTH in schemas.ts).
                maxLength={2000}
              />
              <FieldError field="message" errors={errors} />
            </div>

            <SpamFields />
            <SubmissionIdField />

            <ActionFormFooter
              texts={{
                submit: texts.submitButton,
                pending: texts.submitPending,
                sentPrefix: texts.sentPrefix,
                failed: texts.sendFailed,
                callLink: texts.callLink,
                emailLink: texts.emailLink,
              }}
              contact={contact}
              rowClassName={styles.actions}
              submitClassName={styles.submit}
              buttonStyle="ghost"
            >
              {/* New tab, so what is typed stays (the same as at the booking form). */}
              <Link className={styles.privacy} href={privacyHref} target="_blank">
                {texts.privacyLink} {texts.newTabNote}
              </Link>
            </ActionFormFooter>
          </>
        );
      }}
    </ActionForm>
  );
}
