// Sumber: Materi_Modul_Liburania_Ticketing_dan_Event.md bagian 1 (tanpa klaim di luar materi).
import type { ModuleContent } from './types';
import salesChannels from '../assets/images/ticketing-challenge-sales-channels.webp';

export const ticketing: ModuleContent = {
  id: 'ticketing',
  product: 'Liburania Ticketing',
  tab: { label: 'Ticketing', hint: 'Destinasi & _venue_' },
  problems: [
    {
      title: 'Data penjualan terpisah antarkanal',
      text: 'Transaksi dari loket, situs web, agen, dan kanal lain tersebar sehingga sulit dipantau bersama.',
      image: {
        code: 'TIK-T1',
        brief: 'Struk dan layar kasir dari beberapa loket',
        src: salesChannels,
        alt: 'Petugas loket memegang beberapa struk, dengan layar kasir dan ponsel di mejanya',
      },
    },
    {
      title: 'Pemeriksaan tiket bikin antrean',
      text: 'Akses pengunjung butuh pemeriksaan yang cepat sekaligus akurat, terutama saat ramai.',
      image: { code: 'TIK-T2', brief: 'Antrean pengunjung di pintu masuk wisata' },
    },
    {
      title: 'Jenis tiket dan harga makin beragam',
      text: 'Variasi tiket, paket, promosi, dan masa penjualan harus diatur tanpa saling bertabrakan.',
      image: { code: 'TIK-T3', brief: 'Papan harga tiket dengan banyak kategori' },
    },
    {
      title: 'Kinerja sulit dipantau langsung',
      text: 'Tanpa laporan yang tersedia saat itu juga, kondisi penjualan dan operasional sulit dilihat utuh.',
      image: { code: 'TIK-T4', brief: 'Pengelola membaca laporan kertas' },
    },
  ],
  features: {
    eyebrow: 'Fitur Liburania Ticketing',
    title: 'Delapan fitur, satu alur kerja yang rapi.',
    intro: 'Dari katalog tiket sampai laporan gerbang, semuanya terhubung. Tim Anda cukup bekerja dari satu tempat.',
    highlight: {
      title: 'Validasi Tiket QR',
      text: 'Pindai QR untuk pemeriksaan yang cepat dan akurat, sekaligus mengendalikan siapa saja yang masuk.',
      icon: 'qr',
      image: { code: 'TIK-F3', brief: 'Petugas memindai QR di ponsel pengunjung dengan pemindai genggam' },
    },
    spotlight: {
      title: 'Analitik & Deteksi Anomali',
      text: 'Pantau penjualan, pemakaian tiket, kinerja kanal, dan laporan gerbang. Transaksi yang perlu diperiksa ikut ditandai.',
      icon: 'bar-chart',
      image: { code: 'TIK-F8', brief: 'Tangkapan layar laporan analitik dari aplikasi asli' },
    },
    items: [
      { title: 'Katalog Produk Tiket', text: 'Atur kategori, tipe tiket, harga, dan konfigurasi produk tiket.', icon: 'grid' },
      {
        title: 'Penjualan Multikanal',
        text: 'Pantau penjualan dari POS, situs web, agen perjalanan, dan _reseller_ dalam satu sistem.',
        icon: 'layers',
      },
      {
        title: 'Gerbang & Akses',
        text: 'Kelola gerbang, _turnstile_, dan petugas akses, lalu pantau aktivitasnya secara _real-time_.',
        icon: 'log-in',
      },
      { title: 'Promo & _Bundling_', text: 'Buat promosi, kupon, potongan harga, dan paket gabungan tiket.', icon: 'percent' },
      {
        title: '_Venue_, Jadwal & Kursi',
        text: 'Atur lokasi, jadwal, kuota, dan pemetaan kursi untuk acara atau pertunjukan.',
        icon: 'calendar',
      },
      {
        title: 'Transaksi & Kontrol Kasir',
        text: 'Kelola transaksi, pembayaran, pengembalian dana, dan aktivitas kasir dengan lebih teratur.',
        icon: 'credit-card',
      },
    ],
  },
  dashboard: {
    intro:
      'Pantau penjualan, penggunaan tiket, kinerja tiap kanal, aktivitas gerbang, dan laporan operasional secara _real-time_.',
    image: { code: 'TIK-D1', brief: 'Tangkapan layar dasbor asli: pendapatan, grafik per kanal, tiket terjual dan terpakai' },
  },
  gate: {
    eyebrow: 'Validasi & operasional gerbang',
    title: 'Antrean masuk jadi lebih tertib.',
    text: 'Tiket digital tersambung langsung dengan proses masuk. QR Code mempercepat pemeriksaan, sementara gerbang dan _turnstile_ diatur serta dipantau dari sistem yang sama.',
    points: [
      { text: 'Pemindaian QR yang cepat dan akurat', icon: 'scan' },
      { text: 'Mendukung gerbang masuk dan _turnstile_', icon: 'log-in' },
      { text: 'Pemantauan antrean dan aktivitas gerbang', icon: 'activity' },
      { text: 'Laporan penggunaan tiket per gerbang', icon: 'file-text' },
    ],
    image: { code: 'TIK-D2', brief: 'Gerbang _turnstile_ dengan pemindai QR, pengunjung masuk satu per satu' },
  },
  audience: {
    title: 'Pas untuk destinasi apa pun yang Anda kelola.',
    intro: 'Liburania Ticketing dapat dikonfigurasi mengikuti kebutuhan operasional destinasi maupun _venue_ Anda.',
    items: [
      {
        title: '_Theme park_ & _waterpark_',
        text: 'Tiket harian, paket _bundling_, dan promosi untuk mendorong kunjungan.',
        image: { code: 'TIK-S1', brief: 'Wahana _theme park_ atau kolam _waterpark_ yang ramai' },
      },
      {
        title: 'Museum & wisata budaya',
        text: 'Tiket kunjungan, jadwal, dan pameran khusus.',
        image: { code: 'TIK-S2', brief: 'Pengunjung di ruang pamer museum' },
      },
      {
        title: 'Wisata alam',
        text: 'Kuota pengunjung, periode kunjungan, dan akses masuk.',
        image: { code: 'TIK-S3', brief: 'Gerbang kawasan wisata alam' },
      },
      {
        title: 'Event & _venue_',
        text: 'Penjualan tiket acara, denah kursi, dan akses pengunjung.',
        image: { code: 'TIK-S4', brief: 'Penonton memasuki _venue_ dengan kursi bernomor' },
      },
      {
        title: 'Rekreasi & atraksi',
        text: 'Tiket beragam atraksi dan kegiatan wisata dalam satu sistem.',
        image: { code: 'TIK-S5', brief: 'Keluarga mencoba atraksi rekreasi' },
      },
    ],
    crossSell: {
      lead: 'Menyelenggarakan konser, festival, atau lomba lari?',
      text: 'Modul Liburania Event dibuat khusus untuk penyelenggara acara.',
      button: 'Lihat modul Event',
      target: 'event',
    },
  },
};
