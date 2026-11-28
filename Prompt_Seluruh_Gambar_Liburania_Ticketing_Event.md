# Prompt Seluruh Gambar — Liburania Ticketing & Event

Disusun berdasarkan pemeriksaan langsung landing page `http://localhost:4321/#fitur` pada 28 November 2026, termasuk perpindahan tampilan Ticketing dan Event serta pemeriksaan ukuran pada desktop dan ponsel.

## 1. Hasil analisis dan cakupan

Website menjual sistem pengelolaan tiket untuk pengelola destinasi, pengelola venue, dan penyelenggara acara. Gambar harus membantu calon pelanggan membayangkan operasional mereka: penjualan yang tertata, pemeriksaan QR, gerbang yang lancar, dan pemantauan penjualan. Foto tempat wisata saja belum cukup; aktivitas petugas dan pengunjung menjadi penghubung dengan manfaat produk.

Terdapat **28 slot gambar unik: 24 foto suasana dan 4 ilustrasi antarmuka sistem**. Masing-masing ID di dokumen ini mengikuti ID placeholder yang benar-benar ada pada halaman. Sebagian slot baru terlihat setelah beralih modul.

| Kelompok | Ticketing | Event | Bersama | Jumlah |
| --- | ---: | ---: | ---: | ---: |
| Hero | — | — | 1 | 1 |
| Tantangan operasional | 4 | 4 | — | 8 |
| Fitur unggulan: QR dan analitik/anomali | 2 | 2 | — | 4 |
| Dasbor | 1 | 1 | — | 2 |
| Operasional akses/gerbang | 1 | 1 | — | 2 |
| Kategori pelanggan / Untuk siapa | 5 | 5 | — | 10 |
| CTA penutup | — | — | 1 | 1 |
| **Total** | **13** | **13** | **2** | **28** |

### Arah visual

Desain halaman memakai bingkai tegas, sudut membulat, elemen stiker, dan warna kuning, merah-oranye, biru, serta merah muda. Foto yang paling cocok adalah fotografi komersial dokumenter: terang, hangat, aktivitas masuk akal, dan terasa seperti operasional sungguhan di Indonesia. Hindari menambah ornamen stiker, bentuk lengkung, dan teks pemasaran ke dalam gambar karena website sudah menyediakan semuanya.

Warna yang teramati pada stylesheet halaman:

| Fungsi | Warna |
| --- | --- |
| Teks/bingkai gelap | `#1A1433` |
| CTA merah-oranye | `#D8380F` |
| Kuning | `#FFC530` |
| Biru | `#2D4BFF` |
| Merah muda | `#D6337F` |
| Latar biru muda | `#E9EDFF` |
| Latar merah muda | `#FFE6F1` |

Gunakan warna tersebut sebagai aksen alami pada pakaian, perlengkapan, signage polos, atau UI. Tidak perlu memaksa semua warna masuk ke setiap foto.

### Elemen yang sudah tersedia dan tidak perlu dibuat lewat AI

- Logo header `/logo-liburania.png` dan logo putih footer `/logo-liburania-white.png` sudah tersedia. Pertahankan aset resmi tersebut.
- Kartu e-tiket hero, grafik kecil penjualan per kanal, badge “Sekali pindai”, status “Gerbang Utama”, ikon fitur, tombol WhatsApp, latar dekoratif, garis bingkai, dan bayangan sudah dibuat oleh website.
- Enam dari delapan kartu fitur pada setiap modul memakai ikon, bukan slot foto tambahan. Tidak perlu membuat 16 gambar fitur.
- Navigasi, pilihan persona pengunjung website, deretan kategori bergerak, harga, dan footer tidak memiliki kebutuhan foto tambahan pada layout yang diperiksa.
- Dokumen ini mencakup gambar isi halaman yang ada. Gambar Open Graph untuk pratinjau tautan tidak teridentifikasi sebagai slot pada halaman ini.

## 2. Cara menggunakan prompt

1. Pilih satu ID, lalu salin seluruh blok **Prompt siap pakai** milik ID itu. Setiap blok sudah mandiri; tidak perlu menempelkan instruksi global dari bagian lain.
2. Atur rasio di generator mengikuti kolom ukuran. Prompt meminta ukuran target; bila generator hanya mendukung ukuran tertentu, pilih rasio paling dekat dan resolusi tertinggi, kemudian crop/resize ke ukuran target saat ekspor.
3. Generate **satu gambar per prompt**, bukan kolase, contact sheet, atau beberapa alternatif dalam satu kanvas.
4. Jika alat memiliki kolom negative prompt, pindahkan kalimat terakhir yang diawali `Avoid:` ke kolom tersebut. Jika tidak, biarkan dalam prompt utama.
5. Simpan hasil mentah dengan nama master yang disarankan; ekspor versi website ke `.webp`. Nama file di sini adalah usulan yang konsisten, bukan nama file yang sudah ada di proyek.
6. Periksa tangan, pemindai, layar ponsel, arah gerbang, jumlah orang, dan crop sebelum dipasang. QR pada ilustrasi bersifat dekoratif; jangan menggunakannya sebagai tiket operasional.

Prompt memakai bahasa Inggris untuk merinci adegan dan komposisi, dengan label UI berbahasa Indonesia. Foto menampilkan orang fiktif; UI memakai data dummy. Keberhasilan ukuran piksel dan teks tetap bergantung pada generator, sehingga pemeriksaan hasil diperlukan.

### Perbedaan foto suasana dan UI produk

Empat ID **TIK-F8, EVT-F8, TIK-D1, EVT-D1** adalah ilustrasi antarmuka sementara. Prompt sengaja meminta UI datar dan terbaca, bukan foto laptop. Bentuk UI tersebut merupakan usulan visual berdasarkan fitur yang dijelaskan pada landing page; bukan tampilan produk yang sudah diverifikasi. Saat dipasang, gunakan keterangan HTML seperti **“Ilustrasi antarmuka; tampilan aktual dapat berbeda.”** Ganti dengan screenshot sistem asli ketika tersedia. Jangan menyebut hasil AI sebagai screenshot resmi.

## 3. Ukuran, bentuk, dan crop berdasarkan halaman

Angka tampilan berikut dibulatkan dari ukuran DOM saat pemeriksaan. Desktop memiliki viewport terlapor sekitar 1046 piksel; pemeriksaan ponsel menghasilkan lebar konten viewport sekitar 355 piksel. Ini contoh ukuran aktual saat audit, bukan ukuran tetap untuk seluruh perangkat. Resolusi master di bawah adalah rekomendasi ekspor, bukan ukuran CSS yang ditemukan.

| Slot | Bentuk pada halaman | Contoh desktop | Contoh ponsel | Master yang disarankan | Cara memasang |
| --- | --- | --- | --- | --- | --- |
| HERO-01 | Hampir persegi, atas melengkung seperti kubah | 479 × 501 | 263 × 275 | 1600 × 1600; 1:1 | Cover; pusat 50% 50%; lengkungan dari CSS |
| TIK-T1–T4, EVT-T1–T4 | Gambar atas kartu desktop; strip sempit di kiri pada ponsel | 221 × 190 | 104 × sekitar 168–188 | 1200 × 1200; 1:1 | Cover; subjek utama di tengah agar crop ponsel aman |
| TIK-F3, EVT-F3 | Foto lebar di kartu unggulan | 471 × sekitar 360–389 | 306 × 200 | 1600 × 1200; 4:3 | Cover; hindari objek penting di kanan atas karena badge |
| TIK-F8, EVT-F8 | Panel UI kecil dengan tinggi mengikuti kartu | 250 × sekitar 310–334 | 266 × 160 | 1200 × 1200; 1:1 | Contain; beri latar; jangan crop teks UI |
| TIK-D1, EVT-D1 | Screenshot besar dengan rasio tetap | 461 × 288 | 306 × 191 | 1920 × 1200; 16:10 | Contain; rasio 16:10 sesuai bingkai |
| TIK-D2, EVT-D2 | Hampir persegi, sudut kanan atas melengkung besar | 501 × 512 | 275 × 281 | 1600 × 1600; 1:1 | Cover; objek inti di tengah/kiri, jauhi sudut kanan atas |
| TIK-S1–S5, EVT-S1–S5 | Kartu sempit vertikal di desktop, lebih lebar di carousel ponsel | 175 × 220 | 238 × 180 | 1200 × 1200; 1:1 | Cover; satu subjek pusat, lingkungan tetap terbaca |
| CTA-01 | Foto potret dalam kartu sedikit miring pada desktop; lebih mendatar di ponsel | Sekitar 348 × 520 sebelum rotasi | Sekitar 258 × 220 sebelum rotasi | 1200 × 1800; 2:3 | Cover; wajah dan ponsel berada di pita tengah |

