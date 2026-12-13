import { content } from '@/content';
import { DroneSymbol } from './drone-symbol';
import styles from './logo.module.css';

/**
 * The logo for the top bar: drone symbol, DIMMEN and «Dronefoto» (at least 12 px).
 * The four SVG files for other uses are in public/logo/.
 * The words are the accessible name of the link around it («Dimmen Dronefoto»).
 */
export function Logo() {
  const [first, ...rest] = content.site.name.split(' ');
  return (
    <span className={styles.logo}>
      <DroneSymbol className={styles.symbol} bladeClassName={styles.blade} />
      <span className={styles.words}>
        <span className={styles.name}>{first}</span>{' '}
        <span className={styles.sub}>{rest.join(' ')}</span>
      </span>
    </span>
  );
}
