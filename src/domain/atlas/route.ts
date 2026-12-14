export const viewSlugs = {
  associations: 'associations',
  practices: 'pratiques',
  resources: 'ressources',
  about: 'demarche',
} as const;

export type View = keyof typeof viewSlugs;

export type Route = { view: View } | { association: string };

export const viewHref = (view: View) => `#/${viewSlugs[view]}`;

export const associationHref = (slug: string) => `#/asso/${slug}`;

const viewOf = (slug: string) =>
  (Object.keys(viewSlugs) as View[]).find((view) => viewSlugs[view] === slug) ?? 'associations';

export const parseRoute = (hash: string): Route => {
  const [first = '', second] = hash.replace(/^#\/?/, '').replace(/\/+$/, '').split('/');
  if (first === 'asso' && second) return { association: second };
  return { view: viewOf(first) };
};