**Konsekuensi penting:** satu rasio sumber tidak akan menutup semua bentuk tanpa crop. Master persegi dipilih untuk foto kartu yang berubah rasio. Untuk CTA, komposisi sengaja merapatkan wajah dan ponsel di bagian tengah sehingga masih masuk saat foto potret dipotong menjadi lebih mendatar.

**Perhatian pada F8:** bingkai saat ini bisa menjadi potret pada desktop dan lanskap pada ponsel. Mengisi panel tersebut dengan UI menggunakan `object-fit: cover` akan memotong informasi. Gunakan `contain` dengan latar senada, atau pertahankan rasio kotak pada wrapper saat implementasi. Prompt saja tidak dapat memperbaiki perbedaan rasio CSS.

Semua foto dibuat sebagai persegi/persegi panjang penuh dan **tanpa transparansi**. Jangan membuat sudut membulat, bentuk arch, border, shadow, atau rotasi permanen dalam file. Website akan memberi bentuk akhir.

## 4. Daftar aset dan nama file


| ID | Kebutuhan | Jenis | Master | Nama ekspor website |
| --- | --- | --- | --- | --- |
| HERO-01 | E-tiket dipindai saat masuk destinasi | Foto | 1600 × 1600; 1:1 | `hero-qr-entry.webp` |
| TIK-T1 | Penjualan dari beberapa kanal masih terpisah | Foto | 1200 × 1200; 1:1 | `ticketing-challenge-sales-channels.webp` |
| TIK-T2 | Antrean saat pemeriksaan tiket manual | Foto | 1200 × 1200; 1:1 | `ticketing-challenge-entry-queue.webp` |
| TIK-T3 | Banyak kategori dan harga tiket | Foto | 1200 × 1200; 1:1 | `ticketing-challenge-ticket-categories.webp` |
| TIK-T4 | Pengelola mengecek laporan manual | Foto | 1200 × 1200; 1:1 | `ticketing-challenge-manual-report.webp` |
| EVT-T1 | Penjualan event dari beberapa kanal | Foto | 1200 × 1200; 1:1 | `event-challenge-sales-channels.webp` |
| EVT-T2 | Antrean peserta di pintu venue | Foto | 1200 × 1200; 1:1 | `event-challenge-checkin-queue.webp` |
| EVT-T3 | Kategori tiket, promo, dan kuota acara | Foto | 1200 × 1200; 1:1 | `event-challenge-ticket-tiers.webp` |
| EVT-T4 | Panitia menyusun laporan acara | Foto | 1200 × 1200; 1:1 | `event-challenge-manual-report.webp` |
| TIK-F3 | Validasi QR tiket wisata | Foto | 1600 × 1200; 4:3 | `ticketing-feature-qr-validation.webp` |
| TIK-F8 | Ringkasan analitik dan transaksi yang perlu ditinjau | Ilustrasi UI | 1200 × 1200; 1:1 | `ticketing-feature-analytics.webp` |
| EVT-F3 | Validasi QR peserta acara | Foto | 1600 × 1200; 4:3 | `event-feature-qr-validation.webp` |
| EVT-F8 | Daftar transaksi yang perlu ditinjau | Ilustrasi UI | 1200 × 1200; 1:1 | `event-feature-transaction-review.webp` |
| TIK-D1 | Dasbor operasional destinasi | Ilustrasi UI | 1920 × 1200; 16:10 | `ticketing-dashboard.webp` |
| EVT-D1 | Dasbor operasional acara | Ilustrasi UI | 1920 × 1200; 16:10 | `event-dashboard.webp` |
| TIK-D2 | Turnstile destinasi dengan akses QR | Foto | 1600 × 1600; 1:1 | `ticketing-gate-turnstile.webp` |
| EVT-D2 | Akses peserta ke venue acara | Foto | 1600 × 1600; 1:1 | `event-gate-entry.webp` |
| TIK-S1 | Theme park dan waterpark | Foto | 1200 × 1200; 1:1 | `ticketing-sector-theme-waterpark.webp` |
| TIK-S2 | Museum dan wisata budaya | Foto | 1200 × 1200; 1:1 | `ticketing-sector-museum-culture.webp` |
| TIK-S3 | Wisata alam | Foto | 1200 × 1200; 1:1 | `ticketing-sector-nature-tourism.webp` |
| TIK-S4 | Event dan venue berkursi | Foto | 1200 × 1200; 1:1 | `ticketing-sector-event-venue.webp` |
| TIK-S5 | Rekreasi dan atraksi | Foto | 1200 × 1200; 1:1 | `ticketing-sector-recreation-attraction.webp` |
| EVT-S1 | Maraton dan lomba lari | Foto | 1200 × 1200; 1:1 | `event-sector-running-race.webp` |
| EVT-S2 | Kompetisi olahraga | Foto | 1200 × 1200; 1:1 | `event-sector-sports-competition.webp` |
| EVT-S3 | Konser dan festival | Foto | 1200 × 1200; 1:1 | `event-sector-concert-festival.webp` |
| EVT-S4 | Pameran dan konferensi | Foto | 1200 × 1200; 1:1 | `event-sector-exhibition-conference.webp` |
| EVT-S5 | Event spesial di destinasi | Foto | 1200 × 1200; 1:1 | `event-sector-destination-special-event.webp` |
| CTA-01 | Pengunjung puas dengan e-tiket | Foto | 1200 × 1800; 2:3 | `cta-happy-visitor-eticket.webp` |

## 5. Prompt siap pakai untuk 28 gambar

Urutan berikut mengikuti alur halaman. Gambar Ticketing dan Event dipisahkan supaya mudah dikerjakan bertahap.


### A. Hero bersama


#### 01. HERO-01 — E-tiket dipindai saat masuk destinasi

- **Fungsi:** Menyatukan janji tiket digital dan alur masuk yang lancar dalam satu adegan utama.
- **Ukuran master:** 1600 × 1600; 1:1.
- **File master:** `hero-qr-entry.png`.
- **File website:** `hero-qr-entry.webp`.
- **Posisi awal gambar:** `50% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Petugas memindai e-tiket pengunjung di gerbang destinasi wisata.

**Prompt siap pakai:**

```text
Target output: 1600 x 1600; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A cheerful but believable admission moment at a contemporary Indonesian leisure destination that also hosts small outdoor events. A female visitor in her late twenties holds her smartphone upright while a uniformed attendant uses a compact handheld QR scanner, with a companion waiting a step behind. The phone screen faces the scanner; the scanner lens is aimed at the QR on the screen from about 15 cm away. Both are looking at the admission interaction, with relaxed, natural expressions. Show the visitor and attendant from mid-torso upward, with partial entrance lanes, tropical planting, and restrained yellow and blue venue accents in the background. Two or three softly focused visitors suggest healthy attendance without a dense crowd. Place both faces around x=35–65%, y=32–43%; place phone and scanner around x=40–58%, y=52–61%. Keep the upper corners and the bottom-right quarter visually quiet: the website applies an arched crop and overlays ticket and channel cards. Do not put a second ticket card, graph, or promotional text in the photograph. Use a 35 mm documentary perspective and soft late-morning daylight.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


