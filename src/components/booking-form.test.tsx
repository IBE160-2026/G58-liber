// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import rawContent from '@/content/content.json';
import { parseContent } from '@/content/schema';
import { BookingForm, type BookingService } from './booking-form';

// The Server Function is a mock; action-form.test.tsx covers the sending states.
const { submitBooking } = vi.hoisted(() => ({ submitBooking: vi.fn() }));
vi.mock('@/server/actions/booking-actions', () => ({ submitBooking }));

const content = parseContent(rawContent, 'content.json');
const NBSP = ' ';

/** As the page does it: name from content.json, price formatted on the server. */
const servicesWithBoligfotoAt = (price: string): BookingService[] =>
  content.services.map(({ slug, name }) => ({
    slug,
    name,
    price: slug === 'boligfoto' ? price : slug === 'video' ? `3${NBSP}000` : `2${NBSP}000`,
  }));

function renderForm(price = `2${NBSP}000`) {
  return render(
    <BookingForm
      services={servicesWithBoligfotoAt(price)}
      initialService="boligfoto"
      texts={content.booking}
      minDate="2026-12-10"
      privacyHref="/personvern"
      newBookingHref="/bestill"
      contact={{ phone: '+47 400 00 000', email: 'andreas@example.test' }}
    />,
  );
}

const liveRegion = (container: HTMLElement) =>
  container.querySelector<HTMLElement>('[data-service-announcement]')!;
const summaryLine = (container: HTMLElement) =>
  container.querySelector<HTMLElement>('[data-summary-line]')!;
const summaryCard = (container: HTMLElement) =>
  container.querySelector<HTMLElement>('[data-summary-card]')!;
const serviceCard = (container: HTMLElement, slug: string) =>
  container.querySelector(`input[value="${slug}"]`)!.closest('label')!;

afterEach(() => {
  cleanup();
  submitBooking.mockReset();
});

