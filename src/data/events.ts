// Empat skala event. Sumber: master prompt klien bagian 7.
// Catatan: teks klien terpotong di "D. Indoor & Outdoor"; isi kategori D disusun dari fitur event yang sudah
// dikonfirmasi (venue, jadwal, kuota, validasi QR, multi-gate) dan perlu dikonfirmasi ulang ke klien.
import type { Segment } from './types';
import smallImage from '../assets/images/event-small.webp';
import mediumImage from '../assets/images/event-medium.webp';
import largeImage from '../assets/images/event-large.webp';
import venueImage from '../assets/images/event-indoor-outdoor.webp';

export const eventsIntro = {
  eyebrow: 'Event management untuk semua skala',
  title: 'Dari event kecil hingga festival besar, kelola tiket dan pengunjung dengan lebih mudah.',
  text: 'Liburania tidak hanya untuk destinasi wisata. Sistem juga dapat dipakai untuk penyelenggaraan event dan pengelolaan _venue_, baik indoor maupun outdoor.',
};

export const eventTiers: Segment[] = [
  {
    id: 'kecil',
    label: 'Kecil',
    title: '_Small event_',
    text: 'Untuk kegiatan dengan jumlah peserta terbatas.',
    icon: 'users',
    examples: [
      '_Workshop_',
      'Seminar kecil',
      '_Community gathering_',
      '_Private event_',
      'Kelas dan aktivitas berbayar',
      'Pameran mini',
      'Pertunjukan komunitas',
    ],
    needs: ['Registrasi peserta', 'Penjualan tiket', 'Tiket QR _code_', '_Check-in_ peserta', 'Laporan penjualan'],
    contact: 'penyelenggara event kecil',
    image: {
      code: 'EVT-01',
      brief: 'Peserta workshop menunjukkan tiket QR di meja _check-in_',
      src: smallImage,
      alt: 'Peserta workshop menunjukkan e-tiket di ponsel kepada panitia di meja check-in.',
    },
  },
  {
    id: 'menengah',
    label: 'Menengah',
    title: '_Medium event_',
    text: 'Untuk event dengan kapasitas peserta menengah.',
    icon: 'music',
    examples: [
      'Seminar dan konferensi',
      'Pameran komunitas',
      'Konser lokal',
      'Festival kuliner',
      '_Corporate gathering_',
      'Kompetisi dan turnamen',
      'Pameran produk',
    ],
    needs: [
      'Tiket multikategori',
      'Pengaturan kuota',
      'Penjualan _online_ dan _offline_',
      'Validasi QR',
      'Beberapa titik _check-in_',
      'Promo dan _bundling_',
      'Pemantauan peserta',
      'Laporan penjualan',
    ],
    contact: 'penyelenggara event menengah',
    image: {
      code: 'EVT-02',
      brief: 'Area registrasi seminar atau konferensi dengan beberapa titik _check-in_',
      src: mediumImage,
      alt: 'Peserta seminar melakukan check-in tiket di beberapa meja registrasi.',
    },
  },
  {
    id: 'besar',
    label: 'Besar',
    title: '_Large event_',
    text: 'Untuk event dengan jumlah pengunjung besar.',
    icon: 'trending-up',
    examples: [
      'Konser musik',
      'Festival berskala besar',
      'Pameran nasional',
      '_Trade show_',
      '_Sport event_',
      '_Expo_',
      'Festival budaya',
      'Event pariwisata',
    ],
    needs: [
      'Pengelolaan tiket volume tinggi',
      'Distribusi multikanal',
      'Validasi multi-_gate_',
      'Pemindaian QR',
      'Pengelolaan kategori tiket',
      'Pemantauan kapasitas',
      'Dasbor penjualan',
      'Laporan dan analitik',
    ],
    contact: 'penyelenggara event besar',
    image: {
      code: 'EVT-03',
      brief: 'Jalur masuk festival musik dengan pemindaian tiket di beberapa _gate_',
      src: largeImage,
      alt: 'Pengunjung festival musik masuk melalui beberapa jalur turnstile sambil tiketnya dipindai.',
    },
  },
  {
    id: 'venue',
    label: 'Indoor & Outdoor',
    title: '_Indoor & outdoor event_',
    text: 'Untuk event di gedung, _hall_, maupun area terbuka, termasuk event di dalam destinasi wisata.',
    icon: 'sun',
    examples: ['Event di _hall_ dan gedung', 'Konser dan festival terbuka', 'Event spesial di destinasi wisata', 'Pameran indoor'],
    needs: [
      '_Venue management_',
      'Pengaturan jadwal',
      'Pengelolaan kuota',
      'Validasi QR',
      'Akses multi-_gate_',
      'Laporan penjualan event',
    ],
    contact: 'penyelenggara event indoor/outdoor',
    image: {
      code: 'EVT-04',
      brief: 'Event di _hall_ yang terbuka ke area taman di destinasi wisata',
      src: venueImage,
      alt: 'Event di destinasi wisata yang berlangsung di dalam hall dan berlanjut ke area taman terbuka.',
    },
  },
];
