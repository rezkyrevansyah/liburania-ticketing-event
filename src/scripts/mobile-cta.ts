// Bar CTA bawah di ponsel: tampil setelah tombol demo hero terlewati, sembunyi saat CTA penutup atau footer terlihat.
const bar = document.querySelector<HTMLElement>('[data-mobile-cta]');
const heroCta = document.querySelector<HTMLElement>('[data-hero-cta]');
const enders = [...document.querySelectorAll<HTMLElement>('[data-final-cta], [data-footer]')];

if (bar && heroCta && 'IntersectionObserver' in window) {
  let heroPassed = false;
  const endVisible = new Set<Element>();

  const update = () => {
    const show = heroPassed && endVisible.size === 0;
    bar.toggleAttribute('data-visible', show);
    bar.toggleAttribute('inert', !show);
    bar.setAttribute('aria-hidden', String(!show));
  };

  new IntersectionObserver(([entry]) => {
    heroPassed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    update();
  }).observe(heroCta);

  const endObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) endVisible.add(entry.target);
      else endVisible.delete(entry.target);
    }
    update();
  });
  enders.forEach((el) => endObserver.observe(el));
}

export {};
