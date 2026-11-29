// Band jenis wisata di bawah hero: contoh destinasi dan event yang dilayani. Sumber: master prompt klien
// bagian 6 dan 7 (contoh kategori di destinations.ts dan events.ts).
import type { ImageMetadata } from 'astro';
import natureImage from '../assets/images/destination-nature.webp';
import waterparkImage from '../assets/images/destination-waterpark.webp';
import indoorImage from '../assets/images/destination-indoor.webp';
import festivalImage from '../assets/images/event-large.webp';
import seminarImage from '../assets/images/event-medium.webp';

export const useCaseLabel = 'Dipakai untuk berbagai destinasi dan event';

export interface UseCasePhoto {
  label: string;
  image: ImageMetadata;
}

/** Baris kata besar: tiap kata diikuti foto kapsul dari jenis yang sama. */
export const photoUseCases: UseCasePhoto[] = [
  { label: 'Wisata alam', image: natureImage },
  { label: 'Waterpark', image: waterparkImage },
  { label: 'Museum', image: indoorImage },
  { label: 'Festival', image: festivalImage },
  { label: 'Seminar', image: seminarImage },
];

/** Baris pita karcis. */
export const ribbonUseCases = [
  'Indoor playground',
  'Theme park',
  'Agrowisata',
  'Kebun binatang',
  'Camping ground',
  'Trampoline park',
  'Kawasan wisata terpadu',
  'Konser',
  'Pameran',
];
