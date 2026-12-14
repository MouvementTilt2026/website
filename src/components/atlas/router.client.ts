import { parseRoute, viewHref, type View } from '../../domain/atlas/route';

let currentView: View | undefined;
let requestedPractice: number | undefined;

const setCurrent = (selector: string, isCurrent: (element: HTMLElement) => boolean) => {
  document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
    if (isCurrent(element)) element.setAttribute('aria-current', 'page');
    else element.removeAttribute('aria-current');
  });
};

const revealClampedTexts = () => {
  document.querySelectorAll<HTMLElement>('[data-clamped]').forEach((text) => {
    const more = text.parentElement!.querySelector<HTMLElement>('[data-more]')!;
    more.hidden = text.scrollHeight - text.clientHeight <= 2;
  });
};

const updateBanner = (view: View) => {
  const banner = document.querySelector<HTMLElement>('[data-banner]')!;
  banner.hidden = view !== 'associations' && view !== 'practices';
  if (banner.hidden) return;
  banner.dataset.banner = view;
  banner.querySelectorAll<HTMLElement>('[data-banner-part]').forEach((part) => {
    part.hidden = part.dataset.bannerPart !== view;
  });
  setCurrent('[data-view-option]', (option) => option.dataset.viewOption === view);
};

const showView = (view: View) => {
  if (view === currentView) return;
  const isNavigation = currentView !== undefined;
  currentView = view;
  document.querySelectorAll<HTMLElement>('[data-view]').forEach((section) => {
    section.hidden = section.dataset.view !== view;
  });
  const tab = view === 'practices' ? 'associations' : view;
  setCurrent('[data-tab]', (element) => element.dataset.tab === tab);
  updateBanner(view);
  if (view === 'practices') document.fonts.ready.then(revealClampedTexts);
  if (isNavigation) window.scrollTo({ top: 0, behavior: 'smooth' });
};

const highlightPractice = (sheet: HTMLElement, position: number) => {
  sheet.querySelector('[data-practices-anchor]')!.scrollIntoView({ block: 'start' });
  sheet.querySelectorAll('ol > li')[position]?.setAttribute('data-highlighted', '');
};

const openSheet = (slug: string) => {
  const sheet = document.querySelector<HTMLDialogElement>(`[data-sheet="${CSS.escape(slug)}"]`);
  if (!sheet || sheet.open) return;
  showView(currentView ?? 'associations');
  sheet.showModal();
  sheet.scrollTop = 0;
  if (requestedPractice !== undefined) highlightPractice(sheet, requestedPractice);
  requestedPractice = undefined;
};

const closeSheets = () => {
  document.querySelectorAll<HTMLDialogElement>('dialog[open]').forEach((sheet) => sheet.close());
};

const applyRoute = () => {
  const isAnchor = location.hash !== '' && !location.hash.startsWith('#/');
  if (isAnchor && currentView) return;
  const route = parseRoute(decodeURIComponent(location.hash));
  if ('association' in route) return openSheet(route.association);
  closeSheets();
  showView(route.view);
};

const onSheetClosed = (sheet: HTMLDialogElement) => {
  sheet.querySelectorAll('[data-highlighted]').forEach((item) => {
    item.removeAttribute('data-highlighted');
  });
  const route = parseRoute(location.hash);
  if (!('association' in route) || route.association !== sheet.dataset.sheet) return;
  history.pushState(null, '', viewHref(currentView!));
};

export const setUpRouter = () => {
  document.querySelectorAll<HTMLDialogElement>('[data-sheet]').forEach((sheet) => {
    sheet.addEventListener('close', () => onSheetClosed(sheet));
    sheet.addEventListener('click', (event) => {
      if (event.target === sheet) sheet.close();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-practice]').forEach((link) => {
    link.addEventListener('click', () => {
      requestedPractice = Number(link.dataset.practice);
    });
  });
  window.addEventListener('hashchange', applyRoute);
  applyRoute();
};
