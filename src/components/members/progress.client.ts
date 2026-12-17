const START_DELAY_MS = 300;

const progressObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const progress = entry.target;
      setTimeout(() => progress.setAttribute('data-drawn', ''), START_DELAY_MS);
      progressObserver.unobserve(progress);
    }
  },
  { rootMargin: '0px 0px -25% 0px' },
);

document.querySelectorAll<HTMLElement>('[data-progress]').forEach((progress) => {
  const percent = Number(progress.dataset['progress']);
  const line = progress.querySelector<SVGPathElement>('[data-progress-line]')!;
  const label = progress.querySelector('[data-progress-label]')!;
  const end = line.getPointAtLength((percent / 100) * line.getTotalLength());
  label.setAttribute('x', String(end.x + 20));
  label.setAttribute('y', String(end.y + 10));
  progressObserver.observe(progress);
});
