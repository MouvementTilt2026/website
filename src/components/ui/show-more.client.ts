document.querySelectorAll('[data-show-more]').forEach((container) => {
  container.setAttribute('data-collapsed', '');
  container.querySelector('[data-show-more-button]')?.addEventListener('click', () => {
    container.removeAttribute('data-collapsed');
  });
});
