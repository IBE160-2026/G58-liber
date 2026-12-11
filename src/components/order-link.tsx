'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentProps } from 'react';
import { orderHref } from './paths';

/**
 * A «Bestill tjeneste» link. A Client Component only because it reads the current path:
 * on a service page it preselects that service (FR-6). The server renders the right
 * address too, so it works without JavaScript.
 */
export function OrderLink(props: Omit<ComponentProps<typeof Link>, 'href'>) {
  const pathname = usePathname();
  return <Link {...props} href={orderHref(pathname)} />;
}