### B. Tantangan Ticketing


#### 02. TIK-T1 — Penjualan dari beberapa kanal masih terpisah

- **Fungsi:** Menunjukkan kerja rekonsiliasi manual tanpa membuat operator terlihat tidak kompeten.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `ticketing-challenge-sales-channels.png`.
- **File website:** `ticketing-challenge-sales-channels.webp`.
- **Posisi awal gambar:** `50% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Petugas loket mencocokkan struk penjualan dengan perangkat pencatatan yang terpisah.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A close documentary photograph inside an Indonesian attraction ticket office. One ticketing employee is reconciling a small stack of thermal receipts with a desktop POS screen and a separate booking phone on a practical counter. Focus on the employee's two hands sorting receipts in the central vertical strip; show the face only partially near the upper center. The POS and phone have visibly different, simple layouts with no readable customer information. The image should suggest disconnected sales sources and extra manual work, not financial misconduct. Place receipts, fingertips, and the edge of the POS within x=35–65%, y=35–65%, so the main story remains visible in a narrow mobile crop. Peripheral devices may extend beyond this area. Use a medium close-up at desk height, an unbranded yellow lanyard, warm neutral counter, a cobalt-blue folder, and soft window light. Keep the workspace moderately busy but plausible; only a few receipts and two devices, not a mountain of paper.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


#### 03. TIK-T2 — Antrean saat pemeriksaan tiket manual

- **Fungsi:** Membuat masalah antrean langsung dikenali pengelola destinasi.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `ticketing-challenge-entry-queue.png`.
- **File website:** `ticketing-challenge-entry-queue.webp`.
- **Posisi awal gambar:** `50% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Pengunjung mengantre saat petugas memeriksa tiket di pintu masuk wisata.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A realistic queue at the entrance of a medium-sized Indonesian tourist attraction on a moderately busy weekend morning. A ticket attendant at the center is checking a visitor's paper ticket manually while a short line of six to eight visitors waits behind simple lane barriers. Show neutral, slightly patient expressions rather than anger. The central visitor and attendant should be at x=40–60%, with their ticket-checking hands around y=52%; the queue recedes into the background along the central axis. Include a shaded entrance canopy, tropical greenery, ordinary casual clothing, and one subtle yellow wayfinding panel without readable lettering. Photograph at visitor eye level with a 50 mm lens, enough depth of field to understand the queue but clear emphasis on the admission bottleneck. Make the entrance functional, safe, and familiar; do not portray crowd crush, confrontation, or an emergency. The image must remain understandable when its left and right edges are cropped into a narrow vertical thumbnail.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


#### 04. TIK-T3 — Banyak kategori dan harga tiket

- **Fungsi:** Menggambarkan kompleksitas kategori, paket, dan periode harga.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `ticketing-challenge-ticket-categories.png`.
- **File website:** `ticketing-challenge-ticket-categories.webp`.
- **Posisi awal gambar:** `50% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Petugas menata pilihan kategori tiket dan harga di meja loket.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A detailed editorial photograph at an Indonesian leisure-park ticket counter. In the central area, an attendant's hand is comparing three small upright ticket-category cards with clean color bands: blue, yellow, and muted coral. A larger out-of-focus pricing board is behind them, with a few aligned rows suggesting adult, child, and bundled admission options. Show category complexity through structured cards and pricing rows, not through a wall of illegible text. The cards occupy x=38–62%, y=32–68%, and the hand enters naturally from below. Include a modest calculator and the edge of a ticket printer off-center, with the card arrangement remaining the single focal point. Use tactile paper, realistic shadows, a clean but actively used counter, soft daylight, and a 50 mm close-up perspective. Any tiny writing must be unobtrusive and nonessential. Avoid promises, discount percentages, large price claims, or fake official destination branding. Keep the story legible as a small vertically cropped image.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


#### 05. TIK-T4 — Pengelola mengecek laporan manual

- **Fungsi:** Menghubungkan laporan yang tersebar dengan lambatnya pemantauan operasional.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `ticketing-challenge-manual-report.png`.
- **File website:** `ticketing-challenge-manual-report.webp`.
- **Posisi awal gambar:** `50% 45%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Pengelola destinasi membandingkan laporan kertas dengan catatan di meja kerja.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A candid photograph of an Indonesian destination operations manager, around forty, seated in a modest back office reviewing printed admission reports. The manager wears a plain navy polo and compares one sheet of tabular figures with a small notebook, using a pen. A blurred laptop is off to the side, not the main subject. Show focused concentration and mild uncertainty, without an exaggerated stressed pose or hands covering the face. Arrange the manager's face around x=50%, y=32%, and the report and pen around x=50%, y=57%, in one central vertical band. A softly visible window overlooks the attraction entrance, providing operational context. Use balanced natural light, subtle warm paper tones, a yellow sticky note without text, and a 50 mm environmental portrait. Keep paper numbers too small to read as real financial records. The image should communicate time spent assembling an overview, with no blame or accusation.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


### C. Tantangan Event


#### 06. EVT-T1 — Penjualan event dari beberapa kanal

- **Fungsi:** Membedakan masalah penjualan acara dari konteks loket destinasi.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `event-challenge-sales-channels.png`.
- **File website:** `event-challenge-sales-channels.webp`.
- **Posisi awal gambar:** `50% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Panitia mencocokkan data penjualan tiket dari beberapa perangkat di meja operasional.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

An observational photograph in a temporary event-production office at an Indonesian indoor venue. A ticketing coordinator in a plain charcoal crew shirt and blank lanyard compares a tablet booking list with printed POS receipts and a phone showing a generic sales list. Use only one coordinator and three believable information sources, not a collage of floating screens. Their hands, the receipt pile, and the tablet edge cluster around x=40–60%, y=45–65%, with the coordinator's attentive face above. A blurred flight case and an unbranded stage schedule pinned to a background board suggest a real event environment. Soft daylight mixed with neutral venue lighting, practical folding desk, restrained blue and yellow accents. Photograph from a slightly elevated three-quarter angle with a 50 mm perspective. Convey the extra work of combining separate sales records. No readable attendee names, private messages, recognizable vendor logos, giant spreadsheets, or theatrical frustration.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


#### 07. EVT-T2 — Antrean peserta di pintu venue

- **Fungsi:** Membuat hambatan validasi peserta terlihat konkret.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `event-challenge-checkin-queue.png`.
- **File website:** `event-challenge-checkin-queue.webp`.
- **Posisi awal gambar:** `50% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Peserta acara mengantre di meja pemeriksaan tiket venue.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A believable early-evening admission queue at a medium-sized Indonesian festival venue. A central crew member is manually matching an attendee's ticket to a printed list at a check-in desk while six to ten attendees wait in an organized but slow line. Put the check-in exchange in the central narrow strip: attendee face near x=46%, y=30%, ticket and clipboard at x=50%, y=55%. Let the queue recede behind them, with plain crowd-control barriers, blank lanyards, and softly lit venue doors. Include subtle warm amber event lighting with a small cobalt-blue accent, while skin remains natural and faces remain readable. Shoot at eye level with a documentary 50 mm lens. The atmosphere suggests a delay that better operations could improve, without distressed crowds, aggressive expressions, security confrontation, or unsafe density. No famous performers, branded event names, or readable personal data. Make the main interaction recognizable even as a narrow vertical mobile thumbnail.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


#### 08. EVT-T3 — Kategori tiket, promo, dan kuota acara

