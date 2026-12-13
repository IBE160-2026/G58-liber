import type { Metadata } from 'next';
import { GalleryGrid } from '@/components/gallery-grid';
import { PageHeader } from '@/components/page-header';
import { content, getService } from '@/content';

export const metadata: Metadata = {
  title: content.gallery.title,
  description: content.gallery.description,
};

/** «Galleri» (Story 4.1, FR-16): the pictures in a grid, prerendered from content.json. */
export default function GalleryPage() {
  const { gallery } = content;
  // The service name is looked up here, so the grid (a Client Component) does not need all of content.
  const items = gallery.items.map((item) => ({
    ...item,
    serviceName: getService(item.service).name,
  }));

  return (
    <>
      <PageHeader title={gallery.title} />
      <div className="wrap">
        <GalleryGrid
          items={items}
          credit={gallery.credit}
          enlargeLabel={gallery.enlarge}
          closeLabel={gallery.close}
          previousLabel={gallery.previous}
          nextLabel={gallery.next}
          ofWord={gallery.of}
        />
      </div>
    </>
  );
}
