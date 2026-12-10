'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { BookingTexts, ServiceSlug } from '@/content';
import { submitBooking } from '@/server/actions/booking-actions';
import { ActionForm, ActionFormFooter, SubmissionIdField } from './action-form';
import styles from './booking-form.module.css';
import { SpamFields } from './spam-fields';

/** A service as the form shows it. `price` is formatted on the server, e.g. «2 000». */
export type BookingService = { slug: ServiceSlug; name: string; price: string };

/** The five text fields. Refilled from `ActionResult.values` after `ok: false`. */
export type BookingFieldValues = Partial<
  Record<'address' | 'desiredDate' | 'name' | 'email' | 'phone', string>
>;

const IDS = {
  address: 'booking-address',
  addressHint: 'booking-address-hint',
  desiredDate: 'booking-desired-date',
  name: 'booking-name',
  email: 'booking-email',
  phone: 'booking-phone',
  summaryTitle: 'booking-summary-title',
} as const;

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d="M3.5 8.5l3 3 6-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * The booking form (Stories 1.3 and 1.4): four services as native radio cards, the five
 * fields, the summary and «Send bestilling». Fields are uncontrolled with
 * server-provided defaults. The summary follows the chosen service, and a polite
 * region announces it when it changes.
 *
 * Sent with `submitBooking` through the shared `ActionForm`, which handles the
 * sending, locked and confirmation states. While sending and after success the text
 * fields are `readonly` and the service choice is locked.
 */
