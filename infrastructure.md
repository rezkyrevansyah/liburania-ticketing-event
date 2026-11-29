# Infrastruktur — Landing Page Liburania Business: Ticketing & Event

Dokumen ini menetapkan stack untuk satu landing page promosi modul **Ticketing** dan **Event**. Konten bersumber dari `Materi_Modul_Liburania_Ticketing_dan_Event.md`. Pola infrastruktur mengikuti landing page F&B/Retail/Jasa (`../../liburania-business-landing/dove/infrastructure.md`) agar kedua proyek seragam dan mudah dirawat. Aturan penulisan kode ada di `AGENTS.md`.

## Stack

| Bagian | Teknologi / keputusan |
| --- | --- |
| Framework | Astro dengan output `static` |
| Bahasa | TypeScript (`astro/tsconfigs/strict`) |
| Styling | Tailwind CSS v4 lewat `@tailwindcss/vite`; CSS tambahan hanya untuk kebutuhan desain khusus |
| Interaksi | TypeScript ringan tanpa framework: tab (fitur, destinasi, event), navigasi mobile, animasi muncul saat scroll |
| Animasi | CSS transition dan Intersection Observer; hormati `prefers-reduced-motion` |
| Gambar | Aset lokal, dioptimalkan lewat `astro:assets` (lihat bagian Gambar) |
| Font | Plus Jakarta Sans (`@fontsource-variable/plus-jakarta-sans`) untuk judul (ExtraBold) dan isi, self-hosted, subset latin di-*preload* |
| Package manager | npm; commit `package-lock.json` |
| Hosting | Vercel |
| Backend, database, autentikasi | Tidak diperlukan untuk cakupan ini |

Versi mengikuti proyek POS agar kompatibel: Astro `^7.4.13`, Tailwind & `@tailwindcss/vite` `^4.3.5`, TypeScript `^6.0.3`, `@astrojs/check` `^0.9.12`, Node `>=22.23.0`. Saat inisialisasi, pasang versi stabil terbaru yang saling cocok dan ikuti konfigurasi resmi versinya. Tidak ada React, Vue, atau library UI lain; semua interaksi halaman ini cukup dengan TypeScript biasa.

## Konsep halaman (instruksi klien, wajib)

Revisi 28 Nov 2026: produk menjadi **Liburania Ticketing System** (*Integrated Ticketing & Destination Management Platform*), satu produk. Sistem dua modul bertab (Ticketing/Event) dihapus; event menjadi salah satu kemampuan. Isi dielaborasi dari master prompt klien (`Rencana_Revisi_Ticketing_System.md`).

Revisi visual 29 Nov 2026 (feedback klien: gaya lama terkesan jadul dan galak): konsep **cerah, ceria, profesional**. Latar putih dengan gradasi biru/teal lembut, tombol biru bergradasi dengan bayangan halus, teal untuk sorotan judul, ikon dalam kotak pastel (biru, teal, hijau, oranye, ungu, merah muda), kartu putih ber-*border* tipis. Tanpa *border* hitam tebal, bayangan keras, atau merah. Token warna dan kelas komponen (`btn`, `card`, `icon-tile`, `eyebrow`, `bullet-check`) ada di `src/styles/global.css`.

| Wajib | Diwujudkan lewat |
| --- | --- |
| **Problem** | Section "Jangan sampai salah memilih sistem": kasir biasa vs Liburania |
| **Solusi** | 8 fitur (penjelajah tab), pendalaman QR & Gate, Visitor, Tenant, Integrasi |
| **Ditujukan ke siapa** | Kartu pintasan di bawah foto hero, 4 kategori destinasi, 4 skala event |
| **CTA ke WhatsApp** | Semua CTA `wa.me` lewat `src/data/site.ts`; pesan menyebut konteks (kategori, fitur, section) |
| **Jadwalkan Demo** | Hero, menu ponsel, CTA penutup, bar ponsel, footer. Header memakai "Konsultasi Gratis" (permintaan klien) |

- Urutan section: hero (foto penuh + kartu pintasan), band jenis wisata (kata besar berfoto + pita karcis), mengapa sistem khusus, fitur, QR & gate, visitor, tenant, solusi destinasi, event, integrasi, harga + pesan merek, FAQ, CTA penutup.
- Navigasi 9 item (label lengkap di menu ponsel, label pendek di header desktop mulai `xl`).
- Harga dari klien: **mulai Rp299.000 per bulan**. Pesan merek: "Murah boleh, tapi jangan murahan. Mahal percuma kalau fiturnya tidak terpakai." Motto "Jelas harganya. Jelas fiturnya. Jelas manfaatnya."
- Tab (fitur, destinasi, event) memakai `src/scripts/tabs.ts`; semua panel ada di HTML dan tampil berurutan bila JS mati. Tautan `#solusi-alam`, `#event-besar`, `#fitur-tenant`, dst. membuka tab terkait.
- Dilarang menu/konten F&B, Retail, Hotel, Villa, Jasa. Tenant/POS tenant hanya sebagai bagian ekosistem destinasi.

