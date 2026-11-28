// Section Integrasi Sistem. Accounting dan HR & Payroll adalah modul add-on di liburania.com/business;
// sisanya dari master prompt klien. Status menjelaskan secara jujur apa yang butuh perangkat atau konfigurasi.
import type { Integration, IntegrationStatus } from './types';

export const integrationsIntro = {
  eyebrow: 'Integrasi sistem',
  title: 'Satu inti ticketing, terhubung ke seluruh operasional.',
  text: 'Ticketing menjadi pusat data. Perangkat di lapangan, tenant, keuangan, dan SDM tersambung ke sumber yang sama sehingga laporan tidak perlu direkap ulang.',
  core: {
    title: 'Ticketing System',
    text: 'Tiket, pengunjung, event, dan tenant dalam satu basis data.',
  },
  note: 'Integrasi perangkat dan sistem pihak ketiga menyesuaikan kompatibilitas, konfigurasi, dan ruang lingkup implementasi. Kami jelaskan semuanya saat konsultasi, sebelum Anda memutuskan.',
};

export const statusLabel: Record<IntegrationStatus, string> = {
  core: 'Terhubung langsung',
  device: 'Perlu perangkat',
  addon: 'Modul tambahan',
  custom: 'Sesuai kebutuhan',
};

export const integrations: Integration[] = [
  {
    title: '_Gate_ & _turnstile_',
    text: 'Validasi akses otomatis dan laporan per _gate_.',
    icon: 'log-in',
    status: 'device',
  },
  { title: 'Pemindai QR', text: 'Validasi tiket di pintu masuk dan wahana.', icon: 'scan', status: 'device' },
  { title: '_Self-service kiosk_', text: 'Pembelian dan pencetakan tiket mandiri.', icon: 'monitor', status: 'device' },
  { title: 'POS tenant', text: 'Transaksi makanan, minuman, dan suvenir tenant.', icon: 'shopping-bag', status: 'core' },
  { title: 'Pembayaran digital', text: 'Metode pembayaran sesuai integrasi yang dipasang.', icon: 'credit-card', status: 'custom' },
  { title: '_Accounting_', text: 'Jurnal dan laporan keuangan dari transaksi tiket.', icon: 'file-text', status: 'addon' },
  { title: 'HR & _payroll_', text: 'Data karyawan, kehadiran, dan penggajian.', icon: 'briefcase', status: 'addon' },
  {
    title: '_Business intelligence_',
    text: 'Dasbor dan laporan untuk keputusan bisnis.',
    icon: 'pie-chart',
    status: 'core',
  },
  { title: 'API khusus', text: 'Sambungan ke sistem lain milik Anda.', icon: 'link', status: 'custom' },
];
