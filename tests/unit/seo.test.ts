import { describe, expect, it } from 'vitest';
import { pageTitle, withBase } from '../../src/lib/seo';

describe('pageTitle', () => {
  it('suffixe le nom du site, sauf pour l’accueil', () => {
    expect(pageTitle('Tilt', 'Blog')).toBe('Blog | Tilt');
    expect(pageTitle('Tilt')).toBe('Tilt');
  });
});

describe('withBase', () => {
  it('ne double ni ne perd les barres obliques', () => {
    expect(withBase('/', '/blog')).toBe('/blog');
    expect(withBase('/website/', 'blog')).toBe('/website/blog');
  });
});
