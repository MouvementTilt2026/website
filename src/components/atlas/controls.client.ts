import { associationHref } from '../../domain/atlas/route';

const setUpTheme = () => {
  const toggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]')!;
  toggle.addEventListener('click', () => {
    const light = document.body.dataset.theme !== 'light';
    document.body.dataset.theme = light ? 'light' : 'dark';
    toggle.setAttribute('aria-pressed', String(light));
  });
};

const confirmCopy = (button: HTMLButtonElement) => {
  const label = button.getAttribute('aria-label')!;
  const [icon, check] = [button.querySelector('svg')!, button.querySelector('[data-copied]')!];
  const toggle = (copied: boolean) => {
    button.setAttribute('aria-label', copied ? 'Lien copié' : label);
    icon.toggleAttribute('hidden', copied);
    check.toggleAttribute('hidden', !copied);
  };
  toggle(true);
  setTimeout(() => toggle(false), 1400);
};

const setUpCopy = () => {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const url = `${location.origin}${location.pathname}${associationHref(button.dataset.copy!)}`;
      await navigator.clipboard.writeText(url);
      confirmCopy(button);
    });
  });
};

const setUpMapTip = () => {
  const map = document.querySelector<HTMLElement>('[data-map]')!;
  const tip = map.querySelector<HTMLElement>('[data-map-tip]')!;
  map.querySelectorAll<SVGAElement>('[data-marker]').forEach((marker) => {
    const show = (x: number, y: number) => {
      const area = map.getBoundingClientRect();
      tip.textContent = marker.dataset.name!;
      tip.style.left = `${x - area.left}px`;
      tip.style.top = `${y - area.top}px`;
      tip.hidden = false;
    };
    marker.addEventListener('mousemove', (event) => show(event.clientX, event.clientY));
    marker.addEventListener('focus', () => {
      const { left, top, width } = marker.getBoundingClientRect();
      show(left + width / 2, top);
    });
    for (const type of ['mouseleave', 'blur']) {
      marker.addEventListener(type, () => (tip.hidden = true));
    }
  });
};

export const setUpControls = () => {
  setUpTheme();
  setUpCopy();
  setUpMapTip();
};
