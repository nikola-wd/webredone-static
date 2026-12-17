import type { AnchorHTMLAttributes } from 'react';

const SITE_HOSTS = new Set(['webredone.com', 'www.webredone.com']);

/** True for absolute http(s) links that leave webredone.com. */
export function isExternalHref(href?: string): boolean {
  if (!href || !/^https?:\/\//i.test(href)) return false;
  try {
    return !SITE_HOSTS.has(new URL(href).hostname);
  } catch {
    return false;
  }
}

/**
 * Markdown links in MDX content (blog, Theme Redone docs, legal pages).
 * External links always open in a new tab; links within the site stay in
 * the same tab.
 */
export function MdxLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (!isExternalHref(props.href)) return <a {...props} />;
  return <a {...props} target="_blank" rel="noopener noreferrer" />;
}