describe('BookingForm', () => {
  it('shows a changed price in both the service card and the summary', () => {
    const { container } = renderForm(`2${NBSP}500`);
    expect(serviceCard(container, 'boligfoto').textContent).toBe(`Boligfoto 2${NBSP}500${NBSP}kr`);
    expect(summaryLine(container).textContent).toBe(
      `Du bestiller Boligfoto · 2${NBSP}500${NBSP}kr per oppdrag`,
    );
    expect(summaryCard(container).textContent).toContain(`Boligfoto2${NBSP}500${NBSP}kr`);
  });

  it('updates the summary and announces the choice when the service changes', () => {
    const { container } = renderForm();
    expect(liveRegion(container).textContent).toBe('');

    const video = container.querySelector<HTMLInputElement>('input[value="video"]')!;
    fireEvent.click(video);

    expect(video.checked).toBe(true);
    const sentence = `Du bestiller Video · 3${NBSP}000${NBSP}kr per oppdrag`;
    expect(summaryLine(container).textContent).toBe(sentence);
    expect(summaryCard(container).textContent).toContain(`Video3${NBSP}000${NBSP}kr`);
    expect(liveRegion(container).textContent).toBe(sentence);
  });

  it('has the five required fields with fixed names and visible labels', () => {
    renderForm();
    const fields = [
      ['Adresse for oppdraget', 'address', 'text'],
      ['Ønsket dato', 'desiredDate', 'date'],
      ['Navn', 'name', 'text'],
      ['E-post', 'email', 'email'],
      ['Telefon', 'phone', 'tel'],
    ] as const;
    for (const [label, name, type] of fields) {
      const input = screen.getByLabelText(label) as HTMLInputElement;
      expect(input.name).toBe(name);
      expect(input.type).toBe(type);
      expect(input.required).toBe(true);
    }
    expect(screen.getByLabelText('Ønsket dato').getAttribute('min')).toBe('2026-12-10');
    expect(screen.getByLabelText('Adresse for oppdraget').getAttribute('autocomplete')).toBe('off');
  });

  it('has the spam fields, the hidden submissionId and empty status and alert regions', () => {
    const { container } = renderForm();
    expect(container.querySelector('input[name="website"]')).not.toBeNull();
    expect(container.querySelector('input[type="hidden"][name="startedAt"]')).not.toBeNull();
    const id = container.querySelector<HTMLInputElement>(
      'input[type="hidden"][name="submissionId"]',
    );
    // Empty until the first send, when the browser makes the id.
    expect(id?.value).toBe('');
    expect(container.querySelector('[role="status"]')?.textContent).toBe('');
    expect(container.querySelector('[role="alert"]')?.textContent).toBe('');
    expect(container.querySelector('form')?.getAttribute('method')).not.toBe('post');
  });

  it('after VALIDATION shows each message at its field, focuses the first, and fills in the values', async () => {
    const values = {
      service: 'video',
      address: 'Testveien 1, 0150 Oslo',
      desiredDate: '2026-12-24',
      name: 'Kari Testesen',
      email: 'kari@',
      phone: '400 00 001',
    };
    const fieldErrors = {
      email: 'E-postadressen ser ikke riktig ut. Eksempel: navn@eksempel.no',
      address: 'Skriv inn adressen der bildene skal tas.',
    };
    submitBooking.mockResolvedValue({ ok: false, error: 'VALIDATION', fieldErrors, values });
    const { container } = renderForm();

    fireEvent.submit(container.querySelector('form')!);

    const address = screen.getByLabelText('Adresse for oppdraget');
    const email = screen.getByLabelText('E-post');
    await waitFor(() => expect(email.getAttribute('aria-invalid')).toBe('true'));
    expect(address.getAttribute('aria-invalid')).toBe('true');
    // The address keeps its hint, and gets the message too.
    expect(address.getAttribute('aria-describedby')).toBe(
      'booking-address-error booking-address-hint',
    );
    expect(document.getElementById('booking-address-error')!.textContent).toBe(fieldErrors.address);
    expect(email.getAttribute('aria-describedby')).toBe('booking-email-error');
    expect(document.getElementById('booking-email-error')!.textContent).toBe(fieldErrors.email);
    expect(screen.getByLabelText('Navn').getAttribute('aria-invalid')).toBeNull();
    expect(screen.getByLabelText('Navn').getAttribute('aria-describedby')).toBeNull();
    await waitFor(() => expect(document.activeElement).toBe(address));
    expect(container.querySelector('[role="alert"]')?.textContent).toBe('');
    const fields = [
      ['Adresse for oppdraget', values.address],
      ['Ønsket dato', values.desiredDate],
      ['Navn', values.name],
      ['E-post', values.email],
      ['Telefon', values.phone],
    ] as const;
    for (const [label, value] of fields) {
      expect((screen.getByLabelText(label) as HTMLInputElement).value).toBe(value);
    }
    expect(container.querySelector<HTMLInputElement>('input[value="video"]')!.checked).toBe(true);
    expect(container.querySelector<HTMLInputElement>('input[value="boligfoto"]')!.checked).toBe(
      false,
    );
  });

  it('after SEND_FAILED shows the error with links to call or e-mail Andreas', async () => {
    submitBooking.mockResolvedValue({ ok: false, error: 'SEND_FAILED' });
    const { container } = renderForm();

    fireEvent.submit(container.querySelector('form')!);

    const alert = container.querySelector<HTMLElement>('[role="alert"]')!;
    await waitFor(() => expect(alert.textContent).toContain(content.booking.sendFailed));
    expect(
      screen.getByRole('link', { name: `${content.booking.callLink} +47 400 00 000` }),
    ).toHaveProperty('href', 'tel:+4740000000');
    expect(
      screen.getByRole('link', {
        name: `${content.booking.emailLink} andreas@example.test`,
      }),
    ).toHaveProperty('href', 'mailto:andreas@example.test');
  });

  it('shows a service error on the group and focuses the checked radio', async () => {
    submitBooking.mockResolvedValue({
      ok: false,
      error: 'VALIDATION',
      fieldErrors: { service: 'Velg en tjeneste.' },
    });
    const { container } = renderForm();

    fireEvent.submit(container.querySelector('form')!);

    const group = container.querySelector('fieldset')!;
    await waitFor(() =>
      expect(group.getAttribute('aria-describedby')).toBe('booking-service-error'),
    );
    expect(document.getElementById('booking-service-error')!.textContent).toBe('Velg en tjeneste.');
    const boligfoto = container.querySelector<HTMLInputElement>('input[value="boligfoto"]')!;
    await waitFor(() => expect(document.activeElement).toBe(boligfoto));

    fireEvent.click(container.querySelector<HTMLInputElement>('input[value="video"]')!);
    await waitFor(() => expect(document.getElementById('booking-service-error')).toBeNull());
    expect(group.getAttribute('aria-describedby')).toBeNull();
  });
});
