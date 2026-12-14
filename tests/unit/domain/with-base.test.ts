import { describe, expect, it } from 'vitest';
import { withBase } from '../../../src/domain/url/with-base';

describe('withBase', () => {
  it('neither doubles nor drops slashes', () => {
    expect(withBase('/', '/blog')).toBe('/blog');
    expect(withBase('/website/', 'blog')).toBe('/website/blog');
  });
});
