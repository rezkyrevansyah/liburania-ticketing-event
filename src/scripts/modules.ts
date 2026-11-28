// Pilihan modul (Ticketing/Event): tab, tautan modul, hash #ticketing/#event, dan pesan WhatsApp modul aktif.
// Semua konten kedua modul sudah ada di HTML; skrip ini hanya memilih mana yang tampil.
import { demoUrlFor, pricingUrlFor } from '../data/site';
import { track } from './analytics';

type ModuleId = 'ticketing' | 'event';
const isModule = (v: string | undefined): v is ModuleId => v === 'ticketing' || v === 'event';

const $$ = <T extends HTMLElement>(sel: string) => [...document.querySelectorAll<T>(sel)];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const switcher = document.querySelector<HTMLElement>('[data-switch]');
const tabs = $$<HTMLButtonElement>('[data-tab]');
const panels = $$<HTMLElement>('[data-module-panel]');
const productOf = (id: ModuleId) => tabs.find((t) => t.dataset.tab === id)?.dataset.product ?? '';
let current: ModuleId = 'ticketing';

function showPanels(id: ModuleId) {
  for (const panel of panels) {
    const active = panel.dataset.modulePanel === id;
    panel.toggleAttribute('data-inactive', !active);
    if (!active) continue;
    panel.classList.remove('is-entering');
    void panel.offsetWidth; // mulai ulang animasi
    panel.classList.add('is-entering');
  }
}

function setModule(id: ModuleId, source: string) {
  const changed = id !== current;
  current = id;
  document.documentElement.dataset.module = id;
  switcher?.setAttribute('data-active', id);
  for (const tab of tabs) {
    const selected = tab.dataset.tab === id;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
  $$<HTMLAnchorElement>('[data-nav-link][data-module-link]').forEach((a) =>
    a.dataset.moduleLink === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'),
  );
  // Setelah pengunjung memilih, pesan WhatsApp menyebut modul yang aktif.
  const product = productOf(id);
  $$<HTMLAnchorElement>('[data-demo-link]').forEach((a) => (a.href = demoUrlFor(product)));
  $$<HTMLAnchorElement>('[data-pricing-link]').forEach((a) => (a.href = pricingUrlFor(product)));
  if (changed) showPanels(id);
  track('module_select', { module: id, source_section: source });
}

function goToModule(id: ModuleId, source: string, smooth = true) {
  setModule(id, source);
  history.replaceState(null, '', `#${id}`);
  document.getElementById(id)?.scrollIntoView({ behavior: smooth && !reducedMotion.matches ? 'smooth' : 'auto' });
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => isModule(tab.dataset.tab) && setModule(tab.dataset.tab, 'tab'));
  tab.addEventListener('keydown', (e) => {
    const keys: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = tabs[(keys[e.key] + tabs.length) % tabs.length];
    next.focus();
    if (isModule(next.dataset.tab)) setModule(next.dataset.tab, 'tab');
  });
});

$$<HTMLAnchorElement>('[data-module-link]').forEach((link) =>
  link.addEventListener('click', (e) => {
    const id = link.dataset.moduleLink;
    if (!isModule(id)) return;
    e.preventDefault();
    goToModule(id, link.dataset.source ?? 'link');
  }),
);

const fromHash = () => {
  const id = location.hash.slice(1);
  if (isModule(id)) goToModule(id, 'url', false);
};
window.addEventListener('hashchange', fromHash);
fromHash();
