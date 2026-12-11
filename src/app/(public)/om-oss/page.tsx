import type { Metadata } from 'next';
import Link from 'next/link';
import { AboutFacts } from '@/components/about-facts';
import { AboutProfile } from '@/components/about-profile';
import { BigNumbers } from '@/components/big-numbers';
import { ClosingBand } from '@/components/closing-band';
import { PageHeader } from '@/components/page-header';
import { PhotoExamples } from '@/components/photo-examples';
import { ROUTES } from '@/components/routes';
import { content } from '@/content';

export const metadata: Metadata = {
  title: content.about.title,
  description: content.about.description,
};

/**
 * «Om oss» (Story 4.5, FR-20): who Andreas is and what he can do, prerendered from
 * content.json. It reuses the big numbers, the mosaic and the closing band of the front
 * page. The link at the bottom is outlined, so «Bestill tjeneste» stays the only filled
 * button. The texts are drafts until Andreas has approved them (`about.draft`).
 */
export default function AboutPage() {
  const { about } = content;

  return (
    <>
      <PageHeader title={about.title} />
      <AboutProfile profile={about.profile} />
      <BigNumbers items={about.numbers} />
      <PhotoExamples examples={about.examples} id="om-bilder" number="01" />
      <AboutFacts facts={about.facts} />
      <ClosingBand id="om-avslutning" heading={about.closing.heading} text={about.closing.text}>
        <Link className="button-ghost" href={ROUTES.order}>
          {about.closing.link}
        </Link>
      </ClosingBand>
    </>
  );
}
