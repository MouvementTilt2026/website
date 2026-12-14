import { describe, expect, it } from 'vitest';
import { resolveHref } from '../../../src/domain/url/link-target';

describe('resolveHref', () => {
  it('prefixes internal paths with the base', () => {
    expect(resolveHref('/website/', '/blog')).toBe('/website/blog');
  });

  it('leaves external addresses and anchors untouched', () => {
    expect(resolveHref('/website/', 'https://luma.com')).toBe('https://luma.com');
    expect(resolveHref('/website/', '#section5')).toBe('#section5');
  });
});
