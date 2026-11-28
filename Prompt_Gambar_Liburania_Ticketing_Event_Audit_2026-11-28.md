# Prompt seluruh gambar — Liburania Ticketing System

Audit halaman `http://localhost:4321/` pada 28 November 2026. Dokumen ini menyiapkan semua gambar untuk landing page gabungan ticketing destinasi wisata dan event yang terlihat saat audit. Salin **satu blok prompt untuk satu gambar**. Ukuran piksel adalah target ekspor; jika generator tidak mendukungnya, pilih rasio terdekat pada resolusi tertinggi lalu ekspor sesuai target.

## Inventaris dan prioritas

Ada **8 aset visual konten** dalam desain: 2 foto sudah terpasang dan boleh dipakai kembali atau diregenerasi; 6 slot masih placeholder. Logo header/footer telah tersedia. Diagram ekosistem pada hero dibuat dari HTML/CSS, sehingga tidak membutuhkan gambar AI. Tab delapan fitur dan empat skala event hanya berisi komponen dan teks; desain saat ini tidak menyediakan slot foto khusus bagi tab itu.

| ID | Nama file yang disarankan | Letak | Status | Target hasil | Ukuran tampil teramati |
| --- | --- | --- | --- | --- | --- |
| CH-01 | `ticketing-challenge-sales-channels.webp` | Perbandingan sistem kasir biasa | Sudah terpasang | 1600 × 1600, 1:1 | Desktop ±430 × 198; ponsel ±340 × 178 |
| QR-01 | `hero-qr-entry.webp` | QR validation & gate | Sudah terpasang | 1600 × 1600, 1:1 | Desktop ±447 × 457; ponsel ±320 × 327 |
| DSB-01 | `dashboard-visitor-sales.webp` | Visitor management & dasbor | Placeholder | 1600 × 1000, 16:10 | Desktop ±544 × 340; ponsel ±340 × 213 |
| DST-01 | `destination-nature.webp` | Tab Wisata Alam | Placeholder | 1200 × 1600, 3:4 | Desktop ±445 × 651; ponsel ±382 × 220 |
| DST-02 | `destination-indoor.webp` | Tab Wisata Indoor | Placeholder | 1200 × 1600, 3:4 | Panel serupa; tinggi desktop dapat mengikuti isi tab |
| DST-03 | `destination-waterpark.webp` | Tab Wisata Buatan | Placeholder | 1200 × 1600, 3:4 | Panel serupa; tinggi desktop dapat mengikuti isi tab |
| DST-04 | `destination-integrated.webp` | Tab Destinasi Besar | Placeholder | 1200 × 1600, 3:4 | Panel serupa; tinggi desktop dapat mengikuti isi tab |
| CTA-01 | `cta-destination-ticket.webp` | Ajakan demo/konsultasi paling bawah | Placeholder | 1200 × 1800, 2:3 | Desktop ±367 × 566; ponsel ±300 × 230 |

Ukuran tampil diukur pada viewport sekitar 1150 px dan 390 px, bukan ukuran asli file. Foto CH-01 dipotong sangat lebar. Panel destinasi dan CTA berubah dari portrait ke banner pendek pada ponsel. Jaga subjek utama di area aman yang disebutkan di masing-masing prompt.

### Arahan visual bersama

- Fotografi dokumenter komersial yang alami, latar Indonesia yang masuk akal, ekspresi manusia normal, cahaya alami, perangkat dan anatomi akurat. Selaraskan dengan website bernuansa navy, kuning, oranye dan aksen cobalt.
- Ceritakan pengalaman operasional: loket, pemeriksaan tiket, pengunjung, destinasi yang terkelola. Jangan memperlihatkan data pelanggan nyata, QR yang benar-benar berfungsi, merek pihak lain atau klaim kemampuan yang belum diverifikasi.
- Satu adegan per foto. Hindari kolase, poster bertulisan, watermark, komponen UI melayang, tangan/jari berlebih, kulit plastik dan gedung fantasi.
- Border, bayangan, badge, ikon, teks dan rotasi gambar sudah dibuat oleh website; generator hanya menghasilkan isi foto atau isi layar konsep DSB-01.
- Ekspor hasil akhir ke WebP. Jika hasil AI tidak menjaga teks antarmuka dengan tepat, tambah teks sendiri di desain/kode. Konsep dashboard harus diberi label data contoh, bukan dianggap screenshot aplikasi asli.

