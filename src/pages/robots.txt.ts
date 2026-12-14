import type { APIRoute } from 'astro';
import { withBase } from '../domain/url/with-base';
import { isIndexingDisabled } from '../infrastructure/config/environment';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(withBase(import.meta.env.BASE_URL, 'sitemap-index.xml'), site);
  const rule = isIndexingDisabled() ? 'Disallow: /' : 'Allow: /';
  return new Response(`User-agent: *\n${rule}\n\nSitemap: ${sitemap}\n`);
};
