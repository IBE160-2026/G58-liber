'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { BookingTexts, ServiceSlug } from '@/content';
import styles from './booking-form.module.css';

/** A service as the form shows it. `price` is formatted on the server, e.g. «2 000». */
export type BookingService = { slug: ServiceSlug; name: string; price: string };

/** The five text fields. Story 1.4/1.5 refill them from `ActionResult.values`. */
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
 * The booking form (Story 1.3): four services as native radio cards, the five fields,
 * the summary and «Send bestilling». Fields are uncontrolled with server-provided
 * defaults. The summary follows the chosen service, and a polite region announces it
 * when it changes.
 *
 * Not connected to the server yet: Story 1.4 adds the Server Function and wraps this in
 * the shared form component. Until then `method="post"` keeps personal data out of the
 * URL without JavaScript, and `onSubmit` stops the send after the browser's own
 * required-check has run.
 */
export function BookingForm({
  services,
  initialService,
  texts,
  minDate,
  privacyHref,
  values,
}: {
  services: ReadonlyArray<BookingService>;
  initialService: ServiceSlug;
  texts: BookingTexts;
  /** Today in Europe/Oslo (YYYY-MM-DD), computed on the server. */
  minDate: string;
  privacyHref: string;
  values?: BookingFieldValues;
}) {
  const [selected, setSelected] = useState<ServiceSlug>(initialService);
  const [announcement, setAnnouncement] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  // After back/forward (bfcache) or the browser's form restore, another radio can be
  // checked than the server chose. Follow it, without announcing anything.
  useEffect(() => {
    const syncFromForm = () => {
      const checked = formRef.current?.querySelector<HTMLInputElement>(
        'input[name="service"]:checked',
      );
      const slug = services.find((service) => service.slug === checked?.value)?.slug;
      if (slug) setSelected(slug);
    };
    syncFromForm();
    window.addEventListener('pageshow', syncFromForm);
    return () => window.removeEventListener('pageshow', syncFromForm);
  }, [services]);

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
    // TODO(Story 1.4): remove method="post" when action={...} is added (React forbids both).
    <form
      ref={formRef}
      className={styles.form}
      method="post"
      onSubmit={(event) => event.preventDefault()}
    >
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
                  defaultChecked={service.slug === initialService}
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
              defaultValue={values?.phone}
            />
          </div>
        </div>

        {/* Mobile: one summary line above the button. Hidden from 900 px. */}
        <p className={styles.summaryLine} data-summary-line="">
          {texts.summaryPrefix} <b>{chosen.name}</b> · {priceText(chosen)} {texts.summarySuffix}
        </p>

        <div className={styles.actions}>
          <button className={`button-primary ${styles.submit}`} type="submit">
            {texts.submitButton}
          </button>
          <Link className={styles.privacy} href={privacyHref}>
            {texts.privacyLink}
          </Link>
        </div>

        {/* Announces the chosen service. Empty on load, filled only when the choice changes. */}
        <p className={styles.visuallyHidden} aria-live="polite" aria-atomic="true">
          {announcement}
        </p>
      </div>

      {/* PC: a card beside the form that follows scrolling. Hidden below 900 px. */}
      <aside className={styles.summary} aria-labelledby={IDS.summaryTitle} data-summary-card="">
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
    </form>
  );
}