- **Fungsi:** Memvisualisasikan pengaturan tiket yang beragam tanpa bergantung pada teks kecil.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `event-challenge-ticket-tiers.png`.
- **File website:** `event-challenge-ticket-tiers.webp`.
- **Posisi awal gambar:** `50% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Panitia membandingkan kartu kategori dan periode penjualan tiket acara.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A practical event-planning desk photographed in an Indonesian venue production room. The main subject is a compact central arrangement of three ticket-category sample cards with understated blue, yellow, and coral bands, beside a small calendar sheet and a few round capacity tokens. A coordinator's hand is aligning the middle card, suggesting the work of balancing ticket classes, sale periods, and quotas. Put the cards and hand within x=37–63%, y=30–68%, so they survive a narrow vertical crop. Include the blurred edge of a simple seating sketch in the background, but no dense UI or floating elements. Use physical paper with real texture, believable desk shadows, clean neutral overhead lighting, and an intimate 50 mm close-up. Tiny category writing may be indistinct; the image must work without reading labels. Avoid VIP luxury clichés, exaggerated discount signs, invented promises, or piles of colorful tickets filling the entire frame.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


#### 09. EVT-T4 — Panitia menyusun laporan acara

- **Fungsi:** Menunjukkan sulitnya memperoleh gambaran acara ketika laporan masih manual.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `event-challenge-manual-report.png`.
- **File website:** `event-challenge-manual-report.webp`.
- **Posisi awal gambar:** `50% 45%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Koordinator acara mencocokkan laporan penjualan dan catatan penggunaan tiket.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A candid environmental portrait of an Indonesian event operations lead in a plain black crew shirt, reviewing a printed sales report and a separate gate tally on a clipboard at a small backstage desk. One hand points to a row while the other holds a pen naturally. Keep the face at x=50%, y=30–38%, and both reports close together at x=45–55%, y=55–65%. The lead looks concentrated, not panicked. Softly blurred flight cases, a radio resting on the desk, and a neutral production-room doorway establish the event context without distracting from the report review. Use a documentary 50 mm lens, realistic mixed indoor light corrected for natural skin, and restrained warm and blue accents. Numbers and names should not be readable as real data. Convey a fragmented overview through the two documents rather than dramatic disorder. Preserve the central action when cropped to a slim portrait thumbnail.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


### D. Fitur unggulan Ticketing


#### 10. TIK-F3 — Validasi QR tiket wisata

- **Fungsi:** Menjelaskan cara kerja fitur dengan interaksi fisik yang jelas.
- **Ukuran master:** 1600 × 1200; 4:3.
- **File master:** `ticketing-feature-qr-validation.png`.
- **File website:** `ticketing-feature-qr-validation.webp`.
- **Posisi awal gambar:** `48% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Petugas mengarahkan pemindai QR ke e-tiket di ponsel pengunjung.

**Prompt siap pakai:**

```text
Target output: 1600 x 1200; 4:3. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A precise, inviting close-up of digital ticket validation at an Indonesian leisure attraction entrance. One visitor holds a smartphone upright with a simple white e-ticket screen and a single decorative QR-like pattern. An attendant uses a compact black handheld barcode scanner aimed at the phone screen from 10–20 cm away. The phone screen must face the scanner lens; the attendant's grip and the visitor's fingers must be anatomically plausible. Place phone, scanning hand, and scanner in the left-center and middle of the frame, around x=25–62%, y=35–70%. Show part of the attendant's cobalt polo and a relaxed visitor's shoulder; faces can be softly visible in the background rather than dominating. A blurred entrance gate and tropical foliage provide context. Keep the top-right 25% free of essential details because the website places a circular badge there. Use a 50 mm lens, soft daylight, crisp device details, and controlled realistic highlights on the phone. No laser beam, hologram, generated badge, or decorative data overlay.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


#### 11. TIK-F8 — Ringkasan analitik dan transaksi yang perlu ditinjau

- **Fungsi:** Memberi cuplikan analitik yang terbaca pada kartu fitur kecil.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `ticketing-feature-analytics.png`.
- **File website:** `ticketing-feature-analytics.webp`.
- **Posisi awal gambar:** `50% 50%; contain`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Ilustrasi panel analitik tiket dengan grafik kanal dan penanda transaksi untuk ditinjau.

- **Pemasangan:** gunakan `object-fit: contain`, latar senada, dan keterangan HTML bahwa gambar merupakan ilustrasi antarmuka.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

Design a single square analytics detail panel for a proposed Liburania Ticketing interface. This is a temporary product illustration using fictional demo data, not a verified screenshot. Show only the flat interface panel, front-facing and edge-to-edge. Do not shrink a whole desktop application into the square. Use a heading “Analitik Tiket”, a small period chip “Hari ini”, and two clear numeric tiles: “Tiket terjual” 480 and “Tiket terpakai” 360. Below, display four simple horizontal bars labeled “Loket” 192, “Situs web” 144, “Agen” 96, and “Reseller” 48, proportional to those values. Add a restrained amber notice “2 transaksi perlu ditinjau”, without calling transactions fraud. Include a small secondary label “Data contoh”. Use large clean Indonesian labels, 28–32 px body type on the 1200 px canvas, generous spacing, a white or very pale lilac workspace, dark ink text #1A1433, primary blue #2D4BFF, and amber accents #FFC530. Make this panel look like a coherent crop from the same product family as the full dashboard, without a physical device, outer frame, or website headline.

Render as one opaque, crisp, perfectly front-facing digital interface with aligned typography and realistic information hierarchy. Use fictional data only, with the text wordmark rather than recreating the official logo. Prioritize readable correct labels over decorative complexity; leave out an optional detail if it causes broken text. Avoid: photography, people, physical screens, laptop frames, browser chrome, perspective, tilt, 3D rendering, collage, marketing slogans, microtext, dense unreadable tables, clipped labels, inconsistent numbers, floating cards outside the application, fake official certification, and watermarks.
```


### E. Fitur unggulan Event


#### 12. EVT-F3 — Validasi QR peserta acara

- **Fungsi:** Menunjukkan validasi peserta pada lingkungan acara yang berbeda dari destinasi wisata.
- **Ukuran master:** 1600 × 1200; 4:3.
- **File master:** `event-feature-qr-validation.png`.
- **File website:** `event-feature-qr-validation.webp`.
- **Posisi awal gambar:** `48% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Panitia memindai QR e-tiket peserta di pintu venue acara.

**Prompt siap pakai:**

```text
Target output: 1600 x 1200; 4:3. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A realistic close documentary photograph of admission staff validating an attendee's digital ticket at an Indonesian concert or conference venue foyer. A crew member in a plain charcoal shirt and blank lanyard uses a compact handheld scanner aimed at a decorative QR-like code on the attendee's smartphone screen. The attendee naturally turns the screen toward the scanner, not toward the camera. Place the phone and scanning interaction at x=30–58%, y=45–65%, with natural hands and a credible short scanning distance. A softly visible attendee face and crew face show calm concentration. The background has orderly lane barriers and warm venue doors with a subtle blue lighting accent; avoid a giant stage or dense crowd. Keep the upper-right quarter quiet for an existing circular website badge. Use a 50 mm perspective, natural skin, clear device geometry, warm neutral indoor light, and enough focus to understand the validation action. No beams, holograms, floating check marks, printed promotional headline, or imitation official event logo.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


#### 13. EVT-F8 — Daftar transaksi yang perlu ditinjau

- **Fungsi:** Memperjelas fitur deteksi anomali melalui daftar transaksi, bukan grafik generik.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `event-feature-transaction-review.png`.
- **File website:** `event-feature-transaction-review.webp`.
- **Posisi awal gambar:** `50% 50%; contain`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Ilustrasi daftar transaksi acara dengan dua penanda perlu ditinjau.

- **Pemasangan:** gunakan `object-fit: contain`, latar senada, dan keterangan HTML bahwa gambar merupakan ilustrasi antarmuka.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

Design a square, focused transaction-review panel for a proposed Liburania Event application. This is a temporary UI concept with fictional demo records, not a verified screenshot. Show a single flat front-facing interface, with no laptop, browser chrome, or surrounding marketing layout. Heading “Tinjau Transaksi”; subheading “Festival Senja · Data contoh”. A simple summary strip reads “2 perlu ditinjau”. Below it show a compact three-row table with clearly spaced columns “ID”, “Nilai”, and “Status”: EVT-0041 | Rp350.000 | Perlu ditinjau; EVT-0042 | Rp700.000 | Selesai; EVT-0043 | Rp350.000 | Perlu ditinjau. Use small amber status badges for the two review rows and a restrained green badge for the completed row. Add a modest blue action “Lihat detail” below the list. Do not invent a reason for the flag or accuse a buyer of fraud. White panels on #F7F6FB, dark ink #1A1433, blue #2D4BFF, 12 px radii, thin borders, minimal shadows, clean Indonesian typography with body labels around 28–32 px. Design for a small website thumbnail: few rows, high legibility, no dense sidebar.

Render as one opaque, crisp, perfectly front-facing digital interface with aligned typography and realistic information hierarchy. Use fictional data only, with the text wordmark rather than recreating the official logo. Prioritize readable correct labels over decorative complexity; leave out an optional detail if it causes broken text. Avoid: photography, people, physical screens, laptop frames, browser chrome, perspective, tilt, 3D rendering, collage, marketing slogans, microtext, dense unreadable tables, clipped labels, inconsistent numbers, floating cards outside the application, fake official certification, and watermarks.
```


