import type { APIRoute } from 'astro';
import { absoluteUrl } from '../infrastructure/seo/absolute-url';

// Search engines know the previous site's sitemap at this address.
export const GET: APIRoute = ({ site }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${absoluteUrl(site!, '/sitemap-0.xml')}</loc></sitemap></sitemapindex>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
