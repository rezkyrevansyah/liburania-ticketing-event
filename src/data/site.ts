// Konfigurasi bersama: kontak, label CTA, SEO, navigasi, harga, dan pesan merek.
// Semua CTA menuju WhatsApp tim Liburania Business dengan pesan awal terisi (instruksi klien).
const whatsappNumber = '6281291235801';
export const whatsappDisplay = '+62 812-9123-5801';

export const productName = 'Liburania Ticketing System';
export const positioning = 'Integrated Ticketing & Destination Management Platform';

export const whatsappUrl = (text: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

/** Pesan konsultasi. `context` (mis. "pengelola wisata alam") membuat pesan lebih personal. */
export const consultUrlFor = (context?: string) =>
  whatsappUrl(
    context
      ? `Halo, saya ${context} dan ingin konsultasi ${productName}.`
      : `Halo, saya ingin konsultasi gratis tentang ${productName}.`,
  );

export const consultUrl = consultUrlFor();
export const demoUrl = whatsappUrl(`Halo, saya ingin menjadwalkan demo ${productName}.`);
export const consultDemoUrl = whatsappUrl(
  `Halo, saya ingin konsultasi gratis dan menjadwalkan demo ${productName}.`,
);
export const pricingUrl = whatsappUrl(`Halo, saya ingin konsultasi paket ${productName} yang sesuai kebutuhan saya.`);

export const cta = {
  demo: 'Jadwalkan Demo',
  consult: 'Konsultasi Gratis',
  consultDemo: 'Konsultasi Gratis & Jadwalkan Demo',
  needs: 'Konsultasikan Kebutuhan Anda',
  features: 'Lihat Fitur Ticketing',
  pricing: 'Konsultasikan Paket',
} as const;

// Harga dari klien (percakapan 28 Nov 2026), menggantikan Rp149.000.
export const price = {
  amount: '299.000',
  full: 'Rp299.000',
  period: 'per bulan',
  short: '/bln',
} as const;

export const motto = ['Jelas harganya', 'Jelas fiturnya', 'Jelas manfaatnya'] as const;

export const brandMessage = {
  lines: ['Murah boleh, tapi jangan murahan.', 'Mahal percuma kalau fiturnya tidak terpakai.'],
  text: 'Bisnis wisata membutuhkan sistem yang tepat, bukan sistem yang sekadar murah atau memiliki banyak fitur. Tidak semua destinasi membutuhkan sistem yang kompleks, dan tidak semua bisnis membutuhkan fitur yang sama.',
  closing: 'Pilih sistem sesuai kebutuhan, skala, dan perkembangan bisnis Anda.',
} as const;

export const seo = {
  title: 'Liburania Ticketing System | Sistem Ticketing Destinasi Wisata & Event',
  description:
    'Satu sistem ticketing untuk wisata alam, indoor, wisata buatan, destinasi besar, hingga event. Penjualan tiket, validasi QR, gate, tenant, dan laporan dalam satu ekosistem. Mulai Rp299.000/bulan.',
};

/** `short` dipakai di header desktop agar sembilan menu muat; menu ponsel memakai `label` lengkap. */
export const nav = [
  { label: 'Beranda', short: 'Beranda', href: '#beranda' },
  { label: 'Ticketing System', short: 'Ticketing', href: '#ticketing-system' },
  { label: 'QR Validation & Gate', short: 'QR & Gate', href: '#qr-gate' },
  { label: 'Visitor Management', short: 'Visitor', href: '#visitor' },
  { label: 'Tenant Management', short: 'Tenant', href: '#tenant' },
  { label: 'Event Management', short: 'Event', href: '#event' },
  { label: 'Integrasi Sistem', short: 'Integrasi', href: '#integrasi' },
  { label: 'Harga', short: 'Harga', href: '#harga' },
  { label: 'FAQ', short: 'FAQ', href: '#faq' },
] as const;

export const useCases = [
  'Wisata alam',
  'Indoor playground',
  'Waterpark',
  'Museum',
  'Theme park',
  'Agrowisata',
  'Kebun binatang',
  'Camping ground',
  'Trampoline park',
  'Kawasan wisata terpadu',
  'Konser',
  'Festival',
  'Pameran',
  'Seminar',
];

export const footerLinks = {
  liburania: 'https://liburania.com/business',
};
