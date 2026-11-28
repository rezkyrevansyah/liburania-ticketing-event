// Section dan grup kartu muncul halus sekali saat masuk layar. Tanpa skrip ini konten langsung terlihat.
const targets = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reducedMotion || !('IntersectionObserver' in window)) {
  targets.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        // Elemen yang sudah terlewat (mis. lompat lewat tautan) langsung ditampilkan.
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
  );
  targets.forEach((el) => observer.observe(el));
}

export {};