### F. Dasbor


#### 14. TIK-D1 — Dasbor operasional destinasi

- **Fungsi:** Menunjukkan gambaran produk yang konkret dan layak diganti screenshot asli nanti.
- **Ukuran master:** 1920 × 1200; 16:10.
- **File master:** `ticketing-dashboard.png`.
- **File website:** `ticketing-dashboard.webp`.
- **Posisi awal gambar:** `50% 50%; contain`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Ilustrasi dasbor Ticketing berisi penjualan, penggunaan tiket, kanal, dan aktivitas gerbang.

- **Pemasangan:** gunakan `object-fit: contain`, latar senada, dan keterangan HTML bahwa gambar merupakan ilustrasi antarmuka.

**Prompt siap pakai:**

```text
Target output: 1920 x 1200; 16:10. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

Create one high-resolution 1920 × 1200, 16:10, flat desktop application UI concept for Liburania Ticketing. It is a temporary illustration of capabilities described on the landing page, not a verified product screenshot. Only output the complete interface: no device mockup, browser toolbar, perspective, promotional headline, or outer border. Use a 220 px dark ink #1A1433 sidebar with the text wordmark “Liburania” and module label “Ticketing”; navigation: Ringkasan, Produk Tiket, Penjualan, Gerbang, Laporan. Main workspace #F7F6FB, white cards, blue #2D4BFF primary actions, amber #FFC530 chart accent, light borders and 10–12 px radii. Use practical typography: 36 px page title and 22–24 px body text. Main title “Ringkasan Destinasi”; date chip “28 Nov 2026”; visible secondary label “Data contoh”. Four KPI cards: Pendapatan Rp24.000.000; Tiket terjual 480; Tiket terpakai 360; Perlu ditinjau 2. Under them, two charts: sales by channel, Loket 192 / Situs web 144 / Agen 96 / Reseller 48; ticket usage, Terpakai 360 / Belum dipakai 120. Bottom panels: best-selling tickets Tiket Dewasa 300, Tiket Anak 120, Paket Keluarga 60; and gate admissions Gerbang Utama 250, Gerbang Timur 110. Use the numbers consistently; channel and product counts total 480, gate counts total 360. Keep all panels unclipped and the dashboard calm, credible, and readable.

Render as one opaque, crisp, perfectly front-facing digital interface with aligned typography and realistic information hierarchy. Use fictional data only, with the text wordmark rather than recreating the official logo. Prioritize readable correct labels over decorative complexity; leave out an optional detail if it causes broken text. Avoid: photography, people, physical screens, laptop frames, browser chrome, perspective, tilt, 3D rendering, collage, marketing slogans, microtext, dense unreadable tables, clipped labels, inconsistent numbers, floating cards outside the application, fake official certification, and watermarks.
```


#### 15. EVT-D1 — Dasbor operasional acara

- **Fungsi:** Membantu penyelenggara membayangkan pemantauan satu acara secara menyeluruh.
- **Ukuran master:** 1920 × 1200; 16:10.
- **File master:** `event-dashboard.png`.
- **File website:** `event-dashboard.webp`.
- **Posisi awal gambar:** `50% 50%; contain`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Ilustrasi dasbor Event berisi pendapatan, tiket terjual, check-in, dan kanal penjualan.

- **Pemasangan:** gunakan `object-fit: contain`, latar senada, dan keterangan HTML bahwa gambar merupakan ilustrasi antarmuka.

**Prompt siap pakai:**

```text
Target output: 1920 x 1200; 16:10. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

Create one high-resolution 1920 × 1200, 16:10, flat desktop UI concept for Liburania Event, matching a practical Ticketing product family. This is a temporary illustration with fictional demo data, not an official screenshot. Output the interface only; no device, perspective, browser frame, or landing-page headline. A 220 px dark ink #1A1433 sidebar shows the text wordmark “Liburania”, module “Event”, and navigation Ringkasan, Acara, Produk Tiket, Penjualan, Gerbang, Laporan. Use white cards on #F7F6FB, blue #2D4BFF buttons and chart bars, amber #FFC530 secondary highlights, fine borders, 10–12 px radii, 36 px page title and 22–24 px body text. Main heading “Ringkasan Acara”; selector “Festival Senja”; date “28 Nov 2026”; visible label “Data contoh”. Four KPIs: Pendapatan Rp210.000.000; Tiket terjual 1.200; Sudah check-in 900; Perlu ditinjau 3. Sales-channel bar chart: Situs web 720, POS 240, Agen 180, Reseller 60. Usage chart: Sudah check-in 900, Belum check-in 300. Lower panels show categories Reguler 900 and Premium 300, plus gate counts Gerbang A 600 and Gerbang B 300. Counts must agree across panels. Give each chart enough breathing room and keep important labels fully inside the canvas. No extra unsupported features such as AI forecasting, identity recognition, or messaging automation.

Render as one opaque, crisp, perfectly front-facing digital interface with aligned typography and realistic information hierarchy. Use fictional data only, with the text wordmark rather than recreating the official logo. Prioritize readable correct labels over decorative complexity; leave out an optional detail if it causes broken text. Avoid: photography, people, physical screens, laptop frames, browser chrome, perspective, tilt, 3D rendering, collage, marketing slogans, microtext, dense unreadable tables, clipped labels, inconsistent numbers, floating cards outside the application, fake official certification, and watermarks.
```


### G. Operasional gerbang


#### 16. TIK-D2 — Turnstile destinasi dengan akses QR

- **Fungsi:** Menunjukkan hubungan tiket digital dengan perangkat akses fisik.
- **Ukuran master:** 1600 × 1600; 1:1.
- **File master:** `ticketing-gate-turnstile.png`.
- **File website:** `ticketing-gate-turnstile.webp`.
- **Posisi awal gambar:** `45% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Pengunjung melewati turnstile destinasi setelah memindai e-tiket.

**Prompt siap pakai:**

```text
Target output: 1600 x 1600; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A believable documentary photograph of a modern but modest Indonesian attraction entrance with two waist-high stainless-steel tripod turnstiles and attached small QR readers. Focus on the nearest lane, where one visitor has just presented a smartphone to the reader and is walking forward through the open passage. An attendant in a simple blue polo supervises from the side; three visitors wait in an orderly line behind. The reader is fixed in an accessible position and faces the visitor's phone; turnstile arms and walking direction must be mechanically plausible. Put the nearest reader at x=38%, y=52% and the primary visitor at x=48%, y=40–65%. Leave the upper-right curved-corner area free of faces and devices, and the lower-left edge quiet for an existing status card. A canopy, natural planting, and a subtle yellow panel provide a warm destination context. Shoot with a 35 mm lens at about chest height in soft daylight. Show enough gate structure to explain the operation without making the scene look like a security checkpoint or a futuristic airport.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


