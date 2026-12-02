// Memuat GA4 dan Meta Pixel hanya bila ID-nya diisi lewat env (PUBLIC_GA4_ID, PUBLIC_META_PIXEL_ID).
// Tanpa ID tidak ada skrip pihak ketiga yang dimuat. Domain tag sudah diizinkan di CSP vercel.json.
type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

const ga4Id: string | undefined = import.meta.env.PUBLIC_GA4_ID;
const pixelId: string | undefined = import.meta.env.PUBLIC_META_PIXEL_ID;

function loadScript(src: string) {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.append(s);
}

if (ga4Id) {
  window.dataLayer = window.dataLayer ?? [];
  // gtag.js mengharapkan objek `arguments`, bukan array.
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', ga4Id);
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`);
}

if (pixelId) {
  // Stub antrean standar Meta: perintah ditampung sampai fbevents.js selesai dimuat.
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = fbq;
  loadScript('https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', pixelId);
  fbq('track', 'PageView');
}

export {};
