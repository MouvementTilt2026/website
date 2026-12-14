const setOpen = (container: Element, toggle: Element, open: boolean) => {
  container.toggleAttribute('data-open', open);
  toggle.setAttribute('aria-expanded', String(open));
};

const bindDisclosure = (container: HTMLElement, toggle: HTMLElement) => {
  const isOpen = () => container.hasAttribute('data-open');

  toggle.addEventListener('click', () => setOpen(container, toggle, !isOpen()));
  container.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !isOpen()) return;
    setOpen(container, toggle, false);
    toggle.focus();
    event.stopPropagation();
  });
  container.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !container.contains(event.relatedTarget as Node)) {
      setOpen(container, toggle, false);
    }
  });
};

const bindAll = (containerSelector: string, toggleSelector: string) => {
  document.querySelectorAll<HTMLElement>(containerSelector).forEach((container) => {
    const toggle = container.querySelector<HTMLElement>(toggleSelector);
    if (toggle) bindDisclosure(container, toggle);
  });
};

bindAll('[data-submenu]', '[data-submenu-toggle]');
bindAll('[data-menu]', '[data-menu-toggle]');

// A submenu shown on mouse over must be closable without moving the pointer.
const submenus = [...document.querySelectorAll<HTMLElement>('[data-submenu]')];

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  submenus
    .filter((submenu) => submenu.matches(':hover, :focus-within'))
    .forEach((submenu) => submenu.setAttribute('data-dismissed', ''));
});

submenus.forEach((submenu) => {
  const restore = () => submenu.removeAttribute('data-dismissed');
  submenu.addEventListener('mouseleave', restore);
  submenu.addEventListener('click', restore);
});
