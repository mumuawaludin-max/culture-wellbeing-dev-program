# Peta Gambar

Setiap slot gambar di halaman saat ini menampilkan blok placeholder berlabel.
Placeholder hilang otomatis begitu file gambarnya ada. Tidak ada kode yang perlu diubah.

## Cara memasang gambar

1. Generate gambar di ChatGPT memakai prompt di bawah.
2. Simpan sebagai **PNG**.
3. Taruh di `public/images/` dengan **nama file persis** seperti kolom "File" di bawah (huruf kecil semua).
4. Refresh halaman.

Contoh: slot `IMG-HERO` membaca file `public/images/img-hero.png`.

Logo (header, kredit "Prepared for", kartu kolaborasi) memakai folder terpisah:
`public/images/logos/` — lihat tabel lengkap di bagian **Logo chrome** di bawah.

## Aturan umum untuk semua gambar

Awali setiap prompt dengan blok gaya ini:

> Photorealistic corporate editorial photograph, Indonesian professionals, warm natural lighting, clean modern composition, subtle purple accent tones in clothing or environment, no text, no logos, no watermarks.

Ketentuan: fotorealistik, orang Indonesia, tanpa teks atau logo apa pun di dalam gambar,
tanpa atribut perusahaan nyata (tidak ada logo Pertamina), pencahayaan hangat natural,
nuansa warna netral dengan sentuhan ungu lembut, gaya foto editorial korporat kelas premium.

## Daftar slot

| Slot | File | Rasio | Dipakai di |
| --- | --- | --- | --- |
| IMG-HERO | `public/images/img-hero.png` | **5:3 landscape** | Hero, full-bleed |
| IMG-PILAR-1 | `public/images/img-pilar-1.png` | 3:2 | Pilar 1, Asesmen terukur |
| IMG-PILAR-2 | `public/images/img-pilar-2.png` | 3:2 | Pilar 2, Dua laporan |
| IMG-PILAR-3 | `public/images/img-pilar-3.png` | 3:2 | Pilar 3, Workshop aplikatif |
| IMG-PILAR-5 | `public/images/img-pilar-5.png` | 3:2 | Pilar Monitoring dan evaluasi (nomor slot tidak diubah meski pilar Bonding sudah dihapus, lihat catatan di bawah) |
| IMG-KARTU-PESERTA | `public/images/img-kartu-peserta.png` | **1156:900** | Manfaat, Peserta |
| IMG-KARTU-LEADER | `public/images/img-kartu-leader.png` | **1156:900** | Manfaat, Team Leader |
| IMG-KARTU-PIMPINAN | `public/images/img-kartu-pimpinan.png` | **1156:900** | Manfaat, Pimpinan Fungsi |
| IMG-KARTU-HR | `public/images/img-kartu-hr.png` | **1156:900** | Manfaat, HR dan Human Capital |
| IMG-THINK-1 | `public/images/img-think-1.png` | 1:1 | Cara kami berpikir, kartu 1 |
| IMG-THINK-2 | `public/images/img-think-2.png` | 1:1 | Cara kami berpikir, kartu 2 |
| IMG-THINK-3 | `public/images/img-think-3.png` | 1:1 | Cara kami berpikir, kartu 3 |
| IMG-TESTI-UTAMA | `public/images/img-testi-utama.png` | 4:5 | Cerita pengguna, kartu utama |
| IMG-OG | `public/images/img-og.png` | 512x512 (square) | Open Graph / Twitter share preview |

> **IMG-TESTI-UTAMA jangan digenerate AI.** Kartu utama sekarang mengutip Meyda Sefira
> (Actress & Influencer) sebagai narasumber, jadi pakai foto asli beliau, bukan hasil AI.
> Menampilkan wajah hasil generate AI sebagai orang sungguhan yang dikutip namanya adalah
> misrepresentasi terhadap orang nyata.
>
> Catatan: slot ini sebelumnya bernama IMG-TESTI-YENI dan filenya
> `public/images/img-testi-yeni.png` sudah berisi foto asli (bukan dummy) —
> kemungkinan foto narasumber lama. Foto itu **tidak lagi terpakai** karena nama
> slot berubah. Simpan foto asli Meyda Sefira di `public/images/img-testi-utama.png`.