## CH-01 — Pencocokan transaksi loket

**Kegunaan:** Membuka masalah ketika data tiket tersebar antara kasir dan pemesanan lain pada bagian “Jangan sampai salah memilih sistem”. Foto ini sudah ada; prompt dipakai jika ingin menggantinya. **Area aman:** tangan, struk, ujung POS dan ponsel pada x 32–68%, y 36–64%. Tepian atas/bawah akan terpotong.

```text
Generate exactly one natural commercial documentary photograph inside an Indonesian attraction ticket office. Target 1600 × 1600 pixels, 1:1 square; otherwise use the nearest square ratio at the highest quality. An Indonesian ticketing employee is reconciling a small stack of thermal receipts against a desktop POS terminal and a separate booking phone on a practical counter. Focus on the employee's two hands sorting a few receipts; show the face only partially toward the upper center. The POS and phone have visibly different, simple layouts with no readable customer information. Put receipt edges, fingertips, phone and edge of POS within x=32–68%, y=36–64%, since the website crops the square to a shallow, wide strip. Medium close-up at desk height, unbranded yellow lanyard, warm neutral counter, one cobalt-blue folder and soft window light. Moderately busy but believable, with a few receipts and two devices. Suggest extra manual work, never financial misconduct or disaster. Real camera texture, natural skin, accurate fingers, subtle depth of field. No readable personal data, logos, marketing copy, watermark, extra limbs, floating screens or collage.
```

**Alt:** Petugas loket mencocokkan struk tiket dari mesin kasir dan pemesanan melalui ponsel.

## QR-01 — E-tiket dipindai di gerbang

**Kegunaan:** Memperlihatkan pembelian tiket digital sampai validasi masuk. Foto ini sudah ada. **Area aman:** ponsel, pemindai, tangan dan wajah dua orang pada x 20–80%, y 24–78%. QR harus generik dan tidak dapat digunakan.

```text
Create one believable commercial documentary photograph at the entrance to an Indonesian family attraction or nature park. Target 1600 × 1600 pixels, square 1:1. One adult visitor holds a smartphone with a simple generic e-ticket QR pattern while an unbranded gate employee checks it using a handheld scanner. Both are Indonesian, naturally dressed, friendly and focused on check-in. The phone and scanner meet near the middle; keep hands, devices and faces within x=20–80%, y=24–78%. Include one realistic entry lane and a modest turnstile or access barrier behind them, with soft tropical foliage beyond. A tiny green confirmation light on the scanner is acceptable, but no overlaid success message or invented branded hardware. Natural daylight, candid eye-level medium shot, accurate device grip, human expressions and realistic skin. Warm neutrals and a restrained cobalt detail fit the navy-and-yellow landing page. No scannable QR, readable personal details, promotional text, watermark, artificial scan beam, distorted anatomy or collage.
```

**Alt:** Pengunjung menunjukkan e-tiket di ponsel untuk dipindai petugas pintu masuk.

## DSB-01 — Ilustrasi konsep dasbor

**Kegunaan:** Mengisi panel 16:10 pada bagian visitor management. **Ini konsep sementara, bukan screenshot terverifikasi.** Frame putih dengan tiga titik warna dan badge “Data diperbarui langsung” sudah dibuat oleh website; gambar hanya perlu isi layar. **Area aman:** bagian penting pada x 8–92%, y 10–82%. Hindari tulisan kecil karena panel mengecil pada ponsel.

```text
Produce exactly one flat, front-facing 16:10 desktop web application UI concept for a fictional demo Indonesian tourism ticketing dashboard. Target 1600 × 1000 pixels. Output only application content: no browser chrome, no outer window frame, no decorative window dots, no laptop, no desk, no perspective and no marketing headline. Use a restrained dark navy sidebar, light-gray workspace, white cards, cobalt and warm yellow accents, small orange details, precise alignment, practical typography and thin dividers. Show the page title “Dasbor Pengunjung” and a visible “Data Demo” label. Sidebar items may read “Ringkasan”, “Tiket”, “Pengunjung”, “Gate”, “Tenant”, “Laporan”. Four simple metric cards summarize today's visitors, tickets sold, tickets used and venue occupancy, using plausible SAMPLE numbers only. Below them, a clear daily visitor trend chart, a sales-by-channel chart for Loket, Online and Agen, and a small gate activity summary. Prioritize metrics and charts within x=8–92%, y=10–82%; avoid tiny dense tables. Indonesian words must be correctly rendered if possible; if not, use clean nonverbal placeholders and add labels manually later. No real customer names or financial data, copied product logos, unverifiable performance claims, 3D floating widgets or watermark.
```

