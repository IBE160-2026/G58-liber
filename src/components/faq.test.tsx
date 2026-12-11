// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Faq } from './faq';

afterEach(cleanup);

describe('Faq', () => {
  it('links to the services page under an answer that asks for it', () => {
    render(
      <Faq
        items={[
          { question: 'Hva koster det?', answer: 'Se prisene.', servicesLink: 'Gå til Tjenester' },
        ]}
      />,
    );
    // `hidden`: the answer is inside a closed <details>.
    const link = screen.getByRole('link', { name: 'Gå til Tjenester', hidden: true });
    expect(link.getAttribute('href')).toBe('/tjenester');
  });

  it('has no link under other answers', () => {
    const { container } = render(
      <Faq items={[{ question: 'Hva hvis det regner?', answer: 'Flyttes.' }]} />,
    );
    expect(container.querySelectorAll('a')).toHaveLength(0);
    expect(container.querySelectorAll('details')).toHaveLength(1);
  });
});