## Struktur proyek

```
src/
  pages/index.astro        # hanya merakit section
  layouts/Base.astro       # <head>, metadata SEO, font
  components/              # satu komponen = satu section / satu tanggung jawab
  data/
    site.ts                # URL, label CTA, builder tautan kontak
    hero.ts, comparison.ts, features.ts, spotlights.ts,
    destinations.ts, events.ts, integrations.ts, faq.ts  # konten per section
  scripts/                 # satu file per perilaku (tabs, reveal, nav, mobile-cta, analytics)
  styles/                  # global.css + berkas per area bila membesar
  assets/images/           # SEMUA gambar (WebP), dioptimalkan astro:assets
    brand/                 # logo (lossless WebP) + master logo
public/                    # hanya favicon dan js-enabled.js (URL harus tetap)
```

Konten (teks, daftar fitur, tabel tantangan) disimpan di `src/data/`, bukan ditulis langsung di komponen. Komponen hanya menampilkan; menambah/mengubah fitur cukup mengedit data.

## Kontak dan demo

**Semua CTA diarahkan ke WhatsApp**, bukan ke formulir `liburania.com/business/kontak?modul=...` yang tertera di materi sumber. Nomor dan pola tautan mengikuti landing page POS (`../pos retail service/src/data/site.ts`):

| CTA | Tujuan |
| --- | --- |
| **Jadwalkan Demo** | `https://wa.me/6281291235801?text=` + "Halo, saya ingin menjadwalkan demo Liburania Ticketing System." |
| Konsultasi / Hubungi Kami | `wa.me` dengan pesan konsultasi umum |

- Nomor `+62 812-9123-5801` sama dengan landing page POS (satu payung perusahaan; sudah dikonfirmasi).
- Simpan nomor dan builder tautan di satu tempat (`src/data/site.ts`: `whatsappUrl(text)`, `consultUrlFor(context)`, `demoUrl`, `pricingUrl`), jangan menulis URL di tiap komponen.
- Tombol **Jadwalkan Demo** tidak boleh dihapus; pesan WhatsApp-nya menyebut modul yang sedang aktif.
- Landing page tidak memerlukan form lead atau kalender booking baru.

## Logo dan ikon

Sudah disalin dari proyek POS dan siap dipakai:

| Berkas | Fungsi |
| --- | --- |
| `src/assets/images/brand/logo-liburania.webp` | Logo versi berwarna (header) |
| `src/assets/images/brand/logo-liburania-white.webp` | Logo versi putih (footer gelap) |
| `public/favicon.png` | Favicon |
| `public/js-enabled.js` | Menambahkan kelas `js` ke `<html>` agar CSS progressive enhancement tab/animasi tidak menyembunyikan konten saat JS mati (dimuat dari `public/` karena CSP `script-src 'self'`) |
| `src/assets/images/brand/logo-liburania-master.webp` | Master logo 1920×1080, lossless (tidak dirujuk halaman, jadi tidak ikut build) |
| `src/components/Logo.astro` | Logo "Liburania | Business", prop `tone` (`color`/`white`) dan `loading` |

Ikon memakai SVG inline gaya Feather lewat `src/components/Icon.astro` (path di `src/data/icons.ts`), tanpa dependency ikon.

## Gambar

Pengerjaan gambar menyusul. Hal yang sudah ditetapkan:

- Referensi dari halaman sumber: 21 gambar per modul (`tik-*.jpg` dan `event-*.jpg` di `liburania.com/lb/poztix/`). Gambar tidak boleh di-hotlink, karena CSP memakai `img-src 'self' data:`; semua gambar harus berada lokal.
- Letak berkas: semua gambar di `src/assets/images/` dalam format WebP (foto: kualitas 86; logo: *lossless*) dan selalu ditampilkan lewat `astro:assets`. `public/` hanya untuk favicon.
- Penamaan: huruf kecil dipisah tanda hubung, diawali modul, misalnya `ticketing-hero.jpg`, `event-feature-qr.jpg`.
- Hero diprioritaskan (`loading="eager"`, `fetchpriority="high"`); gambar di bawah fold lazy-load; tetapkan `width`/`height` untuk mencegah layout shift.
- Screenshot aplikasi hanya boleh berasal dari sistem asli, bukan hasil gambar generatif.
- Selama aset belum ada, `src/components/ImageSlot.astro` menampilkan penanda bergaris dengan kode gambar. Kode dan deskripsinya ada di `src/data/ticketing.ts`, `src/data/event.ts`, `Hero.astro`, dan `FinalCTA.astro`:

