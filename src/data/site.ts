// Konfigurasi bersama: kontak, label CTA, SEO, navigasi, dan harga.
// Semua CTA menuju WhatsApp tim Liburania Business dengan pesan awal terisi (instruksi klien).
const whatsappNumber = '6281291235801';
export const whatsappDisplay = '+62 812-9123-5801';

export const whatsappUrl = (text = 'Halo, saya ingin konsultasi tentang Liburania Ticketing & Event.') =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

export const consultUrl = whatsappUrl();
export const demoUrlFor = (product: string) => whatsappUrl(`Halo, saya ingin menjadwalkan demo ${product}.`);
export const pricingUrlFor = (product: string) =>
  whatsappUrl(`Halo, saya ingin konsultasi paket ${product} yang sesuai kebutuhan saya.`);

export const productName = 'Liburania Ticketing & Event';

export const cta = {
  demo: 'Jadwalkan Demo',
  contact: 'Hubungi Kami',
  consult: 'Konsultasi Dulu',
  pricing: 'Konsultasikan Paket',
  features: 'Lihat Fitur',
} as const;

// Harga dari klien (bukan dari materi halaman sumber), berlaku untuk kedua modul.
export const price = {
  amount: '149.000',
  full: 'Rp149.000',
  period: 'per bulan',
  short: '/bln',
} as const;

export const motto = ['Jelas harganya', 'Jelas fiturnya', 'Jelas manfaatnya'] as const;

export const seo = {
  title: 'Sistem Ticketing & Manajemen Event | Liburania Business',
  description:
    'Jual tiket di banyak kanal, validasi QR di gerbang, dan pantau penjualan secara real-time untuk destinasi wisata, venue, dan acara. Mulai Rp149.000/bulan.',
};

export const nav = [
  { label: 'Ticketing', href: '#ticketing', module: 'ticketing' },
  { label: 'Event', href: '#event', module: 'event' },
  { label: 'Fitur', href: '#fitur' },
  { label: 'Untuk Siapa', href: '#untuk-siapa' },
  { label: 'Harga', href: '#harga' },
] as const;

export const useCases = [
  'Theme park',
  'Waterpark',
  'Museum',
  'Wisata budaya',
  'Wisata alam',
  'Atraksi',
  'Konser',
  'Festival',
  'Lomba lari',
  'Kompetisi olahraga',
  'Pameran',
  'Konferensi',
];

export const footerLinks = {
  liburania: 'https://liburania.com/business',
  traveler: 'https://liburania.com/',
};
