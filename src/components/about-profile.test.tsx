// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { AboutProfile } from './about-profile';

afterEach(cleanup);

const profile = { heading: 'Jeg flyr dronen selv', paragraphs: ['Jeg er Andreas.'] };

describe('AboutProfile', () => {
  it('shows the picture in the profile when there is one', () => {
    render(
      <AboutProfile
        profile={{
          ...profile,
          image: {
            src: '/bilder/andreas.jpg',
            alt: 'Andreas med dronen',
            width: 800,
            height: 1000,
          },
        }}
      />,
    );
    expect(screen.getByRole('img', { name: 'Andreas med dronen' })).toBeTruthy();
  });

  it('shows only the text, with no picture and no placeholder, when there is none', () => {
    const { container } = render(<AboutProfile profile={profile} />);
    expect(container.querySelectorAll('img, figure, svg')).toHaveLength(0);
    expect(screen.getByRole('heading', { level: 2, name: profile.heading })).toBeTruthy();
    expect(screen.getByText('Jeg er Andreas.')).toBeTruthy();
  });
});