**Alt:** Ilustrasi konsep dasbor pengunjung, kapasitas, tiket dan penjualan per kanal dengan data contoh.

## DST-01 — Wisata alam

**Kegunaan:** Tab Wisata Alam: tiket masuk, QR dan pengalaman alam. **Area aman:** gerbang, petugas, pengunjung dan pemindaian pada x 12–88%, y 35–65%; pada ponsel hanya pita tengah portrait yang terlihat.

```text
Generate exactly one realistic editorial commercial photograph of the entrance to a well-managed Indonesian nature attraction in a lush volcanic highland setting. Target 1200 × 1600 pixels, portrait 3:4. A modest wooden-and-metal entrance gate leads into a forest trail; one attendant checks a visitor's phone e-ticket at a compact scanner while a few visitors walk toward the trail. Make the gate, visitor, attendant and phone-scanning gesture readable together in the horizontal center band y=35–65%, x=12–88%, because the portrait is cropped into a wide, shallow mobile banner. Green hills, tropical foliage and soft morning light fill the peripheral areas that may crop away. Honest eye-level documentary realism, Indonesian faces, natural outdoor clothing, believable operational details and modest visitor density. Clean but not sterile; subtle yellow and cobalt accents. No invented venue brand, unreadable giant signs, overlaid text, watermark, fake scan beam, repeated people, distorted hands or collage.
```

**Alt:** Petugas memvalidasi e-tiket pengunjung di gerbang wisata alam berlatar perbukitan.

## DST-02 — Wisata indoor

**Kegunaan:** Tab Wisata Indoor. Pilih satu tempat konsisten; prompt ini memilih museum sains interaktif, bukan mencampur playground dan museum. **Area aman:** interaksi keluarga dan pameran pada x 12–88%, y 35–65%.

```text
Create exactly one natural commercial documentary photograph inside a modest, modern interactive science museum in Indonesia. Target 1200 × 1600 pixels, portrait 3:4. One child with a parent and another adult visitor interact with a hands-on light-and-motion exhibit. A small, believable admission area is visible in the background without dominating the image. The emotional focus is the family's curiosity and a professionally run indoor attraction. Position the family interaction and distinctive exhibit inside x=12–88%, y=35–65% so they remain visible when the tall image becomes a 382:220 mobile banner. Bright diffused indoor light, realistic materials, moderate visitor density, Indonesian visitors with authentic expressions and casual clothing, warm neutral colors with subtle cobalt and yellow. Eye-level medium-wide camera framing, plausible room layout. No invented readable placards, logos, huge screens with broken text, neon fantasy, plastic skin, distorted hands, watermark or collage.
```

**Alt:** Keluarga menikmati instalasi interaktif di museum dalam ruangan.

## DST-03 — Wisata buatan

**Kegunaan:** Tab Wisata Buatan. Prompt memilih waterpark supaya jenis destinasinya langsung terbaca. **Area aman:** keluarga, akses masuk, tepi kolam dan bagian bawah seluncuran pada x 12–88%, y 35–65%.

```text
Make exactly one believable high-quality documentary travel photograph of a family-friendly Indonesian waterpark on a clear day. Target 1200 × 1600 pixels, portrait 3:4. A few families walk from a controlled entry path toward a clean wave pool; colorful but realistic water slides and shaded seating establish the location. One unobtrusive staff member and a modest access gate can appear, while the main story remains the visitor experience. Place the families, path, pool edge and lower parts of the slides within x=12–88%, y=35–65% so the image still reads when cropped to a shallow mobile banner. Leave sky and higher slide sections toward the top and reflections toward the bottom. Tropical daylight, natural skin tones, physically correct water and architecture, safe ordinary behavior, cobalt-blue water with warm yellow accents and restrained orange. No unrealistically crowded park, imaginary brand, floating UI, text, watermark, 3D render appearance or collage.
```

