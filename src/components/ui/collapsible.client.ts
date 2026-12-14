document.querySelectorAll('[data-collapsible]').forEach((container) => {
  const toggle = container.querySelector('[data-collapsible-toggle]');
  toggle?.addEventListener('click', () => {
    const open = container.toggleAttribute('data-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
});
