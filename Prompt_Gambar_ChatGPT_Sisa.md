# Prompt Gambar ChatGPT: Slot yang Belum Terisi

Salin **satu blok untuk satu gambar** ke ChatGPT (fitur buat gambar). Setiap blok sudah lengkap, tidak perlu menyalin bagian lain. Prompt ditulis dalam bahasa Inggris karena hasilnya lebih konsisten.

| Kode | Letak di halaman | Ukuran di ChatGPT | Simpan sebagai (di `src/assets/images/`) |
| --- | --- | --- | --- |
| DST-01 | Tab Wisata Alam | Potret 1024 × 1536 | `destination-nature.png` |
| EVT-01 | Tab event skala Kecil | Potret 1024 × 1536 | `event-small.png` |
| EVT-02 | Tab event skala Menengah | Potret 1024 × 1536 | `event-medium.png` |
| EVT-03 | Tab event skala Besar | Potret 1024 × 1536 | `event-large.png` |
| EVT-04 | Tab event Indoor & Outdoor | Potret 1024 × 1536 | `event-indoor-outdoor.png` |
| DSB-01 (ulang) | Panel dasbor section Visitor | Lanskap 1536 × 1024 | `dashboard-visitor-sales.png` |

Setelah gambar disimpan, minta saya memasangnya. Saya akan mengonversinya ke WebP dan mengisi alt text.

**Kenapa ada aturan area aman:** di desktop panel tampil potret. Di ponsel panel menjadi banner pendek yang dipotong dari tengah, jadi subjek utama harus berada di pita tengah. Website juga menaruh ikon bulat di pojok kiri atas, dan untuk event, kartu "Skala x dari 4" di bagian bawah.

---

## DST-01: Wisata alam

```text
Create a photorealistic vertical photo (portrait, 2:3) for a tourism ticketing website.

Scene: the entrance gate of a nature tourism park in the Indonesian highlands in the morning. A simple wooden entrance gate with a sloped roof and warm yellow painted posts. A friendly gate officer in a yellow polo shirt holds a handheld scanner toward the smartphone of a smiling Indonesian family (father, mother in a hijab, and a child) who are showing an e-ticket on the phone screen. Behind the gate: pine trees, lush green hills, and soft mist on distant mountains. A small group of other visitors with backpacks walks along a stone path in the background.

Composition: the scanning moment (officer, phone, family) sits in the middle horizontal band of the frame, between 35% and 65% of the height. Keep the top-left corner calm (sky or foliage) and the bottom quarter simple (path or ground) because website elements will overlay those areas.

Style: natural documentary photography, 35mm lens, soft golden morning light, warm and cheerful mood, realistic skin tones, sharp focus on the scanning moment, light background blur. Color accents of warm yellow and cobalt blue appear naturally (gate posts, a cap, a backpack).

Avoid: any readable text, signs with words, logos, brand names, watermarks, real functioning QR codes (the phone screen shows a simple abstract ticket shape only), distorted hands, extra fingers, overly saturated colors, illustration or 3D render look.
```

**Alt:** Petugas memvalidasi e-tiket pengunjung di gerbang wisata alam berlatar perbukitan.

---

## EVT-01: Event kecil

```text
Create a photorealistic vertical photo (portrait, 2:3) for an event ticketing website.

Scene: the check-in table of a small paid community workshop in a cozy, bright creative studio in Indonesia, about 20 participants. A young Indonesian participant smiles while showing an e-ticket on a smartphone to a friendly staff member at a small wooden check-in table. The staff member holds a tablet or handheld scanner. On the table: a few blank name tags and a small plant. In the background, other participants sit at long tables with laptops and craft materials, chatting casually, warm pendant lights above.

Composition: the check-in moment (phone, staff, participant faces) sits in the middle horizontal band of the frame, between 35% and 65% of the height. Keep the top-left corner calm (wall or soft background) and the bottom quarter simple (table surface or floor) because website elements will overlay those areas.

Style: natural documentary photography, 35mm lens, soft warm indoor daylight from large windows, intimate and friendly mood, realistic skin tones, shallow depth of field. Subtle accents of warm yellow and cobalt blue (a mug, a tote bag, a cushion).

Avoid: any readable text, banners with words, logos, brand names, watermarks, real functioning QR codes (the phone shows a simple abstract ticket shape only), distorted hands, extra fingers, illustration or 3D render look.
```

**Alt:** Peserta workshop menunjukkan e-tiket di ponsel kepada panitia di meja check-in.

---

## EVT-02: Event menengah

```text
Create a photorealistic vertical photo (portrait, 2:3) for an event ticketing website.

Scene: the registration foyer of a medium-sized seminar or conference in a modern Indonesian convention hall, about 150 to 300 attendees. Three or four neat check-in points side by side, each with a staff member scanning e-tickets from attendees' smartphones with handheld scanners. Short, orderly queues of professionally dressed Indonesian attendees (some women in hijab), smiling and relaxed. In the background: open double doors into the seminar room with rows of chairs and a stage with a blank screen.

Composition: one check-in point with a clear scanning moment is the main subject in the middle horizontal band of the frame, between 35% and 65% of the height; the other check-in points continue toward the background to show multiple entry points. Keep the top-left corner calm (ceiling or wall) and the bottom quarter simple (floor) because website elements will overlay those areas.

Style: natural event photography, 35mm lens, bright clean indoor lighting with warm tones, organized and efficient mood, realistic skin tones, light background blur. Accents of warm yellow and cobalt blue in lanyards or table covers.

Avoid: any readable text, banners or backdrops with words, logos, brand names, watermarks, real functioning QR codes (phones show a simple abstract ticket shape only), crowded chaotic queues, distorted hands, extra fingers, illustration or 3D render look.
```

