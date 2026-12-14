import { describe, expect, it } from 'vitest';
import { buildPageTitle } from '../../../src/domain/seo/page-title';

describe('buildPageTitle', () => {
  it('suffixes the site name, except on the home page', () => {
    expect(buildPageTitle('Tilt', 'Blog')).toBe('Blog | Tilt');
    expect(buildPageTitle('Tilt')).toBe('Tilt');
  });
});
