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

const movedAddresses = { 'https://atlas.mouvement-tilt.com/': '/atlas/' };

export const normalizeUrl = (url) => {
  const trimmed = movedAddresses[url?.trim()] ?? url?.trim();
  if (!trimmed || /^(\/|#|https?:\/\/|mailto:)/i.test(trimmed)) return trimmed || undefined;
  return `https://${trimmed}`;
};
