import type { Metadata } from 'next';
import { content } from '@/content';
import './globals.css';

export const metadata: Metadata = {
  title: content.site.name,
  description: content.site.description,
};

// Placeholder frame. Story 1.2 adds header, menu, footer, logo and tokens.
export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="nb">
      <body>{children}</body>
    </html>
  );
}
