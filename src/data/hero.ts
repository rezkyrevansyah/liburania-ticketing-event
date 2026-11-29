// Hero: foto destinasi penuh dengan pesan utama, fakta singkat, dan pintasan "ditujukan ke siapa".
// Sumber: master prompt klien bagian 3; contoh kategori dari destinations.ts dan events.ts.
import type { IconName } from './icons';
import type { ImageSlot } from './types';
import { price } from './site';
import destinationImage from '../assets/images/destination-integrated.webp';
import scanImage from '../assets/images/hero-qr-entry.webp';

export const hero = {
  title: ['Satu sistem ticketing', 'untuk berbagai jenis', 'destinasi dan event.'],
  text: 'Kelola penjualan tiket, pengunjung, akses, tenant, dan event dalam satu sistem—dari wisata kecil hingga destinasi besar.',
  demoCaption: 'Lewat WhatsApp, tanpa komitmen',
  scrollCue: 'Lihat fitur',
};

/** Foto latar hero. Sementara memakai foto destinasi terpadu; ganti dengan foto landscape khusus hero bila tersedia. */
export const heroImage = {
  code: 'HERO-01',
  brief: 'Gerbang destinasi wisata terpadu dilihat dari atas, sisi kiri lapang untuk teks',
  src: destinationImage,
  alt: 'Gerbang masuk destinasi wisata terpadu dengan taman bermain, danau, dan panggung event di belakangnya.',
} satisfies ImageSlot;

/** Kartu kecil di pojok kanan atas: momen tiket QR divalidasi di gerbang. */
export const scanCard = {
  title: 'QR valid, silakan masuk',
  caption: 'Tiket QR dipindai di gerbang',
  image: scanImage,
};

export interface HeroFact {
  icon: IconName;
  value: string;
  label: string;
}

/** Kartu harga di hero: lebih besar dan terang agar menonjol dari fakta lain. */
export const heroPrice = {
  lead: 'Mulai dari',
  value: price.full,
  period: `/${price.period.replace('per ', '')}`,
  icon: 'tag',
} as const satisfies { lead: string; value: string; period: string; icon: IconName };

export const heroFacts: HeroFact[] = [
  { icon: 'grid', value: 'Satu sistem', label: 'Tiket, akses, tenant, event' },
  { icon: 'map-pin', value: 'Wisata & event', label: 'Kecil hingga festival' },
];

export const audienceIntro = {
  eyebrow: 'Cocok untuk',
  title: 'Berbagai jenis wisata dan event',
};

/** Pintasan "ditujukan ke siapa": menuju tab kategori yang tepat. */
export const audienceShortcuts = [
  { label: 'Wisata alam', hint: 'Pantai, gunung, air terjun', href: '#solusi-alam', icon: 'mountain' },
  { label: 'Wisata indoor', hint: 'Museum dan akuarium', href: '#solusi-indoor', icon: 'home' },
  { label: 'Wisata buatan', hint: '_Theme park_, _waterpark_', href: '#solusi-buatan', icon: 'star' },
  { label: 'Destinasi besar', hint: 'Kawasan multiarea', href: '#solusi-terpadu', icon: 'globe' },
  { label: 'Penyelenggara event', hint: '_Workshop_ hingga festival', href: '#event', icon: 'music' },
] as const satisfies readonly { label: string; hint: string; href: string; icon: IconName }[];
