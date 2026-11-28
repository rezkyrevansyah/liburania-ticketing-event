import { ticketing } from './ticketing';
import { event } from './event';
import type { ModuleId } from './types';

export const modules = [ticketing, event];

// Kelas warna per modul. Ditulis utuh agar terbaca Tailwind saat build.
export const tone: Record<ModuleId, { solid: string; tint: string; text: string }> = {
  ticketing: { solid: 'bg-cobalt', tint: 'bg-cobalt-tint', text: 'text-cobalt' },
  event: { solid: 'bg-fuchsia', tint: 'bg-fuchsia-tint', text: 'text-fuchsia' },
};

// Komponen dasbor sama untuk kedua modul (materi 1.5 dan 2.5).
export const dashboardPoints = [
  'Ringkasan pendapatan dan pesanan',
  'Grafik penjualan per kanal',
  'Tiket terjual dan terpakai',
  'Produk tiket terlaris',
  'Statistik pemindaian gerbang',
  'Indikasi anomali transaksi',
];
