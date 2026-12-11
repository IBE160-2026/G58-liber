import type { Metadata } from 'next';
import { FactSection } from '@/components/fact-section';
import { PageHeader } from '@/components/page-header';
import { ServiceSection } from '@/components/service-section';
import { content } from '@/content';

export const metadata: Metadata = {
  title: content.servicesPage.title,
  description: content.servicesPage.description,
};

/**
 * «Tjenester» (Story 3.2): the four services with price and what is included, then the
 * facts that apply before ordering. Everything comes from content.json.
 */
export default function ServicesPage() {
  const { servicesPage, services } = content;

  return (
    <>
      <PageHeader
        eyebrow={servicesPage.eyebrow}
        title={servicesPage.title}
        lead={servicesPage.lead}
      />
      <div className="wrap">
        {services.map((service, index) => (
          <ServiceSection key={service.slug} service={service} eager={index === 0} />
        ))}
      </div>
      <FactSection services={services} />
    </>
  );
}
