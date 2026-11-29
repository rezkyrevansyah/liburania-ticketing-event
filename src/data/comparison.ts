// Section "Mengapa bisnis wisata membutuhkan sistem khusus". Sumber: master prompt klien bagian 4.
// Judul, pembuka, vonis kolom, dan penutup disamakan dengan iklan ticketing klien (message match iklan ke halaman).
import type { ComparisonColumn } from './types';

export const comparisonIntro = {
  title: 'Masa kasir tiket wisata disuruh input nasi goreng?',
  text: [
    'Sistem POS F&B memang bagus untuk restoran dan kafe, tetapi tidak tepat untuk mengelola tiket dan operasional wisata. Banyak pemilik destinasi tetap memakainya karena dianggap lebih murah dan sederhana.',
    'Sistem wisata harus mampu mengelola kategori tiket, validasi akses, kapasitas pengunjung, _gate_, aktivitas wahana, event, hingga tenant di dalam area wisata.',
  ],
};

export const cashierSystem: ComparisonColumn = {
  title: 'POS F&B atau kasir biasa',
  verdict: 'Salah sistem untuk bisnis wisata',
  points: [
    'Fokus pada transaksi penjualan produk',
    'Tidak dirancang untuk kategori dan periode tiket wisata',
    'Tidak memiliki alur validasi tiket wisata secara khusus',
    'Tidak dirancang untuk _gate_ dan _turnstile_',
    'Tidak mengelola kapasitas pengunjung sesuai kebutuhan destinasi',
    'Tidak mengintegrasikan seluruh perjalanan pengunjung',
    'Tidak dirancang khusus untuk pengelolaan event dan destinasi',
  ],
};

export const liburaniaSystem: ComparisonColumn = {
  title: 'Liburania Ticketing System',
  verdict: 'Dirancang untuk wisata',
  points: [
    'Dirancang untuk operasional destinasi wisata',
    '_Ticket management_',
    'Penjualan tiket multikanal',
    'Validasi tiket QR',
    'Integrasi _gate_ dan _turnstile_',
    '_Self-service ticket kiosk_',
    '_Visitor management_',
    'Pengelolaan event dan _venue_',
    '_Tenant management_',
    'Pemantauan pendapatan',
    'Pengelolaan _backend_ terintegrasi',
  ],
};

/** Kalimat penyambung di bawah tagline, dari iklan. */
export const comparisonPromise = 'Cari sistem ticketing yang memang dirancang khusus untuk bisnis wisata dan event.';

export const comparisonConclusion =
  'Sistem yang tepat bukan sistem yang paling banyak fiturnya, tetapi sistem yang benar-benar menyelesaikan kebutuhan bisnis Anda.';