#### 17. EVT-D2 — Akses peserta ke venue acara

- **Fungsi:** Menyampaikan kelancaran akses event tanpa mengulang foto close-up QR.
- **Ukuran master:** 1600 × 1600; 1:1.
- **File master:** `event-gate-entry.png`.
- **File website:** `event-gate-entry.webp`.
- **Posisi awal gambar:** `45% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Peserta menunjukkan e-tiket dan masuk melalui jalur pemeriksaan venue yang tertata.

**Prompt siap pakai:**

```text
Target output: 1600 x 1600; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

An environmental documentary photograph of smooth entry into an Indonesian indoor event venue. Show a clear admission lane with simple black stanchions, a crew attendant at a compact QR validation point, and one attendee presenting an upright phone before walking toward the open venue doors. Four other attendees remain naturally spaced in the background, with a small group already inside. Use a wider 35 mm view so the lane arrangement and direction of travel are obvious, unlike a device close-up. Put the primary participant and validation point around x=35–55%, y=40–65%. Keep the top-right corner visually quiet for the website's large curved crop, and avoid critical faces at the lower-left where a status card may overlap. Use warm neutral foyer lighting with a restrained blue accent deeper inside the venue; all foreground skin and device surfaces remain realistic. Blank lanyards and unbranded black crew shirts. The scene should convey clear coordination and welcoming service rather than crowd density, celebrity atmosphere, or theatrical security.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


### H. Untuk siapa — Ticketing


#### 18. TIK-S1 — Theme park dan waterpark

- **Fungsi:** Membuat pengelola wahana rekreasi mengenali kategori bisnisnya.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `ticketing-sector-theme-waterpark.png`.
- **File website:** `ticketing-sector-theme-waterpark.webp`.
- **Posisi awal gambar:** `50% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Keluarga menikmati kawasan waterpark dengan seluncuran dan kolam di latar belakang.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A lively but realistic Indonesian family waterpark on a clear morning. A small family of three walks along a dry pedestrian path toward the pool area, with a distinctive curved yellow-and-blue waterslide and turquoise water clearly visible behind them. Choose one coherent waterpark location, not a montage combining a roller coaster and unrelated pools. Keep the family and the recognizable slide curve within the central 60% of the image; the family occupies the lower-middle and the slide sits in the upper-middle. Use safe poolside behavior, normal modest swim or leisure clothing, a visible lifeguard in the distant background, tropical trees, and clean practical facilities. Photograph at eye level with a 35 mm lens, natural bright light softened by a few clouds, and controlled saturated accents. Compose for both a narrow portrait card and a wider mobile card: no essential subject at the extreme edges. Do not turn this into a luxury resort advertisement or fill the scene with an implausibly large crowd.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


#### 19. TIK-S2 — Museum dan wisata budaya

- **Fungsi:** Menghadirkan konteks kunjungan museum dan budaya yang berbeda dari wisata luar ruang.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `ticketing-sector-museum-culture.png`.
- **File website:** `ticketing-sector-museum-culture.webp`.
- **Posisi awal gambar:** `50% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Pengunjung mengamati koleksi budaya di ruang pamer museum.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A calm Indonesian museum interior with contemporary display cases containing generic textile and ceramic exhibits. Two adult visitors stand naturally near the central display, one looking closely at an object while the other reads a small caption. Keep the main display case and the two visitors clustered near x=40–60%, y=30–70%, so a narrow desktop card still reads as a museum scene. Use warm wood, pale walls, discreet ceiling spotlights, realistic glass reflections, and a restrained indigo textile accent. Photograph at eye level with a 35 mm lens, with enough depth of field to recognize the exhibit environment. Respectful body language, comfortable everyday clothing, no visitor touching protected artifacts. All labels are small and nonessential, with no invented official museum identity. Avoid turning the setting into a European palace, a souvenir shop, or a busy market. Preserve natural color and believable exhibit scale, and leave breathing room for both portrait and landscape crops.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


#### 20. TIK-S3 — Wisata alam

- **Fungsi:** Mengaitkan kebutuhan tiket dan kuota dengan destinasi wisata alam.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `ticketing-sector-nature-tourism.png`.
- **File website:** `ticketing-sector-nature-tourism.webp`.
- **Posisi awal gambar:** `50% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Pengunjung melewati pintu masuk kawasan wisata alam tropis.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A welcoming entry path into a managed Indonesian nature-tourism area, surrounded by lush tropical trees and a gently rising green landscape. Show a small practical timber entrance canopy and a clearly maintained pedestrian trail, with two adult visitors walking through the entry point and a staff member visible near a simple gate. Center the canopy opening and the visitors around x=45–55%, y=35–65%; the path leads into the image along the middle. Use soft morning sunlight, realistic foliage variety, natural earth and green tones, and one restrained yellow wayfinding board without readable text. Photograph with a 35 mm environmental perspective, enough detail to feel like an accessible paid attraction. No dramatic cliffs, dangerous hiking pose, iconic copyrighted destination signage, aerial drone view, or fantasy mountains. Keep the operational entrance visible rather than showing scenery alone. Important people and structures must survive both a narrow vertical card crop and a wider mobile crop.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


#### 21. TIK-S4 — Event dan venue berkursi

- **Fungsi:** Menyampaikan kebutuhan penataan venue dan akses penonton.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `ticketing-sector-event-venue.png`.
- **File website:** `ticketing-sector-event-venue.webp`.
- **Posisi awal gambar:** `50% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Petugas mengarahkan penonton menuju deretan kursi di dalam venue.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A medium-sized Indonesian auditorium or multipurpose performance venue shortly before a show. An usher guides two visitors along a central aisle toward orderly rows of numbered seats. Show the aisle, the usher, and a compact group of seats in the middle of the frame, with warm stage light visible softly at the far end. The people are around x=45–55%, y=40–65%, and the seat rows create clear leading lines toward them. Use ordinary smart-casual clothing, an unbranded usher lanyard, dark blue seats, and subtle amber lighting. A 35 mm eye-level perspective should make the venue feel usable and familiar, with natural human proportions and believable spacing between seat rows. Seat numbers can be tiny and unobtrusive; they must not dominate. Do not show a famous performer or a giant packed stadium. Compose one coherent venue scene that remains recognizable when cropped into a narrow portrait card or a small horizontal thumbnail.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


#### 22. TIK-S5 — Rekreasi dan atraksi

- **Fungsi:** Menambah variasi bisnis rekreasi di luar kolam dan theme park.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `ticketing-sector-recreation-attraction.png`.
- **File website:** `ticketing-sector-recreation-attraction.webp`.
- **Posisi awal gambar:** `50% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Keluarga mengikuti atraksi rekreasi bersama petugas pendamping.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A natural moment at an Indonesian family recreation attraction: two adults and one child are about to board a small, slow sightseeing tram at a landscaped leisure park, assisted by a friendly attendant. Focus on one believable yellow tram carriage with open sides and a clearly visible boarding step. The family and attendant interact in the central area around x=40–60%, y=35–70%, while trimmed planting and a simple station canopy establish the attraction context. Everyone uses the normal boarding entrance safely; no one stands on a moving vehicle. Use soft afternoon daylight, realistic smiles directed at each other, modest casual clothing, and a 35 mm documentary perspective. Make the image feel like a practical family attraction rather than an expensive foreign theme park. Avoid complex machinery, impossible wheels, exaggerated carnival graphics, real operator logos, or a collage of multiple activities. Keep the central boarding action clear under narrow and wide crops.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


### I. Untuk siapa — Event


#### 23. EVT-S1 — Maraton dan lomba lari

- **Fungsi:** Menarik penyelenggara lomba dengan adegan peserta dan venue yang mudah dikenali.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `event-sector-running-race.png`.
- **File website:** `event-sector-running-race.webp`.
- **Posisi awal gambar:** `50% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Peserta lomba lari bersiap melewati garis start pada pagi hari.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A realistic Indonesian road-running event at early morning, with a small leading group of five to seven adult recreational runners beginning to cross a start line. A simple blue-and-yellow inflatable start arch is centered behind them, with no readable sponsor name or event branding. Frame the central three runners from upper legs upward, faces around y=35–45%, and the arch opening behind their heads in the upper-middle. Peripheral runners add depth without overlapping bodies unnaturally. Use ordinary technical running clothing, non-readable bib numbers, natural running posture, safe spacing, and soft golden morning light on a closed urban park road. A 50 mm sports-documentary perspective, crisp foreground runners, slightly softer background. The feeling is organized community participation rather than elite championship or extreme exhaustion. Do not add medals, finish-line confetti, or claims about race timing. Compose the main group centrally so a narrow desktop crop still reads as a running race.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


