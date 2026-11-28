# Rencana Revisi: Liburania Ticketing System

Disusun dari master prompt klien (percakapan 28 Nov 2026), halaman `liburania.com/business`, `/modul/ticketing`, `/modul/event`, dan `/modul/visitor`, serta kode saat ini. Dek Gamma klien tidak bisa dibaca (403), dan master prompt terpotong di "7.D Indoor & Outdo...".

## 1. Membaca keinginan klien

### Pergeseran besar

| Aspek | Sistem kita sekarang | Yang diminta klien |
| --- | --- | --- |
| Produk | "Liburania Ticketing & Event", dua modul setara dipilih lewat tab | **Liburania Ticketing System**, satu produk. Event hanya salah satu kemampuan |
| Positioning | Alat jual tiket + validasi QR | **Integrated Ticketing & Destination Management Platform**: seluruh perjalanan pengunjung, dari beli tiket sampai tenant dan laporan |
| Nada visual | Ceria, neo-brutalist (border tebal, bayangan keras, kuning) | **Profesional, modern, premium, minimalis**, konversi tinggi |
| Pesan inti | Fitur dan kemudahan | **"Murah boleh, tapi jangan murahan. Mahal percuma kalau fiturnya tidak terpakai."** Sistem yang *tepat*, bukan paling murah atau paling banyak fitur |
| Harga | Mulai Rp149.000/bulan | **Mulai Rp299.000/bulan** |
| Navigasi | 5 item | 9 item + CTA "Konsultasi Gratis" |
| Cakupan fitur | 8 fitur dari materi (katalog, multikanal, QR, gate, promo, venue, kasir, analitik) | Ditambah **kiosk mandiri, visitor management, tenant management + POS tenant, integrasi accounting/HR, BI, API** |
| Target | 5 jenis destinasi + 5 jenis acara | **4 kategori destinasi** (alam, indoor, buatan, besar/terintegrasi) + **4 skala event**. Penekanan: bukan cuma untuk waterpark besar |

### Cara pandang klien (yang harus terasa di halaman)

1. **Edukatif sebelum jualan.** Calon pelanggan sering salah pilih (pakai sistem kasir biasa). Halaman harus meluruskan dulu, baru menawarkan.
2. **Inklusif soal skala.** "Tidak ada batasan harus menjadi destinasi besar untuk menggunakan sistem profesional." Wisata kecil harus merasa diajak.
3. **Jujur dan transparan.** Fitur yang butuh hardware atau integrasi wajib diberi catatan. Tidak mengarang.
4. **Fokus.** Halaman produk ticketing saja. Tenant/POS adalah bagian ekosistem destinasi, bukan produk F&B/Retail. Dilarang menu F&B, Retail, Hotel, Villa, Jasa.
5. **Satu ekosistem.** Visual hero menampilkan semua titik operasional saling terhubung.

## 2. Konsep kreatif: "Satu Perjalanan Pengunjung"

Benang merah halaman adalah **perjalanan satu tiket**: dibeli (loket/online/kiosk), dipindai di gerbang, dipakai di wahana, belanja di tenant, lalu tercatat di dasbor. Setiap section adalah satu "halte" di perjalanan itu. Ini menerjemahkan positioning "integrated" menjadi sesuatu yang dilihat, bukan hanya dibaca.

### Ide interaksi (semua TypeScript/CSS ringan, tanpa dependency)

| Ide | Section | Keterangan |
| --- | --- | --- |
| **Peta ekosistem hidup** | Hero | Komposisi UI berbasis kode (bukan screenshot palsu): kartu dasbor, ponsel QR, gate, kiosk, tenant, grafik. Satu "token tiket" bergerak melintasi node dengan animasi CSS. Diberi label "ilustrasi alur", diganti screenshot asli bila tersedia |
| **Penggeser "Kasir Biasa vs Liburania"** | Mengapa sistem khusus | Dua kolom perbandingan dengan baris yang muncul berpasangan; di ponsel jadi toggle dua tombol |
| **Penjelajah 8 fitur** | Fitur utama | Daftar fitur lengket di kiri, panel detail di kanan (fitur + manfaat + catatan hardware). Memakai ulang logika tablist yang sudah ada di `scripts/modules.ts`, digeneralisasi |
| **"Pilih jenis wisata Anda"** | Solusi destinasi | 4 tab kategori. Chip kebutuhan menyorot fitur terkait. Tombol CTA mengirim pesan WhatsApp yang menyebut kategori, mis. "Halo, saya pengelola wisata alam dan ingin konsultasi Liburania Ticketing System." Konversi lebih personal |
| **Penggeser skala event** | Event | Kontrol 4 langkah (Kecil, Menengah, Besar, Indoor & Outdoor). Kebutuhan bertambah saat skala naik, menegaskan "sistem tumbuh bersama bisnis" |
| **Diagram hub integrasi** | Integrasi sistem | Ticketing di tengah, jari-jari ke Gate/Turnstile, Kiosk, Pembayaran, Accounting, HR, BI, API. Tiap jari-jari punya label status: "standar", "add-on", "sesuai konfigurasi" |
| **Manifesto harga** | Harga | Pesan "Murah boleh, tapi jangan murahan" besar, lalu "Mulai Rp299.000/bulan", lalu tiga motto. Tanpa tabel paket karangan |
| **FAQ tanpa JS** | FAQ | `<details>` bawaan + data terstruktur `FAQPage` (hanya setelah jawaban disetujui klien) |
| **Scrollspy navigasi** | Header | Item menu aktif mengikuti section; perluas `scripts/nav.ts` |

