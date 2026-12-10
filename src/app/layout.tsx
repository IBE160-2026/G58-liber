import type { Metadata, Viewport } from 'next';
import { content } from '@/content';
import './globals.css';

export const metadata: Metadata = {
  title: { default: content.site.name, template: `%s · ${content.site.name}` },
  description: content.site.description,
};

export const viewport: Viewport = {
  colorScheme: 'dark',
};

// Root layout: only <html lang="nb"> and the global styles. The public frame (header,
// menu, order button, footer) is in (public)/layout.tsx, so /admin does not get it.
export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="nb">
      <body>{children}</body>
    </html>
  );
}
