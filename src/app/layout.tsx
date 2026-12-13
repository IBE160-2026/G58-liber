import type { Metadata, Viewport } from 'next';
import { DroneTransition } from '@/components/drone-transition';
import { LandingLights } from '@/components/landing-lights';
import { content } from '@/content';
import './globals.css';

export const metadata: Metadata = {
  title: { default: content.site.name, template: `%s · ${content.site.name}` },
  description: content.site.description,
};

export const viewport: Viewport = {
  colorScheme: 'dark',
};

// Root layout: <html lang="nb">, the global styles, the page transition (it skips /admin
// itself) and the landing lights, which must outlive a change of frame. The public frame
// (header, menu, order button, footer) is in (public)/layout.tsx, so /admin does not get it.
export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // data-scroll-behavior: Next jumps to the top on a page change instead of scrolling.
    <html lang="nb" data-scroll-behavior="smooth">
      <body>
        {children}
        <DroneTransition />
        <LandingLights />
      </body>
    </html>
  );
}
