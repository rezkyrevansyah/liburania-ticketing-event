// Section Integrasi Sistem. Accounting dan HR & Payroll adalah modul add-on di liburania.com/business;
// perangkat dan integrasi lain bergantung pada konfigurasi implementasi.
import type { Integration } from './types';

export const integrationsIntro = {
  title: 'Satu inti ticketing, terhubung ke seluruh operasional.',
  text: 'Hubungkan perangkat, tenant, keuangan, dan SDM ke satu pusat data.',
  core: {
    title: 'Ticketing System',
    text: 'Tiket, pengunjung, event, dan tenant dalam satu basis data.',
  },
  note:
    'Gate, turnstile, pemindai QR, dan kiosk memerlukan perangkat. Accounting serta HR & Payroll tersedia sebagai modul tambahan; integrasi sistem lain menyesuaikan kompatibilitas dan konfigurasi.',
};

export const integrations: Integration[] = [
  {
    title: '_Gate_ & _turnstile_',
    text: 'Validasi akses otomatis dan laporan per _gate_.',
    icon: 'log-in',
  },
  { title: 'Pemindai QR', text: 'Validasi tiket di pintu masuk dan wahana.', icon: 'scan' },
  { title: '_Self-service kiosk_', text: 'Pembelian dan pencetakan tiket mandiri.', icon: 'monitor' },
  { title: 'POS tenant', text: 'Transaksi makanan, minuman, dan suvenir tenant.', icon: 'shopping-bag' },
  { title: 'Pembayaran digital', text: 'Metode pembayaran sesuai integrasi yang dipasang.', icon: 'credit-card' },
  { title: '_Accounting_', text: 'Jurnal dan laporan keuangan dari transaksi tiket.', icon: 'file-text' },
  { title: 'HR & _payroll_', text: 'Data karyawan, kehadiran, dan penggajian.', icon: 'briefcase' },
  {
    title: '_Business intelligence_',
    text: 'Dasbor dan laporan untuk keputusan bisnis.',
    icon: 'pie-chart',
  },
  { title: 'API khusus', text: 'Sambungan ke sistem lain milik Anda.', icon: 'link' },
];
