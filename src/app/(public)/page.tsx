import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { content } from '@/content';

export const metadata: Metadata = {
  title: { absolute: content.site.name },
  description: content.site.description,
};

/**
 * The front page (Epic 6). It has no prices and no presentation of Andreas (FR-2).
 */
export default function HomePage() {
  return <Hero />;
}
