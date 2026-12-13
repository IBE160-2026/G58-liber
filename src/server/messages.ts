import 'server-only';
import { formatPriceNok } from '@/content/format';

// System texts in Norwegian (AD-6): field errors, e-mail templates and admin texts.
// Page content (services, prices, page texts) lives in src/content/content.json.

export { formatPriceNok };

/** Field error messages. The five booking texts are fixed by EXPERIENCE.md. */
export const fieldErrors = {
  service: 'Velg en tjeneste.',
  address: 'Skriv inn adressen der bildene skal tas.',
  desiredDate: 'Velg en dato fra i dag eller senere.',
  name: 'Skriv inn navnet ditt.',
  email: 'E-postadressen ser ikke riktig ut. Eksempel: navn@eksempel.no',
  phone: 'Telefonnummeret ser ikke riktig ut.',
  message: 'Skriv inn meldingen din.',
} as const;

export const adminTexts = {
  title: 'Admin',
  bookings: {
    title: 'Bestillinger',
    empty: 'Ingen bestillinger ennå.',
  },
  messages: {
    title: 'Meldinger',
    empty: 'Ingen meldinger ennå.',
    /** Shown in the row where a booking shows its service. */
    kind: 'Melding',
  },
  /** E-mail status as text, never colour alone (UX-DR34). */
  status: {
    pending: 'Venter',
    sending: 'Sendes',
    sent: 'Sendt',
    failed: 'Feilet',
  },
  /** Sending the e-mail to Andreas again (Story 5.3). */
  resend: {
    button: 'Send e-post på nytt',
    pending: 'Sender …',
    done: 'E-posten er sendt.',
    failed: 'E-posten ble ikke sendt. Prøv igjen.',
  },
  /** Unread rows can be marked as read; there is no way back (Story 5.5). */
  read: {
    unreadBadge: 'Ulest',
    markRead: 'Merk som lest',
    markedRead: 'Markert som lest.',
    failed: 'Kunne ikke endre. Prøv igjen.',
  },
  /** Andreas confirms a booking to the customer with an agreed date, no time (Story 5.6). */
  confirm: {
    button: 'Bekreft bestilling',
    dateLabel: 'Avtalt dato',
    send: 'Send bekreftelse',
    sending: 'Sender …',
    cancel: 'Avbryt',
    done: 'Bekreftelsen er sendt til kunden.',
    failed: 'Bekreftelsen ble ikke sendt. Prøv igjen.',
    invalidDate: 'Velg en dato fra og med i dag.',
    badge: 'Bekreftet',
  },
  /** Where a booking stands for Andreas. Not the e-mail status (Story 5.7). */
  caseStatus: {
    new: 'Ny',
    contacted: 'Kontaktet',
    agreed: 'Avtalt',
    completed: 'Fullført',
    declined: 'Avslått',
  },
  /** The form for case status and internal note in an opened row (Story 5.7). */
  case: {
    statusLabel: 'Saksstatus',
    noteLabel: 'Internt notat',
    noteHint: 'Kunden ser ikke dette.',
    save: 'Lagre',
    saving: 'Lagrer …',
    saved: 'Lagret.',
    failed: 'Kunne ikke lagre. Prøv igjen.',
  },
  /** Marks a row whose e-mail to Andreas has not arrived. */
  unsent: 'Ikke sendt',
  /** The «Svar» link in an opened row, and the subject it fills in. */
  reply: {
    label: 'Svar',
    bookingSubject: 'Din bestilling hos Dimmen Dronefoto',
    messageSubject: 'Din melding til Dimmen Dronefoto',
  },
  fields: {
    service: 'Tjeneste',
    price: 'Pris',
    address: 'Adresse',
    desiredDate: 'Ønsket dato',
    confirmedDate: 'Avtalt dato',
    name: 'Navn',
    email: 'E-post',
    phone: 'Telefon',
    message: 'Melding',
    received: 'Mottatt',
  },
  signOut: 'Logg ut',
  login: {
    title: 'Logg inn',
    email: 'E-post',
    password: 'Passord',
    submit: 'Logg inn',
    pending: 'Logger inn …',
    // The same text for a wrong e-mail and a wrong password (Story 5.1).
    error: 'E-post eller passord stemmer ikke.',
    tooMany: 'For mange forsøk. Vent 15 minutter og prøv igjen.',
  },
} as const;

/** The longest internal note Andreas can save (Story 5.7). */
export const NOTE_MAX_LENGTH = 2000;

/** One line above the lists: what needs attention, and how many rows there are. */
export function adminSummary(
  unsent: number,
  unread: number,
  bookings: number,
  messages: number,
): string {
  const parts = [unsent === 0 ? 'Alt er sendt' : `${unsent} ikke sendt`];
  if (unread > 0) parts.push(unread === 1 ? '1 ulest' : `${unread} uleste`);
  parts.push(`${bookings} ${bookings === 1 ? 'bestilling' : 'bestillinger'}`);
  parts.push(`${messages} ${messages === 1 ? 'melding' : 'meldinger'}`);
  return parts.join(' · ');
}

/** Sender shown on e-mails written in test mode. */
export const EMAIL_FROM = 'Dimmen Dronefoto <ikke-svar@dimmen-dronefoto.invalid>';

type OsloParts = { day: string; month: string; year: string; hour: string; minute: string };

/** Date and time parts in Europe/Oslo, assembled by hand (not toLocaleTimeString). */
function osloParts(date: Date): OsloParts {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Oslo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '';
  return {
    day: get('day'),
    month: get('month'),
    year: get('year'),
    hour: get('hour'),
    minute: get('minute'),
  };
}

