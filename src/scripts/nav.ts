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
window.matchMedia('(width >= 64rem)').addEventListener('change', () => setMenu(false));

/* Scrollspy: menu section (Fitur, Untuk Siapa, Harga) aktif saat section-nya melewati 40% tinggi layar. */
const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]:not([data-module-link])')];
const targets = links.map((a) => document.querySelector<HTMLElement>(a.hash));
let active = -1;
let ticking = false;

function update() {
  ticking = false;
  const line = window.innerHeight * 0.4;
  let next = -1;
  targets.forEach((el, i) => {
    if (!el) return;
    const box = el.getBoundingClientRect();
    if (box.top <= line && box.bottom > line) next = i;
  });
  if (next === active) return;
  active = next;
  document.documentElement.toggleAttribute('data-spy', next !== -1);
  links.forEach((a, i) => (i === next ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));
}

window.addEventListener(
  'scroll',
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  },
  { passive: true },
);
update();

export {};
