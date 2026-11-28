// Section "Mengapa bisnis wisata membutuhkan sistem khusus". Sumber: master prompt klien bagian 4.
import type { ComparisonColumn } from './types';

export const comparisonIntro = {
  eyebrow: 'Sebelum memilih sistem',
  title: 'Jangan sampai salah memilih sistem untuk bisnis wisata Anda.',
  text: [
    'Banyak pemilik destinasi memakai sistem kasir biasa untuk ticketing karena dianggap lebih murah dan sederhana. Padahal, karakter bisnis wisata sangat berbeda dengan penjualan produk biasa.',
    'Sistem wisata harus mampu mengelola kategori tiket, validasi akses, kapasitas pengunjung, _gate_, aktivitas wahana, event, hingga tenant di dalam area wisata.',
  ],
};

export const cashierSystem: ComparisonColumn = {
  title: 'Sistem kasir biasa',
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

export const comparisonConclusion =
  'Sistem yang tepat bukan sistem yang paling banyak fiturnya, tetapi sistem yang benar-benar menyelesaikan kebutuhan bisnis Anda.';
