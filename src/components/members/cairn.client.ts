document.querySelectorAll('[data-cairn]').forEach((cairn) => {
  const ranks = [...cairn.querySelectorAll<HTMLElement>('[data-rank]')];
  const shapes = [...cairn.querySelectorAll<SVGElement>('[data-rank-shape]')];

  const select = (level: number) => {
    ranks.forEach((rank) =>
      rank.toggleAttribute('data-active', Number(rank.dataset['rank']) === level),
    );
    shapes.forEach((shape) =>
      shape.toggleAttribute('data-off', Number(shape.dataset['rankShape']) > level),
    );
  };

  ranks.forEach((rank) => {
    const activate = () => select(Number(rank.dataset['rank']));
    rank.addEventListener('mouseenter', activate);
    rank.addEventListener('focus', activate);
    rank.addEventListener('click', activate);
  });
  select(ranks.length - 1);
});
