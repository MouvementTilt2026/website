export const isSafeHref = (href: string): boolean =>
  !/^[a-z][a-z0-9+.-]*:/i.test(href.trim()) || /^(https?|mailto|tel):/i.test(href.trim());
