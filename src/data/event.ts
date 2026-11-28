// Sumber: Materi_Modul_Liburania_Ticketing_dan_Event.md bagian 2.
// Materi 2.9: jangan klaim race timing, nomor BIB, sertifikat, bracket, atau hasil lomba.
import type { ModuleContent } from './types';

export const event: ModuleContent = {
  id: 'event',
  product: 'Liburania Event',
  tab: { label: 'Event', hint: 'Penyelenggara acara' },
  problems: [
    {
      title: 'Penjualan antarkanal sulit diawasi',
      text: 'Data dari situs web, POS, agen perjalanan, dan kanal lain berada di tempat yang terpisah.',
      image: { code: 'EVT-T1', brief: 'Penjualan tiket acara dari berbagai kanal' },
    },
    {
      title: 'Validasi peserta bikin antrean panjang',
      text: 'Alur masuk yang tidak tertata dapat memicu antrean panjang di pintu _venue_.',
      image: { code: 'EVT-T2', brief: 'Antrean peserta di pintu masuk acara' },
    },
    {
      title: 'Kategori tiket, promo, dan kapasitas beragam',
      text: 'Banyak tipe tiket, paket, dan masa penjualan harus ditangani sekaligus.',
      image: { code: 'EVT-T3', brief: 'Kategori tiket konser atau festival' },
    },
    {
      title: 'Kinerja acara sulit dipantau',
      text: 'Penjualan, penggunaan tiket, dan laporan operasional sulit diperoleh langsung saat proses belum terhubung.',
      image: { code: 'EVT-T4', brief: 'Panitia memeriksa laporan acara' },
    },
  ],
  features: {
    eyebrow: 'Fitur Liburania Event',
    title: 'Delapan fitur untuk acara yang tertib.',
    intro: 'Produk tiket, penjualan, akses peserta, dan pelaporan terhubung dalam satu platform penyelenggaraan acara.',
    highlight: {
      title: 'Validasi Tiket QR',
      text: 'Kendalikan akses peserta dengan cepat dan akurat. Status tiket yang sudah dipakai terpantau secara _real-time_.',
      icon: 'qr',
      image: { code: 'EVT-F3', brief: 'Panitia memindai QR peserta di pintu masuk _venue_' },
    },
    spotlight: {
      title: 'Deteksi Anomali Transaksi',
      text: 'Transaksi yang perlu ditinjau ditandai, sehingga pemeriksaan bisa langsung diarahkan ke transaksi terkait.',
      icon: 'alert',
      image: { code: 'EVT-F8', brief: 'Tangkapan layar daftar transaksi dari aplikasi asli' },
    },
    items: [
      {
        title: 'Manajemen Produk Tiket',
        text: 'Atur kategori, kelas, harga, dan konfigurasi produk tiket agar katalog tertata dan fleksibel.',
        icon: 'grid',
      },
      {
        title: 'Penjualan Tiket & POS',
        text: 'Catat penjualan lewat POS dan awasi beberapa kanal penjualan sekaligus.',
        icon: 'shopping-bag',
      },
      { title: '_Venue_, Jadwal & Kursi', text: 'Atur lokasi, jadwal, dan kursi sesuai kebutuhan acara.', icon: 'calendar' },
      {
        title: 'Promo & _Bundling_',
        text: 'Buat aturan promosi, kode diskon, dan paket tiket untuk menambah jumlah peserta.',
        icon: 'percent',
      },
      {
        title: 'Kontrol Kasir & Transaksi',
        text: 'Kelola pengguna kasir, _refund_, dan setoran agar transaksi lebih mudah dipertanggungjawabkan.',
        icon: 'credit-card',
      },
      {
        title: 'Analitik Penjualan & Laporan',
        text: 'Ikuti omzet, tiket terjual, pemakaian tiket, dan kinerja gerbang untuk mengambil keputusan.',
        icon: 'bar-chart',
      },
    ],
  },
  dashboard: {
    intro: 'Lihat angka penting penyelenggaraan acara dalam satu tampilan, dari penjualan sampai pemindaian di gerbang.',
    image: { code: 'EVT-D1', brief: 'Tangkapan layar dasbor acara asli: penjualan, kanal, tiket terjual dan terpakai' },
  },
  gate: {
    eyebrow: 'Akses event & operasional _venue_',
    title: 'Peserta masuk, antrean tetap tertib.',
    text: 'Tiket digital tersambung sampai pemeriksaan akses di _venue_. QR Code membantu validasi, sementara gerbang dan _turnstile_ diatur serta dipantau langsung.',
    points: [
      { text: 'Pemeriksaan QR yang cepat dan akurat', icon: 'scan' },
      { text: 'Mendukung gerbang masuk dan _turnstile_', icon: 'log-in' },
      { text: 'Pemantauan antrean dan aktivitas gerbang', icon: 'activity' },
      { text: 'Laporan pemakaian tiket per gerbang', icon: 'file-text' },
    ],
    image: { code: 'EVT-D2', brief: 'Peserta masuk melalui gerbang _venue_ sambil menunjukkan e-tiket' },
  },
  audience: {
    title: 'Cocok untuk berbagai jenis acara.',
    intro: 'Liburania Event membantu penyelenggara mengatur tiket, peserta, dan akses _venue_ untuk beragam acara.',
    items: [
      {
        title: 'Maraton & lomba lari',
        text: 'Penjualan tiket, pemeriksaan akses peserta, dan pengaturan _venue_.',
        image: { code: 'EVT-S1', brief: 'Peserta lomba lari di garis start' },
      },
      {
        title: 'Kompetisi olahraga',
        text: 'Tiket penonton beserta akses masuk _venue_.',
        image: { code: 'EVT-S2', brief: 'Penonton di tribun pertandingan olahraga' },
      },
      {
        title: 'Konser & festival',
        text: 'Kategori tiket, promosi, dan pemeriksaan tiket lewat QR.',
        image: { code: 'EVT-S3', brief: 'Penonton konser atau festival musik' },
      },
      {
        title: 'Pameran & konferensi',
        text: 'Tiket masuk dan pengaturan akses pengunjung.',
        image: { code: 'EVT-S4', brief: 'Pengunjung di area pameran atau konferensi' },
      },
      {
        title: 'Event spesial destinasi',
        text: 'Tiket acara khusus dan pemantauan tiket yang digunakan.',
        image: { code: 'EVT-S5', brief: 'Acara khusus di sebuah destinasi wisata' },
      },
    ],
    crossSell: {
      lead: 'Mengelola destinasi wisata atau _venue_?',
      text: 'Modul Liburania Ticketing dibuat khusus untuk pengelola destinasi.',
      button: 'Lihat modul Ticketing',
      target: 'ticketing',
    },
  },
};