**Alt:** Keluarga memasuki area waterpark dengan kolam dan seluncuran di belakangnya.

## DST-04 — Kawasan wisata terpadu

**Kegunaan:** Tab Destinasi Besar. Pemandangan udara harus menunjukkan **satu kawasan yang koheren**, dengan beberapa area dan jalur penghubung. **Area aman:** plaza masuk, jaringan jalur dan dua atau tiga zona utama pada x 12–88%, y 35–65%.

```text
Generate exactly one photorealistic oblique aerial photograph of a fictional integrated tourism destination in Indonesia. Target 1200 × 1600 pixels, portrait 3:4. From a plausible low drone angle, show one coherent landscaped attraction complex: a clear main entry plaza, connected pedestrian paths, a family recreation zone, a small water feature or garden, a food-court pavilion and a separate event lawn. The zones must belong to one realistic destination rather than a collage of different places. Position the entry plaza, path network and at least two main zones within x=12–88%, y=35–65%, because mobile reveals only a middle horizontal strip. Hills and tropical trees frame the upper area; vegetation can fill the lower edge. Soft clear morning light, believable architecture and scale, a few small visitors for context, natural colors with restrained yellow and cobalt accents. No text overlays, legible real-place labels, duplicated buildings, impossible megastructures, product branding or watermark.
```

**Alt:** Pemandangan udara kawasan wisata terpadu dengan gerbang, jalur pengunjung dan beberapa area kegiatan.

## CTA-01 — Pengunjung senang membawa e-tiket

**Kegunaan:** Panel oranye “Konsultasi gratis, tanpa komitmen”. **Area aman:** wajah, tangan dan ponsel berdekatan dalam x 30–70%, y 34–66%. Desktop menampilkan portrait; ponsel memangkasnya menjadi hampir horizontal. Sudut bundar dan sedikit rotasi sudah diterapkan CSS.

```text
Create exactly one warm, candid commercial documentary portrait in an Indonesian family attraction or small cultural event. Target 1200 × 1800 pixels, portrait 2:3. A cheerful adult Indonesian visitor has just arrived and gently shows a smartphone with a simple generic e-ticket graphic toward the camera, smiling naturally. The phone is held around chest height and the visitor's whole face remains visible. A believable venue entrance and a few friends or family members appear softly blurred behind, giving a positive but honest sense of arrival. Keep the face, phone, hand and entrance together within x=30–70%, y=34–66%, as the portrait is strongly cropped into a shallow, wide mobile panel. Eye-level medium close-up, natural afternoon light, authentic clothing and expression, accurate fingers and plausible phone grip. Complement the surrounding bright orange website panel with warm neutral, subdued yellow and cobalt, avoiding an all-orange photo background. No scannable QR, readable personal information, text overlay, logo, watermark, exaggerated influencer pose, distorted hands or collage.
```

**Alt:** Pengunjung tersenyum sambil menunjukkan e-tiket di ponsel dekat pintu masuk.

## Panduan pemasangan singkat

1. Dua foto yang sudah terpasang (CH-01 dan QR-01) boleh dipertahankan; enam ID lainnya perlu dibuat untuk mengisi placeholder. Nama file enam placeholder adalah usulan dan dapat disesuaikan dengan struktur proyek.
2. Saat DSB-01 memakai hasil AI, ganti keterangan placeholder “Tangkapan layar ... dari aplikasi asli” menjadi **“Ilustrasi tampilan dasbor — data contoh”**. Setelah ada screenshot asli, gantikan konsep tersebut.
3. Pada lebar desktop dan ponsel sekitar 390 px, cek crop setelah `object-fit: cover` diterapkan: CH-01 tetap menampilkan tangan/perangkat; tiap DST tetap memperlihatkan cerita pada pita tengah; CTA masih menunjukkan wajah dan ponsel. DSB-01 harus tetap 16:10 dan terbaca sebagai dashboard.
4. Teks harga, fitur, diagram hero, logo, ikon, badge, bingkai dan CTA tetap dibuat di website. Hindari menanamnya ke dalam gambar AI.

