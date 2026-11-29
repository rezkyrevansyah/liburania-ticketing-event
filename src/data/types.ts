import type { ImageMetadata } from 'astro';
import type { IconName } from './icons';

/** Slot gambar. `code` dipakai di laporan aset untuk klien; isi `src` dan `alt` bila gambarnya sudah ada. */
export interface ImageSlot {
  code: string;
  brief: string;
  src?: ImageMetadata;
  alt?: string;
}

/** Teks boleh memuat `_kata_` untuk istilah asing yang dicetak miring (PUEBI). */
export interface Feature {
  id: string;
  title: string;
  tagline: string;
  icon: IconName;
  items: string[];
  benefit: string;
  /** Catatan transparansi untuk kemampuan yang bergantung pada perangkat atau konfigurasi. */
  note?: string;
}

export interface ComparisonColumn {
  title: string;
  /** Vonis singkat di label kolom, disamakan dengan materi iklan. */
  verdict: string;
  points: string[];
}

/** Satu kategori yang dipilih lewat tab (jenis destinasi atau skala event). */
export interface Segment {
  id: string;
  label: string;
  title: string;
  text: string;
  icon: IconName;
  examples: string[];
  needs: string[];
  /** Penggalan pesan WhatsApp, mis. "pengelola wisata alam". */
  contact: string;
  image?: ImageSlot;
}

export type IntegrationStatus = 'core' | 'device' | 'addon' | 'custom';

export interface Integration {
  title: string;
  text: string;
  icon: IconName;
  status: IntegrationStatus;
}

export interface FaqItem {
  question: string;
  answer: string;
}
