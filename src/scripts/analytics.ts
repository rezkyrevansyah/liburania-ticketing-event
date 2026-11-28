// Event analytics dikirim hanya bila dataLayer sudah disiapkan tag yang disetujui. Tanpa data pribadi.
export function track(event: string, props: Record<string, string | undefined> = {}) {
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer?.push({ event, ...props });
}

document.addEventListener('click', (e) => {
  const el = (e.target as Element).closest<HTMLElement>('[data-track]');
  if (!el?.dataset.track) return;
  track(el.dataset.track, {
    section: el.dataset.section,
    module: document.documentElement.dataset.module,
    destination_type: el.getAttribute('href')?.startsWith('https://wa.me') ? 'whatsapp' : undefined,
  });
});
