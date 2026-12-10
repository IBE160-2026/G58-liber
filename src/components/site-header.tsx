import Link from 'next/link';
import { content } from '@/content';
import { Logo } from './logo';
import { MobileMenu } from './mobile-menu';
import { NavLinks } from './nav-links';
import { getNavItems, ROUTES } from './routes';
import styles from './site-header.module.css';

/**
 * The fixed top bar, 68 px. From 900 px: logo, menu and room on the right for the
 * order button (which sits later in the DOM, see OrderButton). Below 900 px: logo and «Meny».
 */
export function SiteHeader({ withOrderButton }: { withOrderButton: boolean }) {
  const { frame } = content;
  const items = getNavItems();

  return (
    <header
      className={withOrderButton ? `${styles.header} ${styles.withOrder}` : styles.header}
      data-site-header=""
    >
      <div className={`wrap ${styles.bar}`}>
        <Link href={ROUTES.home} className={styles.brand}>
          <Logo />
        </Link>
        <nav className={styles.menu} aria-label={frame.mainMenuLabel}>
          <NavLinks items={items} linkClassName={styles.menuLink} />
        </nav>
        <MobileMenu
          items={items}
          menuLabel={frame.menuButton}
          panelLabel={frame.mobileMenuLabel}
          orderLabel={withOrderButton ? frame.orderButton : undefined}
          orderHref={ROUTES.order}
        />
      </div>
    </header>
  );
}
