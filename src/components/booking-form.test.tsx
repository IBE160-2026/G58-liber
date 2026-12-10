// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import rawContent from '@/content/content.json';
import { parseContent } from '@/content/schema';
import { BookingForm, type BookingService } from './booking-form';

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
    />,
  );
}

const liveRegion = (container: HTMLElement) =>
  container.querySelector<HTMLElement>('[aria-live="polite"]')!;
const summaryLine = (container: HTMLElement) =>
  container.querySelector<HTMLElement>('[data-summary-line]')!;
const summaryCard = (container: HTMLElement) =>
  container.querySelector<HTMLElement>('[data-summary-card]')!;
const serviceCard = (container: HTMLElement, slug: string) =>
  container.querySelector(`input[value="${slug}"]`)!.closest('label')!;

afterEach(cleanup);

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
});
