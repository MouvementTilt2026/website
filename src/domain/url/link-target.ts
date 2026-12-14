import { withBase } from './with-base';

export const isExternalUrl = (href: string): boolean => /^https?:\/\//i.test(href);

export const resolveHref = (base: string, href: string): string =>
  href.startsWith('/') ? withBase(base, href) : href;