#### 24. EVT-S2 — Kompetisi olahraga

- **Fungsi:** Menunjukkan konteks tiket penonton dan akses venue olahraga.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `event-sector-sports-competition.png`.
- **File website:** `event-sector-sports-competition.webp`.
- **Posisi awal gambar:** `50% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Penonton menyaksikan pertandingan di tribun gedung olahraga.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A documentary photograph inside a medium-sized Indonesian indoor sports hall during a community basketball competition. Focus on a small group of three adult spectators seated naturally in the middle rows of the stands, looking toward the court with interested expressions. The edge of the basketball court and one hoop remain softly recognizable in the background, without needing detailed players or a famous team. Put the central spectator group at x=40–60%, y=30–65%, with blue bleachers and a small yellow venue accent. Use realistic stadium lighting, natural skin, normal casual clothing, and a 50 mm perspective from a nearby aisle. The hall has moderate attendance, no unsafe crowd density or aggressive rivalry. Avoid branded jerseys, celebrity athletes, giant scoreboards with illegible text, and a packed international arena. Keep the people and recognizable sports context inside the middle of the square so the photo works in a narrow portrait card and a wider mobile crop.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


#### 25. EVT-S3 — Konser dan festival

- **Fungsi:** Menghadirkan energi konser dengan kepadatan dan skala yang tetap masuk akal.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `event-sector-concert-festival.png`.
- **File website:** `event-sector-concert-festival.webp`.
- **Posisi awal gambar:** `50% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Penonton menikmati konser dengan pencahayaan panggung di latar belakang.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A lively evening outdoor music festival in Indonesia, photographed from within a comfortably spaced audience. Focus on two adult friends near the center, seen in three-quarter profile as they enjoy the show; they are looking toward the stage, with natural relaxed smiles rather than posing for the camera. A modest stage with warm amber and cobalt-blue light is recognizable in the upper-middle background. Keep the friends at x=40–60%, y=35–68%, and leave a clear visual connection to the stage above and behind them. Show only a moderate surrounding audience, realistic hand gestures, soft bokeh from practical venue lighting, and no identifiable performer. Use a 50 mm low-light documentary look, balanced skin tones, controlled highlights, and no heavy artificial haze. Avoid lasers, giant spotlights cutting through faces, excessive confetti, alcohol promotion, festival logos, or a dense sea of raised identical hands. Compose for both a narrow vertical card and a wider mobile thumbnail.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


#### 26. EVT-S4 — Pameran dan konferensi

- **Fungsi:** Membuat kategori acara bisnis dan profesional terlihat jelas.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `event-sector-exhibition-conference.png`.
- **File website:** `event-sector-exhibition-conference.webp`.
- **Posisi awal gambar:** `50% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Pengunjung berbincang dengan peserta pameran di area booth konferensi.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A realistic Indonesian business exhibition inside a clean convention hall. Two adult attendees wearing plain blank lanyards speak with a booth representative beside a simple demo counter. Keep the three people clustered naturally in the central 60% of the frame, with the main conversation at x=45–55%, y=35–65%. Background booths, pale structural panels, a blue accent panel, and a distant session entrance establish a combined exhibition-and-conference setting. Use ordinary business-casual attire, genuine attentive body language, neutral overhead venue light, and a 50 mm documentary perspective. Show practical trade-show scale, not an empty luxury lobby or an enormous futuristic technology expo. Any booth names or badges should be absent or non-readable; no company logos, marketing copy, floating digital panels, or fake handshake pose. The image should remain recognizable as an organized professional event after the sides are cropped for a narrow desktop card or the top and bottom are cropped on mobile.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


#### 27. EVT-S5 — Event spesial di destinasi

- **Fungsi:** Menjelaskan bahwa destinasi juga dapat menjual tiket untuk program khusus.
- **Ukuran master:** 1200 × 1200; 1:1.
- **File master:** `event-sector-destination-special-event.png`.
- **File website:** `event-sector-destination-special-event.webp`.
- **Posisi awal gambar:** `50% 50%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Pengunjung mengikuti acara sore khusus di taman destinasi wisata.

**Prompt siap pakai:**

```text
Target output: 1200 x 1200; 1:1. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

An intimate paid special event at an Indonesian botanical leisure destination in the late afternoon: a small outdoor acoustic performance on a low temporary stage under warm festoon lights, with visitors seated or standing comfortably on the garden lawn. Focus on a central pair of adult visitors watching the performance, with a plain event wristband subtly visible and a small staff check-in point softly visible at the edge of the scene. Keep the visitor pair and the small stage aligned through x=40–60%, y=30–70%, so the activity is readable in a narrow card. Use mature tropical planting, a landscaped garden path, natural clothing, warm dusk light mixed with gentle practical lighting, and a 35 mm documentary perspective. The scene is clearly a scheduled special program inside a destination, not a wedding or a generic busy night market. No famous artist, branded banner, fireworks, giant crowd, or fantasy illumination. Preserve realistic scale and a welcoming, manageable event atmosphere.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


### J. CTA penutup bersama


#### 28. CTA-01 — Pengunjung puas dengan e-tiket

- **Fungsi:** Menutup halaman dengan pengalaman pengunjung yang menyenangkan dan konkret.
- **Ukuran master:** 1200 × 1800; 2:3.
- **File master:** `cta-happy-visitor-eticket.png`.
- **File website:** `cta-happy-visitor-eticket.webp`.
- **Posisi awal gambar:** `50% 48%`. Sesuaikan sedikit jika hasil generasi menggeser subjek.
- **Alt text:** Pengunjung tersenyum sambil memegang ponsel dengan e-tiket di dekat pintu venue.

**Prompt siap pakai:**

```text
Target output: 1200 x 1800; 2:3. Generate exactly one image, at this resolution if supported; otherwise use the closest supported aspect ratio and the highest available resolution.

A warm environmental portrait of an Indonesian woman in her late twenties just after entering a leisure or event venue. She wears natural everyday smart-casual clothing with a restrained cobalt-blue accent, and has a relaxed, believable smile while looking slightly toward a companion near the camera. She holds a smartphone upright near her upper chest, with the screen slightly turned toward the camera showing a simple white e-ticket and one decorative QR-like pattern, without readable personal details. Compose a full 2:3 portrait master but keep the face center around x=50%, y=39% and the entire phone around x=50%, y=53–60%. Keep face and phone close together in the middle band so both survive a wide horizontal mobile crop; use extra environmental headroom above and torso space below rather than an oversized face. A softly blurred entrance canopy, tropical plants, and gentle warm yellow details provide context. Use a 50 mm lens and soft daylight with natural skin texture. No pointing gesture, sales-model pose, slogan, fake review, overlay badge, or pre-rotated frame.