export function BookingForm({
  services,
  initialService,
  texts,
  minDate,
  privacyHref,
  newBookingHref,
  submissionId,
  values: initialValues,
}: {
  services: ReadonlyArray<BookingService>;
  initialService: ServiceSlug;
  texts: BookingTexts;
  /** Today in Europe/Oslo (YYYY-MM-DD), computed on the server. */
  minDate: string;
  privacyHref: string;
  /** «Ny bestilling» without JavaScript: the booking page, empty. */
  newBookingHref: string;
  /** Made by the server for this page request (AD-4). */
  submissionId?: string;
  values?: BookingFieldValues;
}) {
  const [selected, setSelected] = useState<ServiceSlug>(initialService);
  const [announcement, setAnnouncement] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  /** Follows the checked radio without announcing anything. */
  const syncFromForm = useCallback(() => {
    const checked = formRef.current?.querySelector<HTMLInputElement>(
      'input[name="service"]:checked',
    );
    const slug = services.find((service) => service.slug === checked?.value)?.slug;
    if (slug) setSelected(slug);
  }, [services]);

  // After back/forward (bfcache) or the browser's form restore, another radio can be
  // checked than the server chose.
  useEffect(() => {
    syncFromForm();
    window.addEventListener('pageshow', syncFromForm);
    return () => window.removeEventListener('pageshow', syncFromForm);
  }, [syncFromForm]);

  const chosen = services.find((service) => service.slug === selected) ?? services[0];
  /** «2 000 kr», never broken between the number and «kr». */
  const priceText = (service: BookingService) => `${service.price}\u00a0${texts.currency}`;
  const summary = (service: BookingService) =>
    `${texts.summaryPrefix} ${service.name} · ${priceText(service)} ${texts.summarySuffix}`;

  function choose(slug: ServiceSlug) {
    setSelected(slug);
    const service = services.find((candidate) => candidate.slug === slug);
    if (service) setAnnouncement(summary(service));
  }

  return (
    <ActionForm
      action={submitBooking}
      className={styles.form}
      formRef={formRef}
      initialSubmissionId={submissionId}
      onResult={(result) => {
        // Uncontrolled radios do not follow a changed defaultChecked once touched, so
        // check the service that was sent by hand (it is the one that comes back).
        const slug = result.ok ? undefined : result.values?.service;
        const radio = Array.from(
          formRef.current?.querySelectorAll<HTMLInputElement>('input[name="service"]') ?? [],
        ).find((input) => input.value === slug);
        if (slug && radio) {
          radio.checked = true;
          syncFromForm();
        }
      }}
      onStartOver={() => {
        syncFromForm();
        setAnnouncement('');
      }}
    >
      {({ locked, values: resultValues }) => {
        const values: BookingFieldValues | undefined = resultValues ?? initialValues;
        // After an error, the service that was sent (if it is a known one).
        const checkedService =
          services.find((service) => service.slug === resultValues?.service)?.slug ??
          initialService;
        return (
          <>
            <div className={styles.fields}>
              <p className={styles.required}>{texts.requiredNote}</p>

              <fieldset className={styles.fieldset}>
                <legend className={styles.legend}>{texts.serviceLegend}</legend>
                <div className={styles.choices}>
                  {services.map((service) => (
                    <label key={service.slug} className={styles.choice}>
                      <input
                        className={styles.radio}
                        type="radio"
                        name="service"
                        value={service.slug}
                        required
                        disabled={locked}
                        defaultChecked={service.slug === checkedService}
                        onChange={() => choose(service.slug)}
                      />
                      <span className={styles.card}>
                        <span className={styles.mark}>
                          <CheckIcon className={styles.markIcon} />
                        </span>
                        <span className={styles.cardName}>{service.name}</span>{' '}
                        <span className={styles.cardPrice}>{priceText(service)}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className={styles.field}>
                <label className={styles.label} htmlFor={IDS.address}>
                  {texts.labels.address}
                </label>
                <input
                  className={styles.input}
                  id={IDS.address}
                  name="address"
                  type="text"
                  required
                  autoComplete="off"
                  maxLength={200}
                  aria-describedby={IDS.addressHint}
                  readOnly={locked}
                  defaultValue={values?.address}
                />
                <p className={styles.hint} id={IDS.addressHint}>
                  {texts.addressHint}
                </p>
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor={IDS.desiredDate}>
                  {texts.labels.desiredDate}
                </label>
                <input
                  className={styles.input}
                  id={IDS.desiredDate}
                  name="desiredDate"
                  type="date"
                  required
                  min={minDate}
                  readOnly={locked}
                  defaultValue={values?.desiredDate}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor={IDS.name}>
                  {texts.labels.name}
                </label>
                <input
                  className={styles.input}
                  id={IDS.name}
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  maxLength={100}
                  readOnly={locked}
                  defaultValue={values?.name}
                />
              </div>

              <div className={styles.pair}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor={IDS.email}>
                    {texts.labels.email}
                  </label>
                  <input
                    className={styles.input}
                    id={IDS.email}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    maxLength={254}
                    readOnly={locked}
                    defaultValue={values?.email}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor={IDS.phone}>
                    {texts.labels.phone}
                  </label>
                  <input
                    className={styles.input}
                    id={IDS.phone}
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    readOnly={locked}
                    defaultValue={values?.phone}
                  />
                </div>
              </div>

              {/* Mobile: one summary line above the button. Hidden from 900 px. */}
              <p className={styles.summaryLine} data-summary-line="">
                {texts.summaryPrefix} <b>{chosen.name}</b> · {priceText(chosen)}{' '}
                {texts.summarySuffix}
              </p>

              <SpamFields />
              <SubmissionIdField />

              <ActionFormFooter
                texts={{
                  submit: texts.submitButton,
                  pending: texts.submitPending,
                  sentPrefix: texts.sentPrefix,
                  sentNote: texts.sentNote,
                  startOver: texts.newBooking,
                  failed: texts.sendFailed,
                }}
                startOverHref={newBookingHref}
                rowClassName={styles.actions}
                submitClassName={styles.submit}
              >
                <Link className={styles.privacy} href={privacyHref}>
                  {texts.privacyLink}
                </Link>
              </ActionFormFooter>

              {/* Announces the chosen service. Empty on load, filled only when the choice changes. */}
              <p
                className={styles.visuallyHidden}
                aria-live="polite"
                aria-atomic="true"
                data-service-announcement=""
              >
                {announcement}
              </p>
            </div>

            {/* PC: a card beside the form that follows scrolling. Hidden below 900 px. */}
            <aside
              className={styles.summary}
              aria-labelledby={IDS.summaryTitle}
              data-summary-card=""
            >
              <h2 className={styles.summaryTitle} id={IDS.summaryTitle}>
                {texts.summaryPrefix}
              </h2>
              <p className={styles.summaryName}>{chosen.name}</p>
              <p className={styles.summaryPrice}>{priceText(chosen)}</p>
              <ul className={styles.points}>
                {texts.summaryPoints.map((point) => (
                  <li key={point} className={styles.point}>
                    <CheckIcon className={styles.pointIcon} />
                    {point}
                  </li>
                ))}
              </ul>
            </aside>
          </>
        );
      }}
    </ActionForm>
  );
}