## 3. Struktur halaman baru

| # | Section (anchor) | Isi | Komponen |
| --- | --- | --- | --- |
| 1 | Hero (`#beranda`) | Headline "Satu sistem ticketing untuk berbagai jenis destinasi dan event", subheadline, CTA "Konsultasikan Kebutuhan Anda" + "Lihat Fitur Ticketing", peta ekosistem | `Hero.astro`, `EcosystemMap.astro` (baru) |
| 2 | Pita jenis wisata | Marquee contoh destinasi dan event | `UseCaseBand.astro` (data diperbarui) |
| 3 | Mengapa sistem khusus | "Jangan sampai salah memilih sistem", perbandingan dua kolom, kesimpulan | `WhySpecialSystem.astro` (pengganti `Problems.astro`) |
| 4 | Fitur utama (`#ticketing-system`) | 8 fitur dengan manfaat | `FeatureExplorer.astro` (pengganti `Features.astro`) |
| 5 | QR Validation & Gate (`#qr-gate`) | Pendalaman QR, gate, turnstile, kiosk; catatan kompatibilitas hardware | `GateAccess.astro` (diperluas) |
| 6 | Visitor Management (`#visitor`) | Monitoring pengunjung, kapasitas, statistik; dasbor | `VisitorInsight.astro` (dari `Dashboard.astro`) |
| 7 | Tenant Management (`#tenant`) | Tenant, POS tenant, revenue sharing; pesan "pendapatan di luar tiket masuk" | `TenantSpotlight.astro` (baru) |
| 8 | Solusi destinasi | 4 kategori, contoh, kebutuhan, pesan penutup | `DestinationFinder.astro` (pengganti `Audience.astro`) |
| 9 | Event Management (`#event`) | 4 skala event | `EventScale.astro` (baru) |
| 10 | Integrasi Sistem (`#integrasi`) | Hub integrasi + catatan transparansi | `IntegrationHub.astro` (baru) |
| 11 | Harga (`#harga`) | Manifesto + Rp299.000/bulan + CTA | `Pricing.astro` (ditulis ulang) |
| 12 | FAQ (`#faq`) | Pertanyaan umum | `Faq.astro` (baru) |
| 13 | CTA penutup | "Dari wisata kecil hingga destinasi besar", Jadwalkan Demo + Konsultasi Gratis | `FinalCTA.astro` |

Dihapus: `ModuleSwitch.astro`, `AudiencePicker.astro`, sistem tab dua modul, cross-sell antarmodul, `data/modules.ts` (warna per modul).

## 4. Perubahan arsitektur data

Prinsip `AGENTS.md` tetap: komponen hanya menampilkan, data di `src/data/`, satu berkas per area.

```
src/data/
  site.ts            # nama produk, harga 299.000, nav 9 item, label CTA, builder WhatsApp
  types.ts           # tipe baru: Feature (+benefit, +note), Destination, EventTier, Integration, FaqItem
  hero.ts            # headline, subheadline, node ekosistem
  comparison.ts      # kasir biasa vs Liburania
  features.ts        # 8 fitur
  destinations.ts    # 4 kategori destinasi
  events.ts          # 4 skala event
  integrations.ts    # node integrasi + status
  faq.ts             # pertanyaan dan jawaban (menunggu klien)
```

`site.ts` mendapat builder baru `consultUrlFor(context)` agar pesan WhatsApp menyebut konteks (kategori destinasi, skala event, section). Semua CTA tetap lewat helper ini.

## 5. Arah visual (premium minimalis)

