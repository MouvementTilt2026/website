import {
  clampPage,
  countPages,
  filterByTag,
  paginate,
  visiblePages,
} from '../../domain/blog/listing';

const PAGE_CLASSES =
  'block px-3 py-2 text-fluid-md font-bold aria-[current=page]:underline aria-[current=page]:underline-offset-4';

const root = document.querySelector<HTMLElement>('[data-blog]')!;
const posts = [...root.querySelectorAll<HTMLElement>('[data-post]')].map((element) => ({
  element,
  tags: element.dataset['post']!.split(' '),
}));
const filters = [...root.querySelectorAll<HTMLAnchorElement>('[data-tag]')];
const pagination = root.querySelector<HTMLElement>('[data-pagination]')!;
const basePath = window.location.pathname;

const address = (tag: string, page: number) => {
  const query = new URLSearchParams();
  if (tag) query.set('tag', tag);
  if (page > 1) query.set('page', String(page));
  return query.size ? `${basePath}?${query}` : basePath;
};

const pageItem = (entry: number | 'gap', tag: string, current: number) => {
  const item = document.createElement('li');
  const element = document.createElement(entry === 'gap' ? 'span' : 'a');
  element.className = PAGE_CLASSES;
  element.textContent = entry === 'gap' ? '...' : String(entry);
  if (entry !== 'gap') element.setAttribute('href', address(tag, entry));
  if (entry === current) element.setAttribute('aria-current', 'page');
  item.append(element);
  return item;
};

const setArrow = (selector: string, tag: string, page: number, enabled: boolean) => {
  const arrow = pagination.querySelector<HTMLAnchorElement>(selector)!;
  arrow.setAttribute('aria-disabled', String(!enabled));
  if (enabled) arrow.href = address(tag, page);
  else arrow.removeAttribute('href');
};

const render = () => {
  const query = new URLSearchParams(window.location.search);
  const tag = query.get('tag') ?? '';
  const matching = filterByTag(posts, tag);
  const total = countPages(matching.length);
  const page = clampPage(query.get('page'), total);
  const shown = new Set(paginate(matching, page));

  posts.forEach((post) => (post.element.hidden = !shown.has(post)));
  filters.forEach((filter) => {
    if (filter.dataset['tag'] === tag) filter.setAttribute('aria-current', 'true');
    else filter.removeAttribute('aria-current');
  });
  root.querySelector('[data-empty]')!.toggleAttribute('hidden', matching.length > 0);
  root.querySelector('[data-count]')!.textContent =
    `${matching.length} article(s), page ${page} sur ${total}`;

  pagination.hidden = total <= 1;
  pagination
    .querySelector('[data-pages]')!
    .replaceChildren(...visiblePages(page, total).map((entry) => pageItem(entry, tag, page)));
  setArrow('[data-previous]', tag, page - 1, page > 1);
  setArrow('[data-next]', tag, page + 1, page < total);
};

root.addEventListener('click', (event) => {
  const link = (event.target as Element).closest<HTMLAnchorElement>(
    '[data-tag], [data-pagination] a[href]',
  );
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  window.history.pushState(null, '', link.href);
  render();
});
window.addEventListener('popstate', render);
render();
