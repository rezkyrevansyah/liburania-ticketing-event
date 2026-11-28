// Hero: pesan utama dan peta ekosistem (perjalanan satu tiket). Sumber: master prompt klien bagian 3.
import type { IconName } from './icons';

export const hero = {
  eyebrow: 'Integrated Ticketing & Destination Management',
  title: ['Satu sistem ticketing', 'untuk berbagai jenis', 'destinasi dan event.'],
  text: 'Dari wisata alam, indoor playground, waterpark, museum, dan theme park, hingga event dan festival berskala besar. Penjualan tiket, pengunjung, validasi akses, _gate_ otomatis, tenant, dan event dikelola dalam satu ekosistem.',
  support: ['Dari wisata kecil hingga destinasi besar.', 'Dari event sederhana hingga festival berskala besar.'],
};

export interface EcosystemNode {
  label: string;
  icon: IconName;
}

/** Urutan = urutan perjalanan pengunjung; sorotan berpindah mengikuti urutan ini (lihat motion.css). */
export const ecosystem: EcosystemNode[] = [
  { label: 'Loket', icon: 'credit-card' },
  { label: 'Tiket QR', icon: 'smartphone' },
  { label: '_Kiosk_', icon: 'monitor' },
  { label: 'Pemindai', icon: 'scan' },
  { label: '_Turnstile_', icon: 'log-in' },
  { label: 'Pengunjung', icon: 'users' },
  { label: 'Tenant', icon: 'coffee' },
  { label: 'Event', icon: 'calendar' },
];

/** Pintasan "ditujukan ke siapa": menuju tab kategori yang tepat. */
export const audienceShortcuts = [
  { label: 'Wisata alam', href: '#solusi-alam', icon: 'mountain' },
  { label: 'Wisata indoor', href: '#solusi-indoor', icon: 'home' },
  { label: 'Wisata buatan', href: '#solusi-buatan', icon: 'star' },
  { label: 'Destinasi besar', href: '#solusi-terpadu', icon: 'globe' },
  { label: 'Penyelenggara event', href: '#event', icon: 'music' },
] as const satisfies readonly { label: string; href: string; icon: IconName }[];
