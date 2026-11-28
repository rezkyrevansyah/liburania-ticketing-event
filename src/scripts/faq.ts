// Buka/tutup FAQ (<details>) dengan animasi tinggi dan fade yang halus. Tanpa JS atau saat
// prefers-reduced-motion aktif, <details> tetap bekerja seperti biasa (langsung terbuka/tertutup).
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const timing = { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' };

document.querySelectorAll<HTMLDetailsElement>('details.faq').forEach((details) => {
  const summary = details.querySelector('summary');
  const found = details.querySelector<HTMLElement>('.faq-body');
  if (!summary || !found) return;
  const body: HTMLElement = found;

  let running: Animation | null = null;

  function run(from: number, to: number, opening: boolean) {
    running?.cancel();
    details.style.overflow = 'hidden';
    running = details.animate({ height: [`${from}px`, `${to}px`] }, timing);
    body.animate(
      opening
        ? { opacity: [0, 1], transform: ['translateY(-6px)', 'none'] }
        : { opacity: [1, 0], transform: ['none', 'translateY(-6px)'] },
      timing,
    );
    running.onfinish = () => {
      running = null;
      details.style.overflow = '';
      if (!opening) {
        details.open = false;
        details.removeAttribute('data-closing');
      }
    };
  }

  summary.addEventListener('click', (e) => {
    if (reducedMotion.matches) return;
    e.preventDefault();
    // Tinggi saat ini (termasuk bila animasi sebelumnya masih berjalan), lalu batalkan animasinya.
    const current = details.offsetHeight;
    const closing = details.hasAttribute('data-closing');
    running?.cancel();

    if (!details.open || closing) {
      details.removeAttribute('data-closing');
      details.open = true;
      run(current, details.offsetHeight, true);
    } else {
      details.setAttribute('data-closing', '');
      run(current, details.offsetHeight - body.offsetHeight, false);
    }
  });
});

export {};
