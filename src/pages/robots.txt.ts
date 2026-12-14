import type { APIRoute } from 'astro';
import { withBase } from '../lib/seo';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(withBase(import.meta.env.BASE_URL, 'sitemap-index.xml'), site);
  const rule = process.env['NOINDEX'] === 'true' ? 'Disallow: /' : 'Allow: /';
  return new Response(`User-agent: *\n${rule}\n\nSitemap: ${sitemap}\n`);
};
