// FAQ disusun hanya dari fakta yang sudah dikonfirmasi klien. Draf: perlu persetujuan klien sebelum rilis.
// Biaya perangkat, biaya transaksi, dan lama implementasi sengaja tidak dijawab dengan angka.
import { price } from './site';
import type { FaqItem } from './types';

export const faqIntro = {
  eyebrow: 'FAQ',
  title: 'Pertanyaan yang sering kami terima.',
  text: 'Belum menemukan jawabannya? Tanyakan langsung lewat WhatsApp, konsultasinya gratis.',
};

export const faqs: FaqItem[] = [
  {
    question: 'Apakah Liburania hanya cocok untuk waterpark atau theme park besar?',
    answer:
      'Tidak. Liburania dipakai untuk wisata alam, wisata indoor, wisata buatan, hingga destinasi terintegrasi berskala besar, juga untuk event kecil sampai festival. Fitur disesuaikan dengan kebutuhan dan skala bisnis Anda.',
  },
  {
    question: 'Berapa biaya berlangganannya?',
    answer: `Mulai dari ${price.full} ${price.period}. Paket akhir menyesuaikan modul, perangkat, dan integrasi yang Anda butuhkan, jadi Anda hanya membayar fitur yang benar-benar terpakai.`,
  },
  {
    question: 'Apa bedanya dengan sistem kasir biasa?',
    answer:
      'Sistem kasir dirancang untuk menjual produk. Liburania dirancang untuk operasional wisata: kategori dan periode tiket, validasi QR, _gate_ dan _turnstile_, kapasitas pengunjung, event, sampai tenant di dalam area wisata.',
  },
  {
    question: 'Apakah wajib memakai gate atau turnstile?',
    answer:
      'Tidak wajib. Tiket bisa divalidasi dengan pemindai QR. Bila Anda ingin akses otomatis, sistem dapat diintegrasikan dengan _gate_ dan _turnstile_ sesuai kompatibilitas perangkat dan konfigurasi implementasi.',
  },
  {
    question: 'Bisakah tiket dijual online, di loket, dan lewat agen sekaligus?',
    answer:
      'Bisa. Penjualan dari loket, situs web, kanal _online_, _reseller_, dan agen tercatat di satu sistem dan bisa dipantau per kanal dari satu dasbor.',
  },
  {
    question: 'Apakah transaksi tenant di dalam destinasi ikut tercatat?',
    answer:
      'Ya. _Tenant management_ mencakup POS tenant untuk makanan, minuman, dan suvenir, rekap penjualan, serta komisi dan _revenue sharing_, sehingga pendapatan di luar tiket masuk ikut terlihat.',
  },
  {
    question: 'Apakah bisa terhubung dengan accounting dan HR?',
    answer:
      'Bisa, melalui modul tambahan _Accounting_ dan HR & _Payroll_ dari Liburania Business. Integrasi dengan sistem lain milik Anda dapat dibahas sebagai integrasi API khusus.',
  },
  {
    question: 'Bagaimana cara melihat demonya?',
    answer:
      'Tekan tombol Jadwalkan Demo. Pesan WhatsApp sudah terisi otomatis, tim kami akan menghubungi Anda untuk mengatur jadwal.',
  },
];
