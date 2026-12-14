import { withBase } from '../../domain/url/with-base';

export const absoluteUrl = (site: URL, path: string): string =>
  new URL(withBase(import.meta.env.BASE_URL, path), site).href;
