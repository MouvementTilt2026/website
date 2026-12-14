import { existsSync, globSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// Contrôles transverses sur le site construit : ils valent pour toute page ajoutée.
const base = (process.env['BASE_PATH'] ?? '/').replace(/\/+$/, '');
const pages = globSync('dist/**/*.html').filter((f) => !f.startsWith('dist/admin/'));
const read = (f: string) => readFileSync(f, 'utf8');

const resolves = (url: string) => {
  const path = decodeURI(url.split(/[?#]/)[0]!).slice(base.length) || '/';
  return ['', 'index.html', '.html'].some((suffix) => {
    const file = `dist${path.replace(/\/$/, '/')}${suffix}`;
    return existsSync(file) && !file.endsWith('/');
  });
};

describe.each(pages)('%s', (page) => {
  const html = read(page);

  it('a les balises SEO et de langue indispensables', () => {
    expect(html).toContain('<html lang="fr"');
    expect(html).toMatch(/<title>[^<]+<\/title>/);
    expect(html).toMatch(/<meta name="description" content="[^"]+"/);
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
  });

  it('n’a aucun lien ou fichier interne cassé', () => {
    const urls = [...html.matchAll(/(?:href|src)="(\/(?!\/)[^"]*)"/g)].map((m) => m[1]!);
    expect(urls.filter((u) => !resolves(u))).toEqual([]);
  });

  it('ne sert que des images webp ou svg', () => {
    const images = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1]!);
    expect(images.filter((src) => !/\.(webp|svg)($|\?)|^data:/.test(src))).toEqual([]);
  });
});

it('publie sitemap, robots.txt, 404, version et administration', () => {
  for (const f of [
    'sitemap-index.xml',
    'robots.txt',
    '404.html',
    'version.json',
    'admin/sveltia-cms.js',
  ]) {
    expect(existsSync(`dist/${f}`), f).toBe(true);
  }
});
