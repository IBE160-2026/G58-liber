import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FactSection } from '@/components/fact-section';
import { PageHeader } from '@/components/page-header';
import { Photo } from '@/components/photo';
import { ROUTES, serviceRoute } from '@/components/paths';
import { ServiceSection } from '@/components/service-section';
import { SpecList } from '@/components/spec-list';
import { content } from '@/content';
import styles from './page.module.css';

/** Only the four slugs exist; any other address gives the 404 page. */
export const dynamicParams = false;

/** All four pages are made when the site is built (AD-14). */
export function generateStaticParams() {
  return content.services.map(({ slug }) => ({ slug }));
}

const findService = (slug: string) => content.services.find((service) => service.slug === slug);

export async function generateMetadata({
  params,
}: PageProps<'/tjenester/[slug]'>): Promise<Metadata> {
  const service = findService((await params).slug);
  if (!service) return {};
  return { title: service.name, description: `${service.name}: ${service.lead}` };
}

/**
 * The page of one service (Story 3.3, FR-31): the same section and fact list as
 * «Tjenester», the rest of the pictures, and the way on to the other services.
 */
export default async function ServicePage({ params }: PageProps<'/tjenester/[slug]'>) {
  const service = findService((await params).slug);
  if (!service) notFound();

  const { servicesPage, servicePage, videoSpecs, services } = content;
  const moreImages = service.images.slice(1);

  return (
    <>
      <PageHeader eyebrow={servicesPage.eyebrow} title={service.name} lead={service.lead} />
      <div className="wrap">
        <ServiceSection service={service} ownPage eager />
      </div>
      {moreImages.length > 0 && (
        <section className={`wrap ${styles.block}`} aria-labelledby="h-bilder">
          <h2 id="h-bilder" className={styles.heading}>
            {servicePage.moreImages}
          </h2>
          <div className={styles.images}>
            {moreImages.map((image) => (
              <Photo
                key={image.src}
                image={image}
                sizes="(min-width: 1220px) 780px, (min-width: 600px) 67vw, 133vw"
              />
            ))}
          </div>
        </section>
      )}
      {service.slug === 'video' && (
        <section className={`wrap ${styles.block}`} aria-labelledby="h-teknisk">
          <h2 id="h-teknisk" className={styles.heading}>
            {videoSpecs.heading}
          </h2>
          <SpecList rows={videoSpecs.items} />
        </section>
      )}
      <FactSection services={[service]} />
      <nav className={`wrap ${styles.others}`} aria-labelledby="h-andre">
        <h2 id="h-andre" className={styles.heading}>
          {servicePage.otherServices}
        </h2>
        <ul className={styles.links}>
          {services
            .filter((other) => other.slug !== service.slug)
            .map((other) => (
              <li key={other.slug}>
                <Link href={serviceRoute(other.slug)} className={styles.link}>
                  {other.name}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
        </ul>
        <Link href={ROUTES.services} className="text-link">
          {servicePage.backLink}
        </Link>
      </nav>
    </>
  );
}
