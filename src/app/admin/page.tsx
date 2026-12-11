import type { Metadata } from 'next';
import { AdminList, type AdminRow } from '@/components/admin-list';
import { ResendProvider } from '@/components/resend-email';
import { mailtoHref, telHref } from '@/components/contact-links';
import { content } from '@/content';
import { confirmBookingAction, markRead, resendEmail } from '@/server/actions/admin-actions';
import type { EmailStatus } from '@/server/db/schema';
import { requireAdmin } from '@/server/auth';
import {
  adminSummary,
  adminTexts,
  formatDesiredDate,
  formatOsloDateTime,
  formatPriceNok,
  todayInOslo,
} from '@/server/messages';
import {
  getBookings,
  getMessages,
  type AdminBooking,
  type AdminMessage,
} from '@/server/services/admin';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: adminTexts.title,
  robots: { index: false, follow: false },
};

const { fields, status } = adminTexts;

/** Only `failed` and `pending` can be sent again; `sent` and `sending` have no button. */
const resendFor = (kind: 'booking' | 'contact', id: string, emailStatus: EmailStatus) =>
  emailStatus === 'failed' || emailStatus === 'pending' ? { kind, id } : undefined;

const serviceName = (slug: string) =>
  content.services.find((service) => service.slug === slug)?.name ?? slug;

function bookingRow(row: AdminBooking): AdminRow {
  const phoneHref = telHref(row.phone);
  const today = todayInOslo();
  return {
    id: row.id,
    time: formatOsloDateTime(row.createdAt),
    title: serviceName(row.serviceSlug),
    name: row.name,
    status: status[row.emailStatus],
    state: row.emailStatus,
    read: row.read,
    unsent: row.unsent ? adminTexts.unsent : undefined,
    reply: {
      href: mailtoHref(row.email, adminTexts.reply.bookingSubject),
      label: adminTexts.reply.label,
    },
    resend: resendFor('booking', row.id, row.emailStatus),
    confirmed: row.confirmedDate ? adminTexts.confirm.badge : undefined,
    confirm: row.confirmedDate
      ? undefined
      : { defaultDate: row.desiredDate < today ? today : row.desiredDate, min: today },
    fields: [
      { label: fields.service, value: serviceName(row.serviceSlug) },
      { label: fields.price, value: `${formatPriceNok(row.priceNok)} kr` },
      { label: fields.address, value: row.address },
      { label: fields.desiredDate, value: formatDesiredDate(row.desiredDate) },
      ...(row.confirmedDate
        ? [{ label: fields.confirmedDate, value: formatDesiredDate(row.confirmedDate) }]
        : []),
      { label: fields.name, value: row.name },
      { label: fields.email, value: row.email, href: mailtoHref(row.email) },
      { label: fields.phone, value: row.phone, href: phoneHref },
    ],
  };
}

function messageRow(row: AdminMessage): AdminRow {
  return {
    id: row.id,
    time: formatOsloDateTime(row.createdAt),
    title: adminTexts.messages.kind,
    name: row.name,
    status: status[row.emailStatus],
    state: row.emailStatus,
    read: row.read,
    unsent: row.unsent ? adminTexts.unsent : undefined,
    reply: {
      href: mailtoHref(row.email, adminTexts.reply.messageSubject),
      label: adminTexts.reply.label,
    },
    resend: resendFor('contact', row.id, row.emailStatus),
    fields: [
      { label: fields.name, value: row.name },
      { label: fields.email, value: row.email, href: mailtoHref(row.email) },
      { label: fields.message, value: row.message },
    ],
  };
}

// Rendered per request, and only for a signed-in admin (the readers check it again).
export default async function AdminPage() {
  await requireAdmin();
  const [bookings, messages] = await Promise.all([getBookings(), getMessages()]);

  const all = [...bookings, ...messages];
  const unsentCount = all.filter((row) => row.unsent).length;
  const unreadCount = all.filter((row) => !row.read).length;

  return (
    <main>
      <h1 className={styles.title}>{adminTexts.title}</h1>
      <p className={styles.summary} data-summary="">
        {adminSummary(unsentCount, unreadCount, bookings.length, messages.length)}
      </p>
      <ResendProvider
        action={resendEmail}
        texts={adminTexts.resend}
        readAction={markRead}
        readTexts={adminTexts.read}
        confirmAction={confirmBookingAction}
        confirmTexts={adminTexts.confirm}
      >
        <AdminList
          title={adminTexts.bookings.title}
          empty={adminTexts.bookings.empty}
          unreadLabel={adminTexts.read.unreadBadge}
          kind="booking"
          rows={bookings.map(bookingRow)}
        />
        <AdminList
          title={adminTexts.messages.title}
          empty={adminTexts.messages.empty}
          unreadLabel={adminTexts.read.unreadBadge}
          kind="contact"
          rows={messages.map(messageRow)}
        />
      </ResendProvider>
    </main>
  );
}