/** Today's date (YYYY-MM-DD) in Europe/Oslo. Also the `min` of the booking date field. */
export function todayInOslo(now: Date = new Date()): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Oslo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** «10.12.2026 kl. 14:32» in Europe/Oslo. */
export function formatOsloDateTime(date: Date): string {
  const p = osloParts(date);
  return `${p.day}.${p.month}.${p.year} kl. ${p.hour}:${p.minute}`;
}

/** «2026-12-24» -> «24.12.2026». */
export function formatDesiredDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-');
  return `${day}.${month}.${year}`;
}

export type OwnerBookingEmailInput = {
  serviceName: string;
  priceNok: number;
  address: string;
  desiredDate: string;
  name: string;
  email: string;
  phone: string;
  createdAt: Date;
};

/** E-mail to Andreas about a new booking (FR-11): service, price and all five fields. */
export function ownerBookingEmail(input: OwnerBookingEmailInput): {
  subject: string;
  text: string;
} {
  return {
    subject: `Ny bestilling: ${input.serviceName}, ${formatDesiredDate(input.desiredDate)}`,
    text: [
      'Ny bestilling fra nettsiden.',
      '',
      `Tjeneste: ${input.serviceName} (${formatPriceNok(input.priceNok)} kr)`,
      `Adresse: ${input.address}`,
      `Ønsket dato: ${formatDesiredDate(input.desiredDate)}`,
      `Navn: ${input.name}`,
      `E-post: ${input.email}`,
      `Telefon: ${input.phone}`,
      '',
      `Mottatt: ${formatOsloDateTime(input.createdAt)}`,
      'Svar kunden for å bekrefte tidspunktet.',
    ].join('\n'),
  };
}

export type OwnerContactEmailInput = {
  name: string;
  email: string;
  message: string;
  createdAt: Date;
};

/** E-mail to Andreas about a message from the contact form (FR-22). */
export function ownerContactEmail(input: OwnerContactEmailInput): {
  subject: string;
  text: string;
} {
  return {
    subject: `Ny melding fra ${input.name}`,
    text: [
      'Ny melding fra kontaktskjemaet på nettsiden.',
      '',
      `Navn: ${input.name}`,
      `E-post: ${input.email}`,
      '',
      input.message,
      '',
      `Mottatt: ${formatOsloDateTime(input.createdAt)}`,
    ].join('\n'),
  };
}

/**
 * Short receipt to the customer after the first successful send of a message (AD-4).
 * It deliberately repeats nothing the sender typed, so the form cannot be used to send
 * someone else's text to an address.
 */
export function customerContactEmail(): { subject: string; text: string } {
  return {
    subject: 'Meldingen din er mottatt',
    text: [
      'Takk for meldingen til Dimmen Dronefoto. Den er mottatt.',
      '',
      'Andreas svarer deg på e-post innen 24 timer.',
      '',
      'Hilsen Andreas',
      'Dimmen Dronefoto',
    ].join('\n'),
  };
}

export type CustomerBookingEmailInput = {
  serviceName: string;
  priceNok: number;
  address: string;
  desiredDate: string;
};

/**
 * Confirmation to the customer after the first successful send to Andreas (FR-12):
 * what was ordered and what happens next. Never says the time is agreed.
 */
export function customerBookingEmail(input: CustomerBookingEmailInput): {
  subject: string;
  text: string;
} {
  return {
    subject: `Bestillingen er mottatt: ${input.serviceName}, ${formatDesiredDate(input.desiredDate)}`,
    text: [
      'Takk for bestillingen hos Dimmen Dronefoto. Den er mottatt.',
      '',
      `Tjeneste: ${input.serviceName} (${formatPriceNok(input.priceNok)} kr per oppdrag)`,
      `Adresse: ${input.address}`,
      `Ønsket dato: ${formatDesiredDate(input.desiredDate)}`,
      '',
      'Andreas går gjennom bestillingen og sender deg en bekreftelse på datoen innen 24 timer.',
      'Bildene får du som en lenke på e-post.',
      '',
      'Du kan svare på denne e-posten hvis noe skal endres.',
      '',
      'Hilsen Andreas',
      'Dimmen Dronefoto',
    ].join('\n'),
  };
}

export type BookingConfirmedEmailInput = {
  serviceName: string;
  priceNok: number;
  address: string;
  /** The date Andreas agreed, YYYY-MM-DD. */
  date: string;
};

/**
 * The confirmation Andreas sends from `/admin` (Story 5.6): the agreed date, no time of day.
 * The time is agreed with the customer afterwards.
 */
export function bookingConfirmedEmail(input: BookingConfirmedEmailInput): {
  subject: string;
  text: string;
} {
  return {
    subject: `Bestillingen er bekreftet: ${input.serviceName}, ${formatDesiredDate(input.date)}`,
    text: [
      'Bestillingen din hos Dimmen Dronefoto er bekreftet.',
      '',
      `Tjeneste: ${input.serviceName} (${formatPriceNok(input.priceNok)} kr per oppdrag)`,
      `Adresse: ${input.address}`,
      `Avtalt dato: ${formatDesiredDate(input.date)}`,
      '',
      'Klokkeslett avtaler vi nærmere på e-post eller telefon.',
      'Bildene får du som en lenke på e-post.',
      '',
      'Du kan svare på denne e-posten hvis noe skal endres.',
      '',
      'Hilsen Andreas',
      'Dimmen Dronefoto',
    ].join('\n'),
  };
}
