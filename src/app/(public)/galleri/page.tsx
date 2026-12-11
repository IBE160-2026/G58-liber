import type { Metadata } from 'next';
import { GalleryGrid } from '@/components/gallery-grid';
import { PageHeader } from '@/components/page-header';
import { content } from '@/content';

export const metadata: Metadata = {
  title: content.gallery.title,
  description: content.gallery.description,
};

/** «Galleri» (Story 4.1, FR-16): the pictures in a grid, prerendered from content.json. */
export default function GalleryPage() {
  return (
    <>
      <PageHeader title={content.gallery.title} />
      <div className="wrap">
        <GalleryGrid items={content.gallery.items} credit={content.gallery.credit} />
      </div>
    </>
  );
}
