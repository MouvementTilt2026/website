import type { ImageAsset, Picture } from '../blocks/page-block';
import type { PageSeo } from '../seo/seo';

export type PostBlock =
  | { type: 'text'; text: string }
  | { type: 'video'; title: string; url: string; poster?: ImageAsset | undefined }
  | ({ type: 'image'; caption?: string | undefined } & Picture<'image'>);

export interface PostTag {
  slug: string;
  name: string;
  icon?: ImageAsset | undefined;
}

export type Post = Picture<'thumbnail'> & {
  slug: string;
  title: string;
  summary?: string | undefined;
  publishedAt: Date;
  createdAt: Date;
  seo?: PageSeo | undefined;
  tags: PostTag[];
  blocks: PostBlock[];
};

export const formatPublicationDate = (date: Date): string =>
  new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Paris',
  }).format(date);