- Kurangi border tebal dan bayangan keras; ganti dengan permukaan bersih, garis tipis, radius lembut, dan bayangan halus berlapis.
- Palet: satu warna dasar gelap yang tenang (navy) untuk kepercayaan, satu aksen hangat untuk CTA, latar putih tulang. Warna ceria lama dipakai hemat sebagai aksen kategori.
- Tipografi: pertahankan Plus Jakarta Sans untuk isi. Judul tetap Bricolage atau diganti Montserrat (klien pernah menyebut suka Montserrat).
- Ritme: section gelap untuk "Mengapa" dan "Harga" sebagai jeda visual; sisanya terang dan lapang.
- Token warna dipusatkan di `global.css` agar perubahan arah desain klien nanti cukup di satu tempat.

## 6. Aturan konten dan risiko klaim

Master prompt klien sendiri melarang mengarang fitur. Status tiap kemampuan baru:

| Kemampuan | Bukti publik | Perlakuan |
| --- | --- | --- |
| QR, gate, turnstile, multikanal, promo, venue/jadwal/kursi, kasir, analitik | Halaman modul ticketing/event | Aman |
| Accounting, HR & Payroll | Add-on di `/business` | Aman, label "add-on" |
| Tenant management | Disebut di headline `/business`; tidak ada halaman rinci | Pakai rincian dari master prompt, perlu konfirmasi klien |
| Self-service kiosk, Business Intelligence, Custom API, revenue sharing, monitoring kapasitas | Hanya di master prompt | Pakai karena instruksi pemilik produk, beri catatan "sesuai konfigurasi/implementasi", minta konfirmasi tertulis |
| Deteksi anomali transaksi | Ada di halaman modul, tidak ada di master prompt | Pertahankan di fitur analitik |
| Race timing, BIB, mode offline | Tidak ada | Tetap dilarang |
| Logo mitra (Taman Safari, Faunaland, dll.) | Ada di `/business` | Jangan dipakai tanpa izin dan aset resmi |

Dokumen yang perlu diperbarui: `infrastructure.md` (produk, harga, struktur), `AGENTS.md` bagian 3 (master prompt jadi sumber konten kedua), dan simpan master prompt utuh sebagai `Master_Prompt_Klien_Ticketing_System.md`.

## 7. Tahapan kerja

| Fase | Pekerjaan | Hasil |
| --- | --- | --- |
| 0 | Simpan master prompt utuh, perbarui `infrastructure.md` dan `AGENTS.md`, putuskan pertanyaan terbuka | Sumber kebenaran baru |
| 1 | Data: `site.ts` (harga 299.000, nav, CTA), berkas data baru, tipe baru | Konten terstruktur |
| 2 | Bongkar sistem tab dua modul; rakit ulang `index.astro` sesuai urutan baru | Kerangka halaman |
| 3 | Section baru: Why, FeatureExplorer, Tenant, Destination, EventScale, Integration, FAQ | Halaman lengkap |
| 4 | Hero ekosistem dan restyle premium (token warna, tipografi, bayangan) | Tampilan final |
| 5 | SEO: title/description baru, `Product` + `Offer` (IDR 299000), `FAQPage`, canonical untuk URL target; perbarui laporan gambar (8 foto kategori, hero, gate, kiosk, tenant) | Siap rilis |
| 6 | `npm run check` + `npm run build`, serahkan untuk uji manual | Verifikasi |

Setiap berkas tetap di bawah ±500 baris; `global.css` dipecah bila restyle membesar.

## 8. Pertanyaan untuk klien

1. **Sisa master prompt** terpotong di "7.D Indoor & Outdo...". Section Integrasi, Harga, FAQ, dan penutup belum terbaca. Mohon kirim utuh.
2. **Dek Gamma** tidak bisa diakses otomatis. Mohon ekspor PDF.
3. **CTA:** header memakai "Konsultasi Gratis" sesuai prompt. Apakah "Jadwalkan Demo" tetap dipertahankan di hero, CTA penutup, dan bar ponsel? (Aturan proyek lama mewajibkannya.)
4. **Desain:** klien sedang menyiapkan konsep desain. Apakah kami menunggu desain itu, atau restyle premium sesuai rencana ini lalu disesuaikan?
5. **Konfirmasi fitur:** kiosk, BI, custom API, revenue sharing tenant, dan monitoring kapasitas benar tersedia?
6. **FAQ:** daftar pertanyaan dan jawaban resmi (biaya hardware, biaya transaksi, lama implementasi, dukungan).
7. **Harga Rp299.000/bulan** sudah termasuk apa? Cukup ditulis "mulai dari" tanpa rincian?
8. **URL:** `liburania.com/business/ticketing` saat ini 404. Halaman ini di-deploy di path itu (perlu `base` di Astro) atau di domain terpisah?
9. **Logo mitra** di `/business` boleh dipakai sebagai bukti sosial?