## Prompt per slot

### IMG-HERO (5:3 landscape, minimal 2800x1680)

> **Penting.** Gambar ini menjadi latar penuh hero, dan headline plus tombol CTA
> berada **di atasnya**, rata kiri. Karena itu sepertiga kiri frame wajib lapang
> dan terang. Subjek digeser ke kanan. Brief awal menulis rasio 4:5, itu keliru:
> hero pada situs acuan memakai gambar landscape 2800x1680.

Wide landscape scene. A confident Indonesian female engineer in her 30s wearing a hijab and smart casual office attire, standing in a modern energy company office, **positioned on the right third of the frame**, holding a smartphone showing a soft-purple wellbeing app screen (abstract UI, no readable text), large window with a distant industrial coastline view behind her, calm and optimistic expression. **The left third of the frame is bright, airy, uncluttered negative space** for a headline overlay: soft daylight, pale wall or out-of-focus window light, no busy detail and no dark areas on the left.

### IMG-PILAR-1 (3:2)
Close-up over-the-shoulder shot of an Indonesian professional filling a brief questionnaire on a smartphone at a tidy desk, laptop with abstract charts blurred in background, focused but relaxed mood.

### IMG-PILAR-2 (3:2)
Split scene concept: on the left an individual quietly reading a personal report on a phone in a private corner, on the right a leader viewing an aggregate dashboard with abstract radar and bar charts on a laptop in a meeting room, both UI screens abstract with no readable text.

### IMG-PILAR-3 (3:2)
A lively but professional indoor workshop of about 20 Indonesian office and technical employees, mixed men and women, some in hijab, sticky notes and flipcharts, a facilitator gesturing warmly, bright modern training room.

> **IMG-PILAR-4 sudah tidak dipakai.** Pilar "Data-Based Bonding" dihapus dari
> halaman. File `img-pilar-4.png` (kalau masih ada) tidak perlu diisi ulang;
> slot lain tidak dinomori ulang supaya foto asli yang sudah Anda pasang
> (IMG-PILAR-1, 2, 3, 5) tidak perlu dipindah namanya.

### IMG-PILAR-5 (3:2)
A small follow-up meeting where an Indonesian team reviews a progress board with simple kanban cards and an upward trend chart printed on paper, calm accountable atmosphere, modern office.

> **Keempat gambar kartu berikut rasionya 1156:900 (landscape), bukan potret 4:5.**
> Brief awal menulis 4:5. Setelah section acuan diukur, gambarnya 1156x900 yang
> ditampilkan pada 578x450. Generate di 1156x900 atau kelipatannya (2312x1800).
> Komposisi mendatar, beri ruang di sekeliling subjek.

### IMG-KARTU-PESERTA (1156x900 landscape)
Wide medium shot of a young Indonesian male geoscientist at a workstation with dual monitors showing abstract seismic-like wave visuals (no readable text), slight relieved smile, headphones around neck, tidy modern office around him.

### IMG-KARTU-LEADER (1156x900 landscape)
Wide medium shot of an Indonesian female team leader in her 40s leading a small standup discussion in front of a glass wall with abstract diagrams, approachable authority, two or three colleagues partly in frame.

### IMG-KARTU-PIMPINAN (1156x900 landscape)
Wide medium shot of a senior Indonesian male executive in a crisp shirt reviewing a printed one-page report beside a large office window overlooking an industrial port at dusk, thoughtful expression, generous room around the subject.

### IMG-KARTU-HR (1156x900 landscape)
Wide medium shot of an Indonesian HR professional woman presenting a simple progress chart on a TV screen (abstract visuals, no readable text) to two colleagues in a bright meeting room, full table in frame.

### IMG-THINK-1 (1:1)
Minimalist conceptual still-life on warm cream background: a balance scale holding smooth stones, soft studio light, single subtle purple accent.

### IMG-THINK-2 (1:1)
Minimalist conceptual still-life on warm cream background: a compass on a clean desk, soft studio light, single subtle purple accent.

