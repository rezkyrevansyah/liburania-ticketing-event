// Tab generik untuk grup [data-tabs] (fitur, jenis destinasi, skala event).
// Semua panel sudah ada di HTML; tanpa JS semuanya tampil berurutan. Tautan "#id-panel" membuka tab terkait.
import { track } from './analytics';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function select(tab: HTMLElement, focus = false) {
  const group = tab.closest<HTMLElement>('[data-tabs]');
  if (!group) return;
  const tabs = [...group.querySelectorAll<HTMLElement>('[role="tab"]')];
  for (const t of tabs) {
    const selected = t === tab;
    t.setAttribute('aria-selected', String(selected));
    t.tabIndex = selected ? 0 : -1;
  }
  for (const panel of group.querySelectorAll<HTMLElement>('[data-tab-panel]')) {
    const active = panel.id === tab.getAttribute('aria-controls');
    if (active === !panel.hasAttribute('data-inactive')) continue;
    panel.toggleAttribute('data-inactive', !active);
    if (!active) continue;
    panel.classList.remove('is-entering');
    void panel.offsetWidth; // mulai ulang animasi
    panel.classList.add('is-entering');
  }
  if (focus) tab.focus();
  track('tab_select', { group: group.dataset.tabs, tab: tab.dataset.tab });
}

const arrowStep: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((group) => {
  const tabs = [...group.querySelectorAll<HTMLElement>('[role="tab"]')];
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      let next = -1;
      if (e.key in arrowStep) next = (i + arrowStep[e.key] + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next === -1) return;
      e.preventDefault();
      select(tabs[next], true);
    });
  });
});

/** Membuka tab milik panel `#id`, lalu menggulir ke grupnya. Mengembalikan false bila hash bukan panel tab. */
function openFromHash(hash: string, smooth: boolean) {
  const panel = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
  if (!panel?.matches('[data-tab-panel]')) return false;
  const tab = document.querySelector<HTMLElement>(`[role="tab"][aria-controls="${panel.id}"]`);
  if (tab) select(tab);
  panel.closest('[data-tabs]')?.scrollIntoView({ behavior: smooth && !reducedMotion.matches ? 'smooth' : 'auto' });
  return true;
}

document.addEventListener('click', (e) => {
  const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!link || !openFromHash(link.hash, true)) return;
  e.preventDefault();
  history.replaceState(null, '', link.hash);
});
window.addEventListener('hashchange', () => openFromHash(location.hash, false));
openFromHash(location.hash, false);
