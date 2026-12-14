import {
  matches,
  type Criteria,
  type Filterable,
  type FilterName,
} from '../../domain/atlas/filtering';

const checkedValues = (menu: HTMLElement) =>
  new Set(
    [...menu.querySelectorAll<HTMLInputElement>('input:checked')].map((input) => input.value),
  );

const readCriteria = (toolbar: HTMLElement): Criteria => {
  const menus = [...toolbar.querySelectorAll<HTMLElement>('[data-filter]')];
  const selected = menus.map((menu) => [menu.dataset.filter as FilterName, checkedValues(menu)]);
  return {
    query: toolbar.querySelector<HTMLInputElement>('[data-search]')!.value,
    selected: Object.fromEntries(selected),
  };
};

const showSelectionCounts = (toolbar: HTMLElement, { selected }: Criteria) => {
  toolbar.querySelectorAll<HTMLElement>('[data-filter]').forEach((menu) => {
    const badge = menu.querySelector<HTMLElement>('[data-selected]')!;
    const size = selected[menu.dataset.filter as FilterName]?.size ?? 0;
    badge.textContent = String(size);
    badge.hidden = size === 0;
  });
};

const setUpExplorer = (view: HTMLElement, onChange: (shown: Set<string>) => void) => {
  const toolbar = view.querySelector<HTMLElement>('[data-toolbar]')!;
  const items = [...view.querySelectorAll<HTMLElement>('[data-item]')].map((element) => ({
    element,
    filterable: JSON.parse(element.dataset.filterable!) as Filterable,
  }));

  const apply = () => {
    const criteria = readCriteria(toolbar);
    items.forEach(({ element, filterable }) => {
      element.hidden = !matches(filterable, criteria);
    });
    const shown = items.filter(({ element }) => !element.hidden);
    showSelectionCounts(toolbar, criteria);
    view.querySelector('[data-count]')!.textContent = view.dataset.countTemplate!.replace(
      '{shown}',
      String(shown.length),
    );
    view.querySelector<HTMLElement>('[data-empty]')!.hidden = shown.length > 0;
    onChange(new Set(shown.map(({ element }) => element.dataset.item!)));
  };

  toolbar.addEventListener('input', apply);
  toolbar.querySelector('[data-reset]')!.addEventListener('click', () => {
    toolbar.querySelectorAll('input').forEach((input) => {
      input.checked = false;
      if (input.type === 'search') input.value = '';
    });
    apply();
  });
};

const dimMarkers = (shown: Set<string>) => {
  document.querySelectorAll('[data-marker]').forEach((marker) => {
    const dimmed = !shown.has(marker.getAttribute('data-marker')!);
    marker.setAttribute('aria-disabled', String(dimmed));
    marker.setAttribute('tabindex', dimmed ? '-1' : '0');
  });
};

const closeMenus = (keep: Node | null) => {
  document.querySelectorAll<HTMLDetailsElement>('details[data-filter][open]').forEach((menu) => {
    if (!keep || !menu.contains(keep)) menu.open = false;
  });
};

export const setUpExplorers = () => {
  document.querySelectorAll<HTMLElement>('[data-view][data-count-template]').forEach((view) => {
    setUpExplorer(view, view.dataset.view === 'associations' ? dimMarkers : () => {});
  });
  document.addEventListener('click', (event) => closeMenus(event.target as Node));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenus(null);
  });
};
