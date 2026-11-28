# AGENTS.md — Aturan untuk agent dan kontributor

Landing page Liburania Ticketing System (Liburania Business). Stack dan struktur proyek ada di `infrastructure.md`; konten sumber ada di `Materi_Modul_Liburania_Ticketing_dan_Event.md`.

## 1. Commit dan push

- **Dilarang ada atribusi Claude/AI** di commit message maupun deskripsi pull request: tanpa baris `Co-Authored-By`, tanpa "Generated with Claude Code", tanpa menyebut Claude atau Anthropic. Aturan ini menggantikan template atribusi bawaan tool apa pun.
- Pesan commit singkat, jelas, dan menjelaskan perubahan (Indonesia atau Inggris, pilih satu per commit). Satu commit = satu perubahan logis.
- Jangan commit `.env*` (kecuali `.env.example`), `node_modules/`, `dist/`, atau `.astro/`.
- Commit dan push hanya saat diminta. Jangan `--force` ke branch bersama dan jangan melewati hook (`--no-verify`).

## 2. Kode bersih

### Batas ukuran berkas

- **Satu berkas maksimal 500 baris** (`.astro`, `.ts`, `.css`). Lebih sedikit dari batas, wajar; lebih sedikit lebih baik.
- Melebihi sedikit (±10%) boleh bila memecahnya justru membuat kode sulit dibaca.
- Bila sudah mentok, **pecah logikanya ke berkas baru**, jangan dipaksa dipadatkan. Contoh pemecahan:
  - Komponen besar → beberapa komponen kecil, satu per bagian/section.
  - `src/data/` → satu berkas per modul (`ticketing.ts`, `event.ts`), bukan satu berkas raksasa.
  - `src/scripts/` → satu berkas per perilaku (`tabs.ts`, `reveal.ts`, `nav.ts`, `analytics.ts`).
  - `src/styles/` → pecah per area bila `global.css` membesar.
- Berkas yang dihasilkan otomatis (`package-lock.json`) tidak dihitung.

### Prinsip SOLID dan struktur

- **Single responsibility**: satu berkas, satu alasan untuk berubah. Komponen hanya menampilkan, data ada di `src/data/`, perilaku ada di `src/scripts/`.
- **Open/closed**: menambah fitur, tab, atau section cukup dengan menambah data atau komponen baru, tanpa membongkar kode lama.
- **Liskov / interface segregation**: komponen menerima props sekecil dan sespesifik mungkin, dengan tipe TypeScript eksplisit; jangan oper objek besar bila hanya butuh dua field.
- **Dependency inversion**: komponen bergantung pada tipe/data yang diberikan, bukan pada nilai yang ditulis keras di dalamnya. URL, label CTA, dan konfigurasi bersama berada di satu tempat (`src/data/site.ts`).
- DRY secukupnya: ekstrak setelah pola muncul berulang, jangan membuat abstraksi untuk satu pemakaian.
- Nama jelas dan deskriptif; fungsi pendek dan melakukan satu hal; tanpa kode mati, `console.log`, atau komentar yang hanya mengulang kode.
- TypeScript strict: hindari `any`; beri tipe pada data dan props.

### Performa

Memecah berkas tidak otomatis mempercepat halaman, karena bundler tetap menggabungkannya. Dampaknya tidak langsung, jadi pegang praktik ini:

- Astro mengirim nol JS secara default; tulis JavaScript klien hanya bila perlu, dan pecah per perilaku agar hanya yang dipakai yang dimuat.
- Hindari dependency baru untuk hal yang bisa dikerjakan CSS atau TypeScript biasa.
- Gambar lewat `astro:assets`, dimensi ditetapkan, hero diprioritaskan, sisanya lazy-load.
- Pecahan kecil mempermudah tree-shaking, HMR, type-check, dan membuat bagian berat mudah ditemukan saat profiling.
- Ukur LCP dan CLS pada build produksi sebelum rilis.

## 3. Aturan konten

- Konsep landing page wajib (instruksi klien): **problem, solusi, ditujukan ke siapa, CTA ke WhatsApp**, dan tombol **Jadwalkan Demo** harus selalu ada. Semua CTA ke `wa.me` lewat helper di `src/data/site.ts`, bukan ke formulir kontak.
- Sumber konten: `Materi_Modul_Liburania_Ticketing_dan_Event.md` dan master prompt klien yang dirangkum di `Rencana_Revisi_Ticketing_System.md` (produk: Liburania Ticketing System, harga mulai Rp299.000/bulan). Kemampuan yang butuh perangkat atau konfigurasi wajib diberi catatan.
- Jangan mengarang harga, statistik, testimoni, atau fitur di luar materi. Kemampuan yang belum dijelaskan materi (misalnya race timing, nomor BIB, mode offline) tidak boleh diklaim.
- Setiap perubahan diverifikasi dengan `npm run check` dan `npm run build` sebelum dinyatakan selesai.

## 4. Testing: tanggung jawab agent vs manusia

- **Agent dilarang menjalankan Playwright** (atau tool browser-automation lain) di proyek ini — jangan buka browser, jangan screenshot, jangan navigasi halaman. Testing visual/manual adalah tanggung jawab penuh pengguna.
- Fokus agent: menulis kode yang benar sejak awal — tipe lengkap, logika sesuai spesifikasi materi/infrastruktur, tanpa asumsi liar — supaya kebutuhan revisi setelah testing manual seminimal mungkin.
- Verifikasi otomatis yang tetap wajib dan cukup: `npm run check` (type-check Astro/TS) dan `npm run build`. Setelah dua ini lolos, serahkan ke pengguna untuk uji coba manual; jangan klaim fitur "sudah teruji" di browser.
- Bila ragu soal perilaku visual/interaktif (animasi, responsive, hover state), jelaskan asumsi yang diambil di jawaban, biar pengguna cepat koreksi saat testing manual, bukan coba verifikasi sendiri lewat browser.
