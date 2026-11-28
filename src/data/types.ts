import type { ImageMetadata } from 'astro';
import type { IconName } from './icons';

export type ModuleId = 'ticketing' | 'event';

/** Slot gambar. `code` dipakai di laporan aset untuk klien; isi `src` dan `alt` bila gambarnya sudah ada. */
export interface ImageSlot {
  code: string;
  brief: string;
  src?: ImageMetadata;
  alt?: string;
}

export interface Problem {
  title: string;
  text: string;
  image: ImageSlot;
}

export interface Feature {
  title: string;
  text: string;
  icon: IconName;
}

export interface FeatureWithImage extends Feature {
  image: ImageSlot;
}

export interface AudienceItem {
  title: string;
  text: string;
  image: ImageSlot;
}

/** Teks boleh memuat `_kata_` untuk istilah asing yang dicetak miring (PUEBI). */
export interface ModuleContent {
  id: ModuleId;
  product: string;
  tab: { label: string; hint: string };
  problems: Problem[];
  features: {
    eyebrow: string;
    title: string;
    intro: string;
    highlight: FeatureWithImage;
    spotlight: FeatureWithImage;
    items: Feature[];
  };
  dashboard: { intro: string; image: ImageSlot };
  gate: {
    eyebrow: string;
    title: string;
    text: string;
    points: { text: string; icon: IconName }[];
    image: ImageSlot;
  };
  audience: {
    title: string;
    intro: string;
    items: AudienceItem[];
    crossSell: { lead: string; text: string; button: string; target: ModuleId };
  };
}
