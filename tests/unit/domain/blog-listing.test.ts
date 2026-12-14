import { describe, expect, it } from 'vitest';
import {
  clampPage,
  countPages,
  filterByTag,
  paginate,
  visiblePages,
} from '../../../src/domain/blog/listing';

const posts = Array.from({ length: 20 }, (_, index) => ({
  id: index,
  tags: index % 2 ? ['actualites'] : ['temoignages'],
}));

describe('blog listing', () => {
  it('filters by tag, then shows nine posts per page', () => {
    const news = filterByTag(posts, 'actualites');

    expect(news).toHaveLength(10);
    expect(countPages(news.length)).toBe(2);
    expect(paginate(news, 2).map((post) => post.id)).toEqual([19]);
  });

  it('ignores a page number that does not exist', () => {
    expect(clampPage('12', 3)).toBe(3);
    expect(clampPage('abc', 3)).toBe(1);
  });

  it('shortens long page lists around the current page', () => {
    expect(visiblePages(1, 4)).toEqual([1, 2, 3, 4]);
    expect(visiblePages(5, 9)).toEqual([1, 'gap', 4, 5, 6, 'gap', 9]);
  });
});
