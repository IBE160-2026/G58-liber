import { content, type Service } from '@/content';
import styles from './fact-section.module.css';

/**
 * The fact list (UX-DR26): label and text with dividers, in two columns from 700 px.
 * With several services, «Dette får du» lists each of them; with one, only its own text.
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
  const rows: ReadonlyArray<[label: string, text: React.ReactNode]> = [
    [facts.priceLabel, facts.priceText],
    [facts.amountLabel, amount],
    [facts.deliveryLabel, facts.delivery],
    [facts.rightsLabel, facts.rights],
    [facts.areaLabel, facts.area],
    [facts.airspaceLabel, facts.airspace],
  ];

  return (
    <section className={styles.section} aria-labelledby="h-fakta">
      <div className="wrap">
        <p className="eyebrow">{facts.eyebrow}</p>
        <h2 id="h-fakta" className={styles.heading}>
          {facts.heading}
        </h2>
        <dl className={styles.list}>
          {rows.map(([label, text]) => (
            <div key={label} className={styles.row}>
              <dt className={styles.label}>{label}</dt>
              <dd className={styles.text}>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
