const context = 'https://schema.org';

export interface Organization {
  name: string;
  url: string;
  logo: string;
  sameAs: string[];
}

export interface Article {
  title: string;
  description: string;
  url: string;
  image: string;
  publishedAt: Date;
  publisher: string;
}

export interface Crumb {
  name: string;
  url: string;
}

export const organizationData = (organization: Organization) => ({
  '@context': context,
  '@type': 'Organization',
  ...organization,
});

export const articleData = ({ title, publishedAt, publisher, ...article }: Article) => ({
  '@context': context,
  '@type': 'Article',
  headline: title,
  datePublished: publishedAt.toISOString(),
  publisher: { '@type': 'Organization', name: publisher },
  ...article,
});

export const breadcrumbData = (crumbs: Crumb[]) => ({
  '@context': context,
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map(({ name, url }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: url,
  })),
});

export const serializeStructuredData = (data: object): string =>
  JSON.stringify(data).replaceAll('<', '\\u003c');