### IMG-THINK-3 (1:1)
Minimalist conceptual still-life on warm cream background: two paper cups connected by string, soft studio light, single subtle purple accent.

### IMG-OG (512x512, square) — bukan foto, pakai logo Fammi

> **Superseded.** Slot ini semula direncanakan sebagai foto banner (lihat riwayat
> git untuk prompt lama). Diganti jadi logo Fammi (mark ungu bulat dengan ikon
> putih "fo"), bukan hasil generate AI, karena itu identitas visual resmi Fammi.
> Simpan logo di `public/images/img-og.png` (512x512 atau kelipatannya persegi).
> Ini juga dipakai sebagai dasar favicon, lihat bagian **Favicon** di bawah.

## Favicon (tab browser, ikon iOS)

Next.js mendeteksi otomatis dua nama file khusus ini di `src/app/`, tanpa perlu
ubah kode apa pun begitu filenya ada:

| File | Ukuran disarankan | Dipakai untuk |
| --- | --- | --- |
| `src/app/icon.png` | persegi, minimal 512x512 | Ikon tab browser (favicon modern) |
| `src/app/apple-icon.png` | persegi, 180x180 | Ikon saat halaman disimpan ke home screen iOS |

`src/app/favicon.ico` (bawaan scaffold lama) tetap dibiarkan sebagai fallback,
tidak perlu dihapus. Browser modern akan memprioritaskan `icon.png` begitu ada.

## Logo mitra (LOGO-01 sampai LOGO-08) — sudah tidak dipakai di halaman

`LOGO-01` sampai `LOGO-08` (`public/images/logos/logo-01.png` dan seterusnya)
sebelumnya tampil sebagai grid logo di Section 2. Sejak Section 2 diperkaya
jadi slider "Penghargaan dan kolaborasi", grid ini **tidak lagi dirender di
mana pun**. Filenya boleh dibiarkan atau dihapus, tidak berpengaruh ke halaman.

## Logo chrome (header, kredit "Prepared for", kartu kolaborasi)

Ini logo yang benar-benar tampil di halaman. Semua lewat `BrandLogo`
(height-locked, `object-contain`, tidak pernah ter-crop atau distorsi).

| Slot | File | Dipakai di | Sumber |
| --- | --- | --- | --- |
| LOGO-FAMMI | `logos/logo-fammi.png` | Header (kiri) | Aset brand Fammi |
| LOGO-SWL | `logos/logo-swl.png` | Header (kiri) | Aset brand SWL.org |
| LOGO-PERTAMINA | `logos/logo-pertamina.png` | Hero, baris "Exclusive Prepared for" | Brand kit resmi PHE/Pertamina |
| LOGO-TELKOMSEL | `logos/logo-telkomsel.png` | Section 2, kartu "Internet BAIK" | Brand kit resmi Telkomsel |
| LOGO-KEMENDIKBUD | `logos/logo-kemendikbud.png` | Section 2, kartu "Guru TERAMPIL" | Brand kit resmi Kemendikbudristek |

> **Kelima logo di atas adalah logo resmi milik pihak lain (Pertamina, Telkomsel,
> Kemendikbudristek) atau brand Fammi/SWL sendiri.** Semuanya harus file asli
> dari sumber resmi masing-masing, bukan hasil generate AI atau gambar hasil
> pencarian sembarangan — logo instansi/korporasi punya panduan merek sendiri
> dan versi yang salah bisa keliru secara hukum maupun citra.

## Logo marquee (strip logo berjalan di atas Awards and collaborations)

15 slot, `public/images/logos/marquee-01.png` sampai `marquee-15.png`. Dummy
warna solid untuk sekarang. Ganti satu per satu dengan logo mitra asli begitu
tersedia, tidak perlu ganti semua sekaligus.

| Slot | File |
| --- | --- |
| MARQUEE-01 sampai MARQUEE-15 | `logos/marquee-01.png` ... `logos/marquee-15.png` |

Sama seperti logo chrome: kalau isinya logo mitra sungguhan, harus file resmi,
bukan AI atau hasil unduhan sembarangan.
