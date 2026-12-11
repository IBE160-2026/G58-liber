import styles from './spec-list.module.css';

/** DESIGN.md, spec: label and text with dividers, in two columns from 700 px. */
export function SpecList({
  rows,
}: {
  rows: ReadonlyArray<{ label: string; text: React.ReactNode }>;
}) {
  return (
    <dl className={styles.list}>
      {rows.map(({ label, text }) => (
        <div key={label} className={styles.row}>
          <dt className={styles.label}>{label}</dt>
          <dd className={styles.text}>{text}</dd>
        </div>
      ))}
    </dl>
  );
}