Produce exactly one natural-looking commercial documentary photograph, with fictional people and a believable Indonesian setting. Full-bleed rectangular image, opaque background, no baked-in crop shape, rounded corners, decorative border, shadow, or rotation. Preserve realistic skin texture, fabric texture, natural anatomy, plausible object scale, and varied non-repeating background people. Maintain a warm, approachable, professional tone; do not make the scene glossy or artificially perfect. Avoid: collage, illustration, 3D render, plastic skin, exaggerated HDR, oversaturated orange-teal grading, malformed fingers, duplicate limbs, mirrored devices, impossible screen reflections, gibberish headline text, watermarks, recognizable company logos, floating UI, and unsupported product claims.
```


## 6. Urutan pengerjaan yang paling berguna

Untuk pengisian seluruh website, tetap selesaikan 28 ID. Jika dikerjakan bertahap, urutan ini membantu bagian paling penting terisi lebih awal:

1. **Pesan utama:** HERO-01, TIK-F3, EVT-F3, TIK-D1, EVT-D1, TIK-D2, EVT-D2, CTA-01.
2. **Kecocokan bisnis:** TIK-S1–S5 dan EVT-S1–S5.
3. **Detail masalah dan fitur:** TIK-T1–T4, EVT-T1–T4, TIK-F8, EVT-F8.

HERO-01 dan CTA-01 dipakai bersama oleh kedua modul. Gambar lainnya berbeda menurut konteks Ticketing atau Event. Tidak perlu menggandakan file bersama hanya karena dipakai pada dua tampilan.

## 7. Panduan pemasangan untuk developer

### Foto dan bingkai

- Pertahankan ukuran wrapper gambar pada komponen. Ganti placeholder dengan elemen gambar yang benar-benar memenuhi wrapper; jangan mengandalkan ukuran intrinsik file.
- Gunakan `width: 100%; height: 100%; object-fit: cover;` untuk foto. Jika wrapper hanya memiliki `min-height`, pastikan mekanisme pengisian tingginya tetap bekerja; gambar absolut `inset: 0` dapat mengikuti pola placeholder fitur yang sudah dipakai.
- Pertahankan arch hero, lengkungan gerbang, border, shadow, badge, dan rotasi CTA di CSS. File gambar tetap lurus dan berbentuk persegi/persegi panjang penuh.
- Bersihkan label ID, ikon placeholder, garis diagonal placeholder, dan padding khusus placeholder setelah gambar dipasang. Contohnya, padding teks pada placeholder hero bukan jarak yang perlu dipertahankan pada foto.
- Mulai dari `object-position` yang tercantum pada setiap ID. Nilai tersebut adalah usulan untuk komposisi prompt, bukan posisi yang sudah terbukti tepat pada gambar hasil generasi.

### Empat ilustrasi UI

- TIK-D1 dan EVT-D1: pertahankan wrapper `aspect-ratio: 16 / 10`; isi dengan UI penuh, gunakan `contain`.
- TIK-F8 dan EVT-F8: gunakan `contain` pada panel dengan latar putih/lilac; ruang sisa di atas-bawah atau samping lebih baik daripada kehilangan label dan angka. Alternatifnya, tetapkan rasio wrapper 1:1 bila penyesuaian layout diperbolehkan.
- Jangan menambahkan frame browser atau laptop pada empat file tersebut: layout website sudah menjadi wadah presentasi.
- Label “Data contoh” dalam gambar membantu konteks, tetapi keterangan bahwa ini ilustrasi antarmuka sebaiknya tetap dibuat sebagai teks HTML yang terbaca.
- Ketika screenshot asli tersedia, ganti empat file sesuai fungsinya. Jika rasio screenshot asli berbeda, sesuaikan cara menampilkannya agar tidak memotong informasi.

### Format dan resolusi

| Jenis aset | Saran ekspor | Target awal ukuran file, bukan batas mutlak |
| --- | --- | --- |
| Hero dan foto gerbang | WebP; sediakan varian sekitar 800 dan 1600 px | Sekitar 180–350 KB untuk varian besar bila kualitas tetap baik |
| Foto fitur QR | WebP; varian sekitar 800 dan 1600 px | Sekitar 140–280 KB |
| Foto kartu tantangan/segmen | WebP; varian sekitar 480 dan 960 px | Sekitar 50–130 KB per varian yang dipakai |
| CTA potret | WebP; varian lebar sekitar 600 dan 1200 px | Sekitar 120–250 KB untuk varian besar |
| UI kecil dan dasbor | WebP berkualitas tinggi atau PNG jika teks lebih tajam | Utamakan label yang jelas; jangan mengejar ukuran kecil sampai teks rusak |

Angka tersebut merupakan sasaran optimasi awal, bukan hasil kompresi yang sudah diuji. Pertahankan PNG master agar teks/UI dapat diekspor ulang. Gunakan `srcset`/`sizes`, deklarasikan dimensi atau rasio agar layout tidak meloncat, prioritaskan pemuatan hero, dan muat gambar di bawah lipatan secara lazy. Format dan kualitas final ditentukan setelah melihat hasil aktual.

### Pemeriksaan crop

| Kelompok | Yang wajib tetap terlihat |
| --- | --- |
| Hero | Wajah utama, ponsel, dan pemindai; tidak tertutup kartu HTML hero |
| Tantangan | Satu tindakan/objek inti tetap terbaca pada strip selebar sekitar 104 px |
| QR unggulan | Ponsel dan pemindai menghadap satu sama lain; badge tidak menutupi interaksi |
| UI | Seluruh judul, angka utama, dan label grafik tetap utuh |
| Gerbang | Jalur masuk, pembaca tiket, dan orang utama; tidak hilang di lengkungan kanan atas |
| Segmen | Identitas jenis bisnis tetap terbaca di crop vertikal maupun lanskap |
| CTA | Wajah dan seluruh ponsel tetap masuk pada crop desktop dan ponsel |

Jika komposisi AI tidak bisa memenuhi dua crop sekaligus, buat crop kedua dari master yang sama dan gunakan `<picture>`/art direction. Jika master tidak memiliki ruang yang cukup, generate ulang ID yang sama dengan instruksi posisi lebih ketat; jangan memaksakan crop yang menghilangkan inti adegan.

## 8. Checklist hasil generasi

- [ ] Semua 28 ID memiliki file masing-masing; slot Event tidak terlewat.
- [ ] Gambar berupa satu adegan atau satu UI, bukan kolase.
- [ ] Foto terasa seperti aktivitas operasional yang masuk akal di Indonesia.
- [ ] Orang, tangan, layar, pemindai, turnstile, kursi, dan arah berjalan terlihat wajar.
- [ ] Foto tantangan berbeda dari foto solusi: yang pertama menunjukkan proses manual, yang kedua menunjukkan alur masuk yang lebih tertata.
- [ ] Foto kategori memiliki variasi tempat dan aktivitas; tidak semuanya berupa orang menunjukkan ponsel.
- [ ] Warna alami konsisten; aksen selaras dengan website tanpa filter berlebihan.
- [ ] Tidak ada logo pihak lain, watermark, teks acak besar, atau data pribadi.
- [ ] QR ilustrasi tidak digunakan sebagai tiket asli atau dianggap pasti bisa dipindai.
- [ ] Teks dan angka pada UI benar; jika generator salah mengeja, koreksi sebelum publikasi.
- [ ] Ilustrasi UI diberi keterangan yang jelas dan dapat diganti screenshot asli.
- [ ] Hero, kartu, gerbang, dan CTA sudah dicek pada desktop serta ponsel setelah pemasangan.
- [ ] Label dan pola placeholder sudah hilang; border dan elemen dekoratif tetap di CSS.
- [ ] File dikompresi tanpa merusak wajah atau keterbacaan UI.

## 9. Batas pemeriksaan

Analisis ini berdasarkan halaman lokal yang terbuka beserta konten dan ukuran layout yang bisa diperiksa, bukan audit source repository maupun pemeriksaan aplikasi operasional Liburania. Tidak ada perubahan pada website yang dilakukan. Adegan, nama file, resolusi master, warna UI konseptual, dan data dummy dalam prompt merupakan rekomendasi produksi gambar. Jumlah slot, ID placeholder, dua tampilan modul, elemen dekoratif yang sudah ada, serta contoh ukuran tampilan berasal dari halaman yang diperiksa.
