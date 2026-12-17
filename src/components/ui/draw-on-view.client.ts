const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.setAttribute('data-drawn', '');
      observer.unobserve(entry.target);
    }
  },
  { rootMargin: '0px 0px -20% 0px' },
);

document.querySelectorAll('[data-draw-on-view]').forEach((element) => observer.observe(element));
