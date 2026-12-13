'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DroneSymbol } from './drone-symbol';
import type { NavItem } from './routes';

/**
 * The menu links. A Client Component only because it reads the current path to set
 * `aria-current="page"` on the page that is open (and `"true"` on its sub-pages).
 */
export function NavLinks({
  items,
  linkClassName,
  withArrow = false,
  onLinkClick,
}: {
  items: ReadonlyArray<NavItem>;
  linkClassName: string;
  withArrow?: boolean;
  onLinkClick?: () => void;
}) {
  const pathname = usePathname();

  return items.map((item) => {
    const current =
      pathname === item.href
        ? 'page'
        : item.href !== '/' && pathname.startsWith(`${item.href}/`)
          ? 'true'
          : undefined;
    return (
      <Link
        key={item.href}
        href={item.href}
        className={linkClassName}
        aria-current={current}
        onClick={onLinkClick}
      >
        {current && <DroneSymbol />}
        {item.label}
        {withArrow && <span aria-hidden="true">→</span>}
      </Link>
    );
  });
}
