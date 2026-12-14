export const compact = (object) =>
  Object.fromEntries(
    Object.entries(object).filter(
      ([, value]) =>
        value !== undefined &&
        value !== null &&
        value !== '' &&
        !(Array.isArray(value) && value.length === 0),
    ),
  );

export const pathOf = (page) => (page.slug === 'home' ? '/' : `/${page.slug}`);

export const normalizeUrl = (url) => {
  const trimmed = url?.trim();
  if (!trimmed || /^(\/|#|https?:\/\/|mailto:)/i.test(trimmed)) return trimmed || undefined;
  return `https://${trimmed}`;
};
