export const POSTS_PER_PAGE = 9;
const MAX_VISIBLE_PAGES = 5;

export interface ListedPost {
  tags: string[];
}

export const filterByTag = <Post extends ListedPost>(posts: Post[], tag: string): Post[] =>
  tag ? posts.filter((post) => post.tags.includes(tag)) : posts;

export const countPages = (total: number): number => Math.max(1, Math.ceil(total / POSTS_PER_PAGE));

export const paginate = <Post>(posts: Post[], page: number): Post[] =>
  posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

export const clampPage = (requested: string | null, pages: number): number =>
  Math.min(Math.max(Number.parseInt(requested ?? '', 10) || 1, 1), pages);

const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, index) => from + index);

export const visiblePages = (current: number, total: number): (number | 'gap')[] => {
  if (total <= MAX_VISIBLE_PAGES) return range(1, total);
  if (current <= 3) return [...range(1, 4), 'gap', total];
  if (current >= total - 2) return [1, 'gap', ...range(total - 3, total)];
  return [1, 'gap', ...range(current - 1, current + 1), 'gap', total];
};
