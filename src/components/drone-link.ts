// Which clicks get the drone transition (Story 7.2, AD-16). No browser objects are read
// here, so the rules can be tested on their own.

export type LinkClick = {
  button: number;
  altKey: boolean;
  ctrlKey: boolean;
  metaKey: boolean;
  shiftKey: boolean;
  defaultPrevented: boolean;
};

export type ClickedLink = {
  /** The full address, as `anchor.href` gives it. */
  href: string;
  target: string;
  download: boolean;
};

export type CurrentPage = { origin: string; pathname: string };

export const isAdminPath = (pathname: string) =>
  pathname === '/admin' || pathname.startsWith('/admin/');

/**
 * The address to fly to (path, query and anchor), or null when the browser and Next
 * should handle the click as usual.
 */
export function transitionHref(
  click: LinkClick,
  link: ClickedLink,
  current: CurrentPage,
): string | null {
  if (click.defaultPrevented || click.button !== 0) return null;
  if (click.altKey || click.ctrlKey || click.metaKey || click.shiftKey) return null;
  if (link.download || (link.target !== '' && link.target !== '_self')) return null;
  if (!URL.canParse(link.href)) return null;

  const url = new URL(link.href);
  // mailto: and tel: have the origin "null", so they stop here too.
  if (url.origin !== current.origin) return null;
  // The same page: an anchor, another query, or the current menu item.
  if (url.pathname === current.pathname) return null;
  if (isAdminPath(url.pathname) || isAdminPath(current.pathname)) return null;
  // A file (a picture in the gallery, for example) is not a page.
  if (url.pathname.slice(url.pathname.lastIndexOf('/') + 1).includes('.')) return null;

  return `${url.pathname}${url.search}${url.hash}`;
}
