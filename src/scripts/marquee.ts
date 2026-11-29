const marquees = [...document.querySelectorAll<HTMLElement>('[data-marquee]')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reducedMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => entry.target.toggleAttribute('data-paused', !entry.isIntersecting));
    },
    { rootMargin: '120px 0px' },
  );

  marquees.forEach((marquee) => {
    marquee.setAttribute('data-paused', '');
    observer.observe(marquee);
  });
}

export {};
