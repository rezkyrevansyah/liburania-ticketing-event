// Menu ponsel dan penanda menu aktif (scrollspy) di header.
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const panel = document.querySelector<HTMLElement>('[data-menu-panel]');

function setMenu(open: boolean) {
  if (!toggle || !panel) return;
  panel.toggleAttribute('data-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  toggle.querySelector('.menu-open')?.classList.toggle('hidden', open);
  toggle.querySelector('.menu-close')?.classList.toggle('hidden', !open);
}

toggle?.addEventListener('click', () => setMenu(!panel?.hasAttribute('data-open')));
panel?.querySelectorAll('[data-menu-link], a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && panel?.hasAttribute('data-open')) {
    setMenu(false);
    toggle?.focus();
  }
});
window.matchMedia('(width >= 80rem)').addEventListener('change', () => setMenu(false));

/* Scrollspy: menu section aktif saat section-nya melewati 40% tinggi layar. */
const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')];
const targets = links.map((a) => document.querySelector<HTMLElement>(a.hash));
const desktopNav = window.matchMedia('(width >= 80rem)');
let active = -1;
let ticking = false;

function setActive(next: number) {
  if (next === active) return;
  active = next;
  document.documentElement.toggleAttribute('data-spy', next !== -1);
  links.forEach((a, i) => (i === next ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));
}

function updateFallback() {
  ticking = false;
  const line = window.innerHeight * 0.4;
  let next = -1;
  targets.forEach((el, i) => {
    if (!el) return;
    const box = el.getBoundingClientRect();
    if (box.top <= line && box.bottom > line) next = i;
  });
  setActive(next);
}

function scheduleFallback() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(updateFallback);
}

let observer: IntersectionObserver | undefined;
const visibleTargets = new Set<number>();

function observeActiveSection() {
  observer?.disconnect();
  observer = undefined;
  visibleTargets.clear();
  window.removeEventListener('scroll', scheduleFallback);

  if (!desktopNav.matches) {
    setActive(-1);
    return;
  }

  if (typeof IntersectionObserver === 'undefined') {
    updateFallback();
    window.addEventListener('scroll', scheduleFallback, { passive: true });
    return;
  }

  const line = Math.floor(window.innerHeight * 0.4);
  const bottom = Math.max(0, window.innerHeight - line - 1);
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const index = targets.findIndex((target) => target === entry.target);
        if (index === -1) return;
        if (entry.isIntersecting) visibleTargets.add(index);
        else visibleTargets.delete(index);
      });
      setActive(Math.max(-1, ...visibleTargets));
    },
    { rootMargin: `-${line}px 0px -${bottom}px 0px`, threshold: 0 },
  );
  targets.forEach((target) => target && observer?.observe(target));
}

desktopNav.addEventListener('change', observeActiveSection);
window.addEventListener('resize', observeActiveSection, { passive: true });
observeActiveSection();

export {};
