import { existsSync, globSync, readFileSync, statSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const base = (process.env['BASE_PATH'] ?? '/').replace(/\/+$/, '');
const isRedirect = (file: string) => readFileSync(file, 'utf8').includes('http-equiv="refresh"');
const pages = globSync('dist/**/*.html').filter(
  (file) => !file.startsWith('dist/admin/') && !isRedirect(file),
);

const isFile = (path: string) => existsSync(path) && statSync(path).isFile();

const resolves = (url: string) => {
  const path = decodeURI(url.split(/[?#]/)[0]!).slice(base.length) || '/';
  return [path, `${path}/index.html`, `${path}.html`].some((candidate) =>
    isFile(`dist${candidate}`),
  );
};

const capture = (html: string, pattern: RegExp) =>
  [...html.matchAll(pattern)].map((match) => match[1]!);

describe.each(pages)('%s', (page) => {
  const html = readFileSync(page, 'utf8');

  it('has the required language and SEO tags', () => {
    expect(html).toContain('<html lang="fr"');
    expect(html).toMatch(/<title>[^<]+<\/title>/);
    expect(html).toMatch(/<meta name="description" content="[^"]+"/);
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
  });

  it('has sharing tags and valid structured data', () => {
    const [image] = capture(html, /<meta property="og:image" content="([^"]+)"/g);
    expect(isFile(`dist${decodeURI(new URL(image!).pathname).slice(base.length)}`)).toBe(true);
    const data = capture(html, /<script type="application\/ld\+json">(.*?)<\/script>/gs);
    expect(() => data.map((block) => JSON.parse(block))).not.toThrow();
  });

  it('has no broken internal link or asset', () => {
    const urls = capture(html, /(?:href|src)="(\/(?!\/)[^"]*)"/g);
    expect(urls.filter((url) => !resolves(url))).toEqual([]);
  });

  it('only serves webp or svg images', () => {
    const sources = capture(html, /<img[^>]+src="([^"]+)"/g);
    expect(sources.filter((src) => !/\.(webp|svg)($|\?)|^data:/.test(src))).toEqual([]);
  });
});

it('publishes sitemap, robots.txt, 404, version and admin', () => {
  const expected = [
    'sitemap-index.xml',
    'sitemap.xml',
    'robots.txt',
    '404.html',
    'version.json',
    'admin/sveltia-cms.js',
  ];
  expect(expected.filter((file) => !isFile(`dist/${file}`))).toEqual([]);
});
