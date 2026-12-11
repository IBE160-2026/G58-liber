// @vitest-environment jsdom
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { content } from '@/content';
import { Faq } from './faq';

afterEach(cleanup);

const items = [{ question: 'Hva koster det?', answer: 'Per oppdrag.', showPrices: true }];

describe('Faq', () => {
  it('takes the prices from the services, so a changed price shows', () => {
    const services = content.services.map((service) =>
      service.slug === 'video' ? { ...service, priceNok: 12345 } : service,
    );
    const { container } = render(<Faq items={items} services={services} currency="kr" />);
    expect(container.textContent).toContain('Video 12 345 kr');
    expect(container.textContent).toContain('Boligfoto 2 000 kr');
  });

  it('lists prices only under an answer that asks for them', () => {
    const { container } = render(
      <Faq
        items={[{ question: 'Hva hvis det regner?', answer: 'Flyttes.' }]}
        services={content.services}
        currency="kr"
      />,
    );
    expect(container.querySelectorAll('li')).toHaveLength(0);
    expect(container.querySelectorAll('details')).toHaveLength(1);
  });
});
