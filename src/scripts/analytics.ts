// Event analytics ke GA4 dan Meta Pixel (dimuat oleh tags.ts bila ID tersedia). Tanpa data pribadi.
import './tags';

type Props = Record<string, string | undefined>;

export function track(event: string, props: Props = {}) {
  window.gtag?.('event', event, props);
}

// Klik WA belum tentu pesan terkirim: ini hanya mengukur niat menghubungi.
function trackWhatsApp(props: Props) {
  window.gtag?.('event', 'whatsapp_click', props);
  window.fbq?.('track', 'Contact', props);
  window.fbq?.('trackCustom', 'WhatsAppClick', props);
}

document.addEventListener('click', (e) => {
  const el = (e.target as Element).closest<HTMLElement>('[data-track]');
  if (!el?.dataset.track) return;
  const isWhatsApp = el.getAttribute('href')?.startsWith('https://wa.me') ?? false;
  const props = { section: el.dataset.section, destination_type: isWhatsApp ? 'whatsapp' : undefined };
  track(el.dataset.track, props);
  if (isWhatsApp) trackWhatsApp({ section: el.dataset.section, cta: el.dataset.track });
});

// Scroll 50%: dikirim sekali per kunjungan untuk mengukur keterlibatan.
function onScroll() {
  const doc = document.documentElement;
  if (doc.scrollTop + window.innerHeight < doc.scrollHeight / 2) return;
  window.removeEventListener('scroll', onScroll);
  track('scroll_50');
  window.fbq?.('track', 'ViewContent');
}
window.addEventListener('scroll', onScroll, { passive: true });
