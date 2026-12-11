import { content, type Service } from '@/content';
import { SpecList } from './spec-list';
import styles from './fact-section.module.css';

/**
 * The fact list (UX-DR26). With several services, «Dette får du» lists each of them;
 * with one, only its own text.
 */
export function FactSection({ services }: { services: ReadonlyArray<Service> }) {
  const { facts } = content;
  const amount =
    services.length === 1 ? (
      services[0].amount
    ) : (
      <ul className={styles.amounts}>
        {services.map((service) => (
          <li key={service.slug}>
            {service.name}: {service.amount}
          </li>
        ))}
      </ul>
    );

  return (
    <section className={styles.section} aria-labelledby="h-fakta">
      <div className="wrap">
        <p className="eyebrow">{facts.eyebrow}</p>
        <h2 id="h-fakta" className={styles.heading}>
          {facts.heading}
        </h2>
        <SpecList
          rows={[
            { label: facts.priceLabel, text: facts.priceText },
            { label: facts.amountLabel, text: amount },
            { label: facts.deliveryLabel, text: facts.delivery },
            { label: facts.rightsLabel, text: facts.rights },
            { label: facts.areaLabel, text: facts.area },
            { label: facts.airspaceLabel, text: facts.airspace },
          ]}
        />
      </div>
    </section>
  );
}
