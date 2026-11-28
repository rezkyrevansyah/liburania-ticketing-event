# Infrastruktur — Landing Page Liburania Business: Ticketing & Event

Dokumen ini menetapkan stack untuk satu landing page promosi modul **Ticketing** dan **Event**. Konten bersumber dari `Materi_Modul_Liburania_Ticketing_dan_Event.md`. Pola infrastruktur mengikuti landing page F&B/Retail/Jasa (`../../liburania-business-landing/dove/infrastructure.md`) agar kedua proyek seragam dan mudah dirawat. Aturan penulisan kode ada di `AGENTS.md`.

## Stack

| Bagian | Teknologi / keputusan |
| --- | --- |
| Framework | Astro dengan output `static` |
| Bahasa | TypeScript (`astro/tsconfigs/strict`) |
| Styling | Tailwind CSS v4 lewat `@tailwindcss/vite`; CSS tambahan hanya untuk kebutuhan desain khusus |
| Interaksi | TypeScript ringan tanpa framework: tab modul, navigasi mobile, animasi muncul saat scroll |
| Animasi | CSS transition dan Intersection Observer; hormati `prefers-reduced-motion` |
| Gambar | Aset lokal, dioptimalkan lewat `astro:assets` (lihat bagian Gambar) |
| Font | Judul: Bricolage Grotesque (`@fontsource-variable/bricolage-grotesque`); isi: Plus Jakarta Sans (`@fontsource-variable/plus-jakarta-sans`). Keduanya self-hosted |
| Package manager | npm; commit `package-lock.json` |
| Hosting | Vercel |
| Backend, database, autentikasi | Tidak diperlukan untuk cakupan ini |

Versi mengikuti proyek POS agar kompatibel: Astro `^7.4.13`, Tailwind & `@tailwindcss/vite` `^4.3.5`, TypeScript `^6.0.3`, `@astrojs/check` `^0.9.12`, Node `>=22.23.0`. Saat inisialisasi, pasang versi stabil terbaru yang saling cocok dan ikuti konfigurasi resmi versinya. Tidak ada React, Vue, atau library UI lain; semua interaksi halaman ini cukup dengan TypeScript biasa.

## Konsep halaman (instruksi klien, wajib)

Landing page **wajib** memuat lima hal berikut, sama seperti landing page F&B/Retail/Jasa:

| Wajib | Diwujudkan lewat |
| --- | --- |
| **Problem** | Section tantangan: 4 masalah per modul (materi 1.3 dan 2.3) |
| **Solusi** | Section fitur (8 per modul), dashboard, dan validasi/akses gerbang |
| **Ditujukan ke siapa** | Pilihan jenis pengguna di hero dan section jenis destinasi/event (materi 1.7 dan 2.7) |
| **CTA ke WhatsApp** | Semua CTA memakai tautan `wa.me` dengan pesan terisi (lihat bagian Kontak) |
| **Jadwalkan Demo** | Tombol utama, selalu ada di header, hero, dan CTA penutup serta bar CTA mobile |

Satu halaman (`index.astro`) dengan dua modul setara, **Liburania Ticketing** dan **Liburania Event** (nama payung: **Liburania Ticketing & Event**), dipilih lewat tab. Nama Poztix tidak dipakai di tampilan (keputusan klien).

- Isi kedua modul **selalu ada di HTML**; JavaScript hanya mengatur tab mana yang tampil. Halaman tetap terbaca bila JS gagal.
- Tab mendukung hash `#ticketing` dan `#event` agar link iklan atau WhatsApp bisa langsung membuka modul yang tepat.
- Urutan section: hero (+ ditujukan ke siapa), pita jenis usaha, problem (+ tab modul), fitur, dasbor, akses gerbang, untuk siapa, harga, CTA penutup.
- Harga dari klien: **mulai Rp149.000 per bulan** untuk kedua modul, dengan motto "Jelas harganya. Jelas fiturnya. Jelas manfaatnya." Rincian paket, biaya transaksi, dan FAQ tetap tidak boleh dikarang.
- Desain sumber ada di file Wonder "Jerboa" (artboard desktop dan mobile).

## Struktur proyek

```
src/
  pages/index.astro        # hanya merakit section
  layouts/Base.astro       # <head>, metadata SEO, font
  components/              # satu komponen = satu section / satu tanggung jawab
  data/
    site.ts                # URL, label CTA, builder tautan kontak
    ticketing.ts           # konten modul Ticketing
    event.ts               # konten modul Event
  scripts/                 # satu file per perilaku (tabs, reveal, nav, analytics)
  styles/                  # global.css + berkas per area bila membesar
  assets/images/           # gambar untuk dioptimalkan astro:assets
public/                    # logo, favicon (disajikan apa adanya)
```

Konten (teks, daftar fitur, tabel tantangan) disimpan di `src/data/`, bukan ditulis langsung di komponen. Komponen hanya menampilkan; menambah/mengubah fitur cukup mengedit data.

## Kontak dan demo

**Semua CTA diarahkan ke WhatsApp**, bukan ke formulir `liburania.com/business/kontak?modul=...` yang tertera di materi sumber. Nomor dan pola tautan mengikuti landing page POS (`../pos retail service/src/data/site.ts`):

| CTA | Tujuan |
| --- | --- |
| **Jadwalkan Demo** (modul aktif) | `https://wa.me/6281291235801?text=` + pesan, mis. "Halo, saya ingin menjadwalkan demo Liburania Ticketing." / "...Liburania Event." Sebelum pengunjung memilih modul, pesan menyebut "Liburania Ticketing & Event" |
| Konsultasi / Hubungi Kami | `wa.me` dengan pesan konsultasi umum |

