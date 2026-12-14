document.querySelectorAll<HTMLElement>('[data-progress]').forEach((progress) => {
  const percent = Number(progress.dataset['progress']);
  const line = progress.querySelector<SVGPathElement>('[data-progress-line]')!;
  const label = progress.querySelector('[data-progress-label]')!;
  const length = line.getTotalLength();
  const end = line.getPointAtLength((percent / 100) * (length / 1));
  label.setAttribute('x', String(end.x + 20));
  label.setAttribute('y', String(end.y + 10));
});
