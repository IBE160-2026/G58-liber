import type { Metadata } from 'next';
import { BigNumbers } from '@/components/big-numbers';
import { ClosingBand } from '@/components/closing-band';
import { Hero } from '@/components/hero';
import { OrderSteps } from '@/components/order-steps';
import { PhotoExamples } from '@/components/photo-examples';
import { ServiceRows } from '@/components/service-rows';
import { content } from '@/content';

export const metadata: Metadata = {
  title: { absolute: content.site.name },
  description: content.site.description,
};

/**
 * The front page (Epic 6): the picture at the top, the four services, three big figures,
 * a mosaic of pictures, how to order and a last order button. It has no prices and no
 * presentation of Andreas (FR-2). The texts are in
 * content.json and are drafts until Andreas has approved them (`home.draft`).
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceRows />
      <BigNumbers />
      <PhotoExamples />
      <OrderSteps />
      <ClosingBand />
    </>
  );
}
