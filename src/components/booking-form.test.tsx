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

  it('after VALIDATION shows the general error and fills the fields and service from values', async () => {
    const values = {
      service: 'video',
      address: 'Testveien 1, 0150 Oslo',
      desiredDate: '2026-12-24',
      name: 'Kari Testesen',
      email: 'kari@',
      phone: '400 00 001',
    };
    submitBooking.mockResolvedValue({ ok: false, error: 'VALIDATION', values });
    const { container } = renderForm();

    fireEvent.submit(container.querySelector('form')!);

    await waitFor(() =>
      expect(container.querySelector('[role="alert"]')?.textContent).toBe(
        content.booking.sendFailed,
      ),
    );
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
});