- Nomor `+62 812-9123-5801` sama dengan landing page POS (satu payung perusahaan; sudah dikonfirmasi).
- Simpan nomor dan builder tautan di satu tempat (`src/data/site.ts`: `whatsappUrl(text)`, `demoUrlFor(product)`), jangan menulis URL di tiap komponen.
- Tombol **Jadwalkan Demo** tidak boleh dihapus; pesan WhatsApp-nya menyebut modul yang sedang aktif.
- Landing page tidak memerlukan form lead atau kalender booking baru.

## Logo dan ikon

Sudah disalin dari proyek POS dan siap dipakai:

| Berkas | Fungsi |
| --- | --- |
| `public/logo-liburania.png` | Logo versi berwarna (header) |
| `public/logo-liburania-white.png` | Logo versi putih (footer gelap) |
| `public/favicon.png` | Favicon |
| `public/js-enabled.js` | Menambahkan kelas `js` ke `<html>` agar CSS progressive enhancement tab/animasi tidak menyembunyikan konten saat JS mati (dimuat dari `public/` karena CSP `script-src 'self'`) |
| `assets/logo/logo_liburania.png` | Master logo (tidak ikut build; boleh dihapus bila master disimpan di tempat lain) |
| `src/components/Logo.astro` | Logo "Liburania | Business", prop `tone` (`color`/`white`) dan `loading` |

Ikon memakai SVG inline gaya Feather lewat `src/components/Icon.astro` (path di `src/data/icons.ts`), tanpa dependency ikon.

## Gambar

Pengerjaan gambar menyusul. Hal yang sudah ditetapkan:

- Referensi dari halaman sumber: 21 gambar per modul (`tik-*.jpg` dan `event-*.jpg` di `liburania.com/lb/poztix/`). Gambar tidak boleh di-hotlink, karena CSP memakai `img-src 'self' data:`; semua gambar harus berada lokal.
- Letak berkas: `src/assets/images/` untuk gambar konten (dioptimalkan `astro:assets`), `public/` hanya untuk logo dan favicon.
- Penamaan: huruf kecil dipisah tanda hubung, diawali modul, misalnya `ticketing-hero.jpg`, `event-feature-qr.jpg`.
- Hero diprioritaskan (`loading="eager"`, `fetchpriority="high"`); gambar di bawah fold lazy-load; tetapkan `width`/`height` untuk mencegah layout shift.
- Screenshot aplikasi hanya boleh berasal dari sistem asli, bukan hasil gambar generatif.
- Selama aset belum ada, `src/components/ImageSlot.astro` menampilkan penanda bergaris dengan kode gambar. Kode dan deskripsinya ada di `src/data/ticketing.ts`, `src/data/event.ts`, `Hero.astro`, dan `FinalCTA.astro`:

| Kode | Letak | Isi gambar |
| --- | --- | --- |
| HERO-01 | Hero | Pengunjung memindai e-tiket QR di gerbang masuk |
| TIK-T1 s.d. T4 / EVT-T1 s.d. T4 | Kartu tantangan | Ilustrasi tiap tantangan |
| TIK-F3 / EVT-F3 | Kartu fitur Validasi QR | Petugas memindai QR pengunjung/peserta |
| TIK-F8 / EVT-F8 | Kartu fitur gelap | Tangkapan layar aplikasi asli (analitik / daftar transaksi) |
| TIK-D1 / EVT-D1 | Dasbor | Tangkapan layar dasbor asli |
| TIK-D2 / EVT-D2 | Akses gerbang | Gerbang atau _turnstile_ dengan pemindai QR |
| TIK-S1 s.d. S5 / EVT-S1 s.d. S5 | Untuk siapa | Jenis destinasi / jenis acara |
| CTA-01 | CTA penutup | Pengunjung tersenyum menunjukkan e-tiket di ponsel |

## Keamanan dan performa

- `vercel.json` disalin dari proyek POS: CSP ketat (`default-src 'self'`, tanpa script/style pihak ketiga), HSTS, `X-Content-Type-Options`, `X-Frame-Options: DENY`, Referrer-Policy, Permissions-Policy, dan COOP.
- Cache: `/_astro/*` immutable satu tahun; aset statis di root satu minggu dengan `stale-while-revalidate`.
- `assetsInlineLimit: 0` di Vite agar tidak ada inline script/data-URI yang melanggar CSP.
- Bila nanti memasang analytics (GTM/GA4), CSP harus diperlonggar secara sengaja untuk domain itu saja. Event `demo_click`, `sales_click`, dan `module_select` dikirim ke `window.dataLayer` bila tersedia.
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

- Layout responsif, semantic HTML, focus keyboard jelas, tab modul aksesibel (`role="tablist"`, `aria-selected`, navigasi panah).
- Jangan klaim di luar materi: harga, paket berlangganan, biaya transaksi, spesifikasi perangkat, integrasi teknis, cara kerja deteksi anomali, mode offline. Untuk Event, jangan klaim race timing, nomor BIB, sertifikat, bracket, atau hasil lomba (materi bagian 1.9 dan 2.9).
- Teks, tombol, label, dan alur dibuat lewat kode agar tajam dan responsif.
- Kode mengikuti `AGENTS.md`: maksimal sekitar 500 baris per berkas, prinsip SOLID, satu tanggung jawab per berkas.
- Sebelum menyerahkan hasil: jalankan check/build, periksa tampilan ponsel/tablet/desktop, tab modul, hash `#ticketing`/`#event`, dan pastikan seluruh CTA membuka WhatsApp dengan pesan yang benar.

## Keputusan yang masih terbuka

| Pertanyaan | Asumsi sementara |
| --- | --- |
| URL produksi dan domain | Belum diisi |
| Gambar dan logo resmi | Menyusul |
| Nama badan usaha untuk footer | "© 2026 Liburania Business" |
