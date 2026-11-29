// Copy section pendalaman: QR & Gate, Visitor Management, Tenant Management.
// Rincian fitur diambil dari features.ts agar tidak ditulis dua kali.
import heroQrEntry from '../assets/images/hero-qr-entry.webp';
import dashboardImage from '../assets/images/dashboard-visitor-sales.webp';
import type { ImageSlot } from './types';

export const gateSpotlight = {
  title: 'Dari tiket digital ke gerbang, tanpa pemeriksaan manual.',
  text: 'Tiket dibeli di loket, _online_, atau _kiosk_, lalu dipindai untuk validasi dan masuk.',
  steps: ['Beli tiket', 'Pindai QR', 'Validasi otomatis', 'Masuk & tercatat'],
  featureIds: ['qr', 'gate', 'kiosk'],
  image: {
    code: 'GATE-01',
    brief: 'Pengunjung menunjukkan e-tiket QR kepada petugas gerbang',
    src: heroQrEntry,
    alt: 'Pengunjung menunjukkan e-tiket QR di ponsel kepada petugas gerbang yang memegang pemindai',
  } satisfies ImageSlot,
  cta: 'Diskusikan kebutuhan gate Anda',
  contact: 'ingin mendiskusikan integrasi QR, gate, dan turnstile',
};

export const visitorSpotlight = {
  title: 'Kenali pengunjung melalui data.',
  text: 'Jumlah pengunjung, kapasitas, penjualan kanal, dan aktivitas _gate_ tampil dalam satu dasbor.',
  points: [
    'Pemantauan jumlah pengunjung',
    'Pemantauan kapasitas destinasi',
    'Statistik kunjungan harian dan bulanan',
    'Analisis waktu kunjungan',
    'Penjualan per kanal',
    'Tiket terjual dan terpakai',
    'Statistik pemindaian _gate_',
    'Indikasi anomali transaksi',
  ],
  // Konsep sementara (bukan screenshot aplikasi asli); ganti dengan screenshot asli bila sudah ada.
  image: {
    code: 'DSB-01',
    brief: 'Ilustrasi konsep dasbor pengunjung dan penjualan',
    src: dashboardImage,
    alt: 'Ilustrasi konsep dasbor pengunjung, kapasitas, tiket, dan penjualan per kanal dengan data contoh.',
  } satisfies ImageSlot,
  caption: 'Ilustrasi tampilan dasbor, data contoh',
  cta: 'Minta contoh dasbor',
  contact: 'ingin melihat contoh dasbor visitor management',
};

export const tenantSpotlight = {
  title: 'Pendapatan destinasi tidak berhenti di tiket masuk.',
  text: 'Lihat transaksi kafe, food court, dan toko suvenir, serta bagi hasil tenant dalam satu sistem.',
  scope:
    'Tenant management adalah bagian dari ekosistem destinasi, bukan sistem F&B atau ritel tersendiri.',
  flow: [
    { label: 'Tiket masuk', icon: 'qr' },
    { label: 'Makanan & minuman', icon: 'coffee' },
    { label: 'Suvenir', icon: 'shopping-bag' },
    { label: '_Revenue sharing_', icon: 'percent' },
  ],
  cta: 'Konsultasikan tenant Anda',
  contact: 'ingin mengelola tenant di destinasi saya',
} as const;
