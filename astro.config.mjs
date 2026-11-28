// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// `site` diisi setelah URL produksi final diputuskan, agar canonical dan og:url aktif.
export default defineConfig({
  output: 'static',
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
