import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { PhotoExamples } from '@/components/photo-examples';
import { ServiceRows } from '@/components/service-rows';
import { content } from '@/content';

export const metadata: Metadata = {
  title: { absolute: content.site.name },
  description: content.site.description,
};

/**
 * The front page (Epic 6): the picture at the top, the four services and a few example
 * pictures. It has no prices and no presentation of Andreas (FR-2). The texts are in
 * content.json and are drafts until Andreas has approved them (`home.draft`).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceRows />
      <PhotoExamples />
    </>
  );
}