| Kode | Letak | Isi gambar |
| --- | --- | --- |
| HERO-01 | Hero (foto latar penuh) | Sementara `destination-integrated.webp`; idealnya foto landscape khusus hero (sisi kiri lapang untuk teks) |
| WHY-01 | Perbandingan, kolom kasir biasa | Sudah ada: `ticketing-challenge-sales-channels.webp` |
| GATE-01 | QR & Gate | Sudah ada: `hero-qr-entry.webp` |
| DSB-01 | Visitor management | Terpasang: `dashboard-visitor-sales.webp` (ilustrasi konsep tanpa merek, data contoh; ganti dengan screenshot asli bila ada) |
| DST-01 s.d. DST-04 | Solusi destinasi: alam, indoor, wisata buatan, kawasan terpadu | Terpasang: `destination-nature.webp`, `destination-indoor.webp`, `destination-waterpark.webp`, `destination-integrated.webp` |
| EVT-01 s.d. EVT-04 | Tab skala event: kecil, menengah, besar, indoor & outdoor | Terpasang: `event-small.webp`, `event-medium.webp`, `event-large.webp`, `event-indoor-outdoor.webp` |
| CTA-01 | CTA penutup | Terpasang: `cta-destination-ticket.webp` |

Semua gambar tersimpan sebagai WebP di `src/assets/images/`.

## Keamanan dan performa

- `vercel.json` disalin dari proyek POS: CSP ketat (`default-src 'self'`, tanpa script/style pihak ketiga), HSTS, `X-Content-Type-Options`, `X-Frame-Options: DENY`, Referrer-Policy, Permissions-Policy, dan COOP.
- Cache: `/_astro/*` immutable satu tahun; aset statis di root satu minggu dengan `stale-while-revalidate`.
- `assetsInlineLimit: 0` di Vite agar tidak ada inline script/data-URI yang melanggar CSP.
- Bila nanti memasang analytics (GTM/GA4), CSP harus diperlonggar secara sengaja untuk domain itu saja. Event `demo_click`, `sales_click`, `pricing_click`, dan `tab_select` dikirim ke `window.dataLayer` bila tersedia.
- Praktik performa yang sudah diterapkan: foto hero dimuat *eager* dengan `fetchpriority="high"` (LCP), foto lain *lazy-load*, font subset latin di-*preload*, semua gambar lewat `astro:assets` dengan `srcset`/`sizes` dan *lazy-load*, gambar di panel tab tersembunyi baru diunduh saat tabnya dibuka, bullet daftar memakai CSS (bukan ikon SVG per butir) agar DOM ramping, animasi tak berujung hanya memakai `transform`/`opacity`, dan JavaScript klien sekitar 5 KB.
- Gambar baru: konversi ke WebP lalu simpan di `src/assets/images/` dengan nama huruf kecil bertanda hubung; jangan simpan PNG mentah di repo.
- Sasaran: LCP ≤ 2,5 detik, CLS ≤ 0,1, JavaScript klien sekecil mungkin (Astro mengirim nol JS kecuali yang kita tulis di `src/scripts/`).

## Build dan deployment

- Development: `npm run dev`.
- Pemeriksaan TypeScript/Astro: `npm run check`.
- Build: `npm run build` (menjalankan `astro check` lalu `astro build`).
- Preview hasil build: `npm run preview`.
- Vercel: preset Astro, build command `npm run build`, output directory `dist`.
- Output statis; adapter server tidak diperlukan. Environment variable belum diperlukan.
- Isi `site` di `astro.config.mjs` setelah URL produksi final diputuskan, agar canonical dan `og:url` aktif.

Proyek disiapkan agar dapat dideploy ke Vercel; publikasi dilakukan ketika diminta.

## Aturan implementasi

- Layout responsif, semantic HTML, focus keyboard jelas, tab aksesibel (`role="tablist"`, `aria-selected`, navigasi panah).
- Jangan klaim di luar materi: harga, paket berlangganan, biaya transaksi, spesifikasi perangkat, integrasi teknis, cara kerja deteksi anomali, mode offline. Untuk Event, jangan klaim race timing, nomor BIB, sertifikat, bracket, atau hasil lomba (materi bagian 1.9 dan 2.9).
- Teks, tombol, label, dan alur dibuat lewat kode agar tajam dan responsif.
- Kode mengikuti `AGENTS.md`: maksimal sekitar 500 baris per berkas, prinsip SOLID, satu tanggung jawab per berkas.
- Sebelum menyerahkan hasil: jalankan check/build, periksa tampilan ponsel/tablet/desktop, tab fitur/destinasi/event, hash panel (mis. `#solusi-alam`), dan pastikan seluruh CTA membuka WhatsApp dengan pesan yang benar.

## Keputusan yang masih terbuka

| Pertanyaan | Asumsi sementara |
| --- | --- |
| URL produksi dan domain | Belum diisi |
| Gambar dan logo resmi | Menyusul |
| Nama badan usaha untuk footer | "© 2026 Liburania Business" |