**Alt:** Peserta seminar melakukan check-in tiket di beberapa meja registrasi.

---

## EVT-03: Event besar

```text
Create a photorealistic vertical photo (portrait, 2:3) for an event ticketing website.

Scene: the entrance of a large outdoor music festival in Indonesia at golden hour, just before sunset. Several parallel entry lanes with stainless steel turnstile gates, each with a green arrow light. In the foreground lane, a festival staff member in a yellow vest scans the e-ticket on a smiling young visitor's smartphone with a handheld scanner. Excited Indonesian festival-goers move through the other lanes in an orderly way. In the far background: a big festival stage with lighting rigs and colorful lights starting to glow, crowd silhouettes, and festival flags without any writing.

Composition: the scanning moment at the turnstile is the main subject in the middle horizontal band of the frame, between 35% and 65% of the height; the repeated turnstile lanes lead the eye to the stage. Keep the top-left corner calm (sky) and the bottom quarter simple (ground) because website elements will overlay those areas.

Style: dynamic but realistic event photography, 35mm lens, warm golden-hour light mixed with stage lights, energetic yet orderly mood, realistic skin tones. Accents of warm yellow and cobalt blue in vests, flags, and lights.

Avoid: any readable text, banners or screens with words, logos, brand names, sponsor marks, watermarks, real functioning QR codes (the phone shows a simple abstract ticket shape only), chaotic pushing crowds, distorted hands, extra fingers, illustration or 3D render look.
```

**Alt:** Pengunjung festival musik masuk melalui beberapa jalur turnstile sambil tiketnya dipindai.

---

## EVT-04: Event indoor & outdoor

```text
Create a photorealistic vertical photo (portrait, 2:3) for an event ticketing website.

Scene: a venue inside an Indonesian tourism destination where an event flows from indoors to outdoors. In the foreground: the wide-open glass doors of a modern multipurpose hall with an indoor exhibition area of simple display booths. Through the doors, the event continues onto a green lawn with white tent pavilions, string lights, and a small outdoor stage, with tropical trees and hills behind. At the doorway, a staff member scans the e-ticket on a visitor's smartphone while families and young adults walk between the indoor and outdoor areas.

Composition: the doorway with the scanning moment sits in the middle horizontal band of the frame, between 35% and 65% of the height, so both the indoor and outdoor areas are visible. Keep the top-left corner calm (ceiling or sky) and the bottom quarter simple (floor) because website elements will overlay those areas.

Style: natural documentary photography, 28mm lens, late afternoon warm light, festive and welcoming mood, realistic skin tones. Accents of warm yellow and cobalt blue in tents, lights, or uniforms.

Avoid: any readable text, signs or banners with words, logos, brand names, watermarks, real functioning QR codes (the phone shows a simple abstract ticket shape only), distorted hands, extra fingers, illustration or 3D render look.
```

**Alt:** Event di destinasi wisata yang berlangsung di dalam hall dan berlanjut ke area taman terbuka.

---

## DSB-01 (ulang): Konsep dasbor tanpa merek

Gambar dasbor yang sekarang memuat merek fiktif "WisataTiket" dan tanggal. Prompt ini membuat ulang tanpa merek.

```text
Create a clean, high-resolution landscape UI mockup (3:2) of a web dashboard for a tourism ticketing system. Flat screen design only, no device frame, no browser frame, no people.

Layout:
- Left sidebar in dark navy (#1a1433). At the top, a simple abstract mountain-and-wave logo mark with NO text. Menu items with simple line icons: "Ringkasan" (highlighted in cobalt blue #2d4bff), "Tiket", "Pengunjung", "Gate", "Tenant", "Laporan".
- Top bar: page title "Dasbor Pengunjung" and a small yellow (#ffc530) badge reading "Data Contoh". No dates.
- Row of four stat cards with icons: "Pengunjung Hari Ini", "Tiket Terjual", "Tiket Digunakan", "Kapasitas". Use large round example numbers.
- A wide area line chart titled "Tren Pengunjung Harian" with hours from 08:00 to 17:00 on the x-axis, in cobalt blue with a soft fill.
- Bottom left: a bar chart titled "Penjualan per Kanal" with three bars labeled "Loket", "Online", "Agen" in cobalt blue, yellow, and orange (#ff6a3d).
- Bottom right: a panel titled "Aktivitas Gate" listing "Gate A", "Gate B", "Gate C", each with a green "Aktif" pill and a horizontal progress bar.

Style: modern, minimal, light gray (#f5f5fa) background, white rounded cards with soft shadows, generous spacing, large and legible text (no tiny text), Indonesian labels exactly as written above. Important content stays inside the central area; the top-left corner is the sidebar.

Avoid: any brand name or product name, dates, real people's names, extra menu items, misspelled labels, gibberish text, photographs, 3D perspective, device mockups, watermarks.
```

**Alt:** Ilustrasi konsep dasbor pengunjung, kapasitas, tiket, dan penjualan per kanal dengan data contoh.

---

## Tips

- Kalau ada teks di gambar yang salah eja atau QR terlihat asli, minta ChatGPT: *"Same image, remove all text and make the phone screen show only a simple yellow ticket shape."*
- Jaga gaya yang sama dengan gambar yang sudah terpasang (cahaya hangat, aksen kuning dan biru). Kalau hasil terlalu jenuh, tambahkan: *"more natural, less saturated colors."*
- Untuk DSB-01, periksa ejaan label satu per satu. Kalau masih salah, lebih aman teksnya ditambahkan manual di desain.
