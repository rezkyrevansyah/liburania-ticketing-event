// Copy section pendalaman: QR & Gate, Visitor Management, Tenant Management.
// Rincian fitur diambil dari features.ts agar tidak ditulis dua kali.
import heroQrEntry from '../assets/images/hero-qr-entry.webp';
import dashboardImage from '../assets/images/dashboard-visitor-sales.webp';
import type { ImageSlot } from './types';

export const gateSpotlight = {
  eyebrow: 'QR validation & gate',
  title: 'Dari tiket digital ke gerbang masuk, tanpa pemeriksaan manual.',
  text: 'Pengunjung membeli tiket di loket, _online_, atau _kiosk_. Satu QR dipindai, sistem memvalidasi, _turnstile_ terbuka, dan setiap akses tercatat per _gate_.',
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
  eyebrow: 'Visitor management & dasbor',
  title: 'Kenali pengunjung Anda, lalu ambil keputusan dari data.',
  text: 'Jumlah pengunjung, kapasitas, riwayat kunjungan, penjualan per kanal, dan aktivitas _gate_ tersaji dalam satu dasbor untuk evaluasi operasional dan strategi bisnis.',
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
  eyebrow: 'Tenant management',
  title: 'Pendapatan destinasi tidak berhenti di tiket masuk.',
  text: 'Food court, kafe, dan toko suvenir di area wisata adalah sumber pendapatan. Dengan POS tenant yang terhubung ke ticketing, Anda melihat transaksi, rekap, dan bagi hasil setiap tenant tanpa menunggu laporan manual.',
  scope:
    'Tenant management adalah bagian dari pengelolaan ekosistem komersial destinasi, bukan sistem F&B atau ritel yang berdiri sendiri.',
  flow: [
    { label: 'Tiket masuk', icon: 'qr' },
    { label: 'Makanan & minuman', icon: 'coffee' },
    { label: 'Suvenir', icon: 'shopping-bag' },
    { label: '_Revenue sharing_', icon: 'percent' },
  ],
  cta: 'Konsultasikan tenant Anda',
  contact: 'ingin mengelola tenant di destinasi saya',
} as const;
