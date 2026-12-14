const SCROLL_MARGIN = 200;

document.querySelectorAll('[data-timeline]').forEach((timeline) => {
  const entries = [...timeline.querySelectorAll<HTMLElement>('[data-timeline-entry]')];
  const panels = [...timeline.querySelectorAll<HTMLElement>('[data-timeline-panel]')];

  const select = (selected: number) => {
    entries.forEach((entry, index) => {
      entry.toggleAttribute('data-selected', index === selected);
      entry.querySelector('button')?.setAttribute('aria-pressed', String(index === selected));
    });
    panels.forEach((panel, index) => (panel.hidden = index !== selected));
  };

  const reveal = () => {
    const area = timeline.querySelector('[data-timeline-panels]')!;
    const top = area.getBoundingClientRect().top + window.scrollY - SCROLL_MARGIN;
    window.scrollTo({ top });
  };

  entries.forEach((entry, index) => {
    entry.addEventListener('mouseenter', () => select(index));
    entry.addEventListener('click', () => {
      select(index);
      reveal();
    });
  });
  select(0);
});
