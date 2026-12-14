// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.SITE_URL || 'https://mouvement-tilt.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  redirects: { '/home': '/' },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
  // GitHub Pages cannot send HTTP headers, so the CSP is delivered as a <meta> tag.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        'frame-src https://www.youtube-nocookie.com',
      ],
    },
  },
});
