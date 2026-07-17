# Audit Konten dan Rencana Pengembangan

Perbandingan antara **landing page saat ini** (`src/content/landing.ts`) dan **proposal HTML**
(`fammi_phe_proposal-proposal.html`). Fokus copywriting saja. Desain tetap mengikuti sistem
desain landing page yang sudah ada (token Fammi, komponen yang sudah dibangun).

Aturan yang berlaku untuk SEMUA copy hasil rencana ini:

1. Seluruh halaman berbahasa **Inggris**, termasuk alt text, aria-label, meta description,
   pesan prefill WhatsApp, dan `lang="en"` di html.
2. **Tanpa em-dash** sama sekali. Kalimat proposal yang memakai em-dash ditulis ulang dengan
   koma, titik, atau titik dua. Rentang angka memakai tanda hubung biasa (2-12 weeks) atau kata "to".
3. Format angka Inggris: `1,000+` bukan `1.000+`.
4. Tidak menambah klaim atau angka baru di luar yang sudah disepakati (lihat Bagian F).

---

## 1. Temuan kritis (bug aktif, perbaiki duluan)

| # | Temuan | Lokasi | Perbaikan |
|---|---|---|---|
| 1 | **Baris kedua headline hero tidak pernah tampil.** `phrase: "But at what cost?"` bukan substring dari `headline: "Your team is performing."`, jadi komponen Highlight membuangnya. Halaman sekarang cuma menampilkan kalimat pertama tanpa punch line. | `landing.ts` hero | Gabungkan: `headline: "Your team is performing. But at what cost?"`, `phrase: "But at what cost?"`. Highlight otomatis bekerja lagi. |
| 2 | Subheadline hero: typo titik ganda di akhir (`performance..`) dan kalimat rusak setelah em-dash dihapus manual (`infrastructure stress is not the exception` terbaca sebagai "infrastructure stress"). | `landing.ts` hero | Copy final ada di Bagian B. |
| 3 | CTA `"Schedule A Discussion"` salah kapitalisasi. | `landing.ts` hero | `"Schedule a Discussion"`. |
| 4 | Halaman campur dua bahasa: hero Inggris, sisanya Indonesia. | seluruh `landing.ts` | Konversi penuh, Bagian B. |

---

## 2. Peta section: proposal vs landing saat ini

| Section proposal | Section landing saat ini | Status |
|---|---|---|
| Navbar (Program, Assessment, Workshop, Monitoring, Packages) | Header (4 link Indonesia) | Ada, perlu English + tambah link Packages |
| Hero (Exclusively Prepared For, headline 2 baris, chart "Team Resilience Index" 90%) | Hero | Ada, copy sudah setengah dipindah, ada bug #1; chart = elemen desain, klaim 90% lihat Bagian F |
| **The Problem** (4 kartu: Performance Degradation, Talent Attrition, Cultural Erosion, Invisible Until Critical + catatan baseline) | tidak ada | **BELUM ADA, section baru** |
| Program Overview (judul program, 3 fase, chips Data-Driven dst) | pillarsIntro + 5 tab pilar | Ada tapi kurang: judul program formal, chips, dan detail per fase belum ada |
| Phase 1 Assessment (10 poin pre-survey, 2 instrumen: Ryff PWB 6 dimensi, Work Culture 12 indikator, catatan non-diagnostik) | Tab "Asesmen terukur", 1 paragraf | **Ada tapi jauh lebih tipis** |
| Dual Report System (bullet detail per laporan, Fully Private / Anonymized) | Tab "Dua laporan", 1 paragraf | **Ada tapi jauh lebih tipis** |
| Phase 2 Workshop (5 modul + 6 metode + format delivery) | Tab "Workshop aplikatif", 1 paragraf | **Ada tapi jauh lebih tipis** |
| Phase 3 Monitoring (timeline Week 0 / 2-4 / 8-12 / After + 6 indikator evaluasi + disclaimer baseline) | Tab "Monitoring dan evaluasi", 1 paragraf | **Ada tapi jauh lebih tipis** |
| Value Proposition (Data-Driven, Practical, Measurable) | Section "Cara kami berpikir" (3 kartu filosofi) | Tumpang tindih niat, copy beda; lihat Bagian C.6 |
| **Packages** (3 paket tanpa harga + catatan investasi + CTA) | tidak ada | **BELUM ADA, section baru** |
| **Why Fammi x SWL** (profil dua organisasi + kalimat sinergi) | tidak ada (SWL cuma logo di header) | **BELUM ADA, section baru** |
| Testimonials (1 utama + 3 kartu, atribusi anonim, disclaimer sektor) | Section cerita pengguna (Meyda, Syamril, Shopia, Yeni) | Ada, lebih kuat dari proposal (bernama); butuh keputusan bahasa, Bagian F |
| FAQ (5 pertanyaan, 3 tanpa jawaban, plus poin UU PDP dan struktur investasi) | FAQ 6 pertanyaan lengkap | Landing lebih lengkap; translate + serap 2 poin proposal |
| Closing CTA ("Work pressure cannot always be eliminated...") | Closing ("Budaya yang sehat...") | Copy beda, butuh keputusan, Bagian F |
| Footer (2 brand, telepon, 2 website, UU PDP compliant) | Footer (email saja) | Ada tapi kurang: telepon, website, baris UU PDP, sebutan SWL |
| tidak ada | Trust strip + slider kolaborasi (awards, Telkomsel, Kemendikbud, PROTEKSI) | **Landing-only, pertahankan**, translate |
| tidak ada | Stats count-up (95+, 21+, 2) | Landing-only, pertahankan, translate |
| tidak ada | Benefits per peran (4 kartu scroll) | Landing-only, pertahankan, translate |
| tidak ada | Tab pilar "Bonding berbasis data" | Landing-only; proposal tidak punya fase bonding; keputusan di Bagian F |

---

## 3. Bagian A: Perbaikan cepat (Fase 0)

```ts
export const hero = {
  eyebrow: "Fammi x The SWL | Culture and Wellbeing Development Program",
  headline: "Your team is performing. But at what cost?",
  phrase: "But at what cost?",
  subheadline:
    "In high-pressure environments like energy, operations, and infrastructure, stress is not the exception. It is the norm. The question is whether it is being managed, or slowly eroding your team's resilience, communication, and performance.",
  primaryCta: "Schedule a Discussion",
  secondaryCta: "See Program Flow",
  alt: "A confident Indonesian female engineer standing in a modern energy company office, holding a smartphone.",
};
```

Plus: `lang="en"` di layout, meta description English, pesan WhatsApp English:
`"Hello Fammi, I would like to schedule a 30-minute discussion about the Culture and Wellbeing Development Program."`

Nav header: `Program`, `Benefits`, `Stories`, `Packages`, `FAQ`. CTA header: `Schedule a Discussion`.
Kredit hero: `"Exclusively Prepared for"` (perbaiki dari "Exclusive Prepared for").

---

## 4. Bagian B: Konversi English section yang sudah ada (Fase 1)

### B.1 Trust strip
- Headline: `Trusted by 95+ institutions and organizations across 21+ cities in Indonesia.`
  (phrase ungu: `95+ institutions and organizations`)
- Subcopy: `Fammi supports schools, companies, daycare centers, and NGOs, from Bandung, Jakarta, Surabaya, and Makassar to Jayapura, helping their people care for their mental health.`
- Link: `Read participant stories` · Judul slider: `Awards and collaborations`

### B.2 Slider kolaborasi (4 kartu)
1. Tag `2020 - 2024` · Title `National awards and recognition` · daftar penghargaan tetap (nama diri).
2. Tag `Since 2021 · 4 years of collaboration` · Title `Internet BAIK: Telkomsel's flagship CSR program` · Body: `Designing the curriculum, modules, and technology behind a national digital literacy campaign for children, parents, and teachers across Indonesia.` · Stats: `290+ cities and regencies`, `1,000+ schools`.
3. Tag `Ministry of Education and Culture · Since 2023` · Title `Guru TERAMPIL Program` · Body (per keputusan F.2, bukan kutipan): `Launched in 2023 with the Ministry of Education's Early Childhood Directorate, creating measurable impact for 2,000+ preschool units across 200+ cities in Indonesia.` Stats: `2,000+ preschool units`, `200+ cities`.
4. Tag `With the Bandung City Education Office` · Title `Sekolah PROTEKSI: proven assessment and intervention` · Body: `A psychological assessment and intervention system for detecting behavioral and mental health issues, recognized by the Ministry of Education and the private sector at the national level.` · Stats: `85%` `of teachers better able to support students in managing emotions`, `90%` `of parents with a clearer picture of their child's mental health`.

### B.3 Intro pilar
- Headline: `Every technical decision you make runs on data. Your team's wellbeing deserves the same.`
  (phrase ungu: `Your team's wellbeing`)
- Intro: `One integrated program, not a one-off training.`

### B.4 Lima tab pilar (versi translate; pengayaan di Bagian C)
1. `Measured Assessment` : `Before the event, every participant completes a 15 to 25 minute work culture and wellbeing screening. The result is a 0-100 score comparable over time, built on the Psychological Wellbeing Scale, the Competing Values Framework, and the Job Demands-Resources model.`
2. `Two Reports, One Privacy Principle` : `Every participant receives a private personal report that is never forwarded to leadership. Leadership receives the Fammi Intelligence Report: aggregate patterns without a single individual name, unless consent is given.`
3. `Applied Workshop` : `Assessment results do not stop at a slide deck. Two workshop sessions turn them into pressure management practice and follow-up commitments for every team.`
4. `Data-Based Bonding` : `Engagement activities designed from your team's actual profile, not generic games reused for every company.`
5. `Monitoring and Evaluation` : `Four to twelve weeks after the event, team commitments are rechecked and scores are measured again. Success is judged by what actually happened.`

### B.5 Benefits per peran
- Headline: `One program, benefits for every team.` (phrase: `every team`)
- `Participants` : `Understand your own sources of energy and pressure through a personal report that no one reads but you.`
- `Team Leaders` : `See your team's load patterns without guessing, and leave with follow-up commitments that have clear owners.`
- `Function Leadership` : `Get a culture and wellbeing map of your unit in one aggregate report: detailed enough for decisions, safe enough for the team to trust.`
- `HR and Human Capital` : `Get a program with reportable monitoring indicators: participation, score comparisons, and completed follow-ups.`

### B.6 Stats
- Headline: `A track record you can verify.` (phrase: `you can verify`)
- `95+` `institutions and organizations supported: education, corporate, daycare, and NGO`
- `21+` `cities across Indonesia, from Bandung to Jayapura`
- `2` `reports per measurement: one private for the participant, one aggregate for leadership`

### B.7 Stories
- Headline: `What they say after taking the assessment.` (phrase: `after taking the assessment`)
- Kutipan Meyda, Syamril, Shopia sudah English, tetap.
- Kutipan keempat (per keputusan F.1): `"The assessment gave me language for what I was experiencing at work. The report was accurate in ways I didn't expect, and the follow-up recommendations were immediately useful. I rated it 9 out of 10."` Atribusi: `School Principal, Bandung` (nama dihapus).

### B.8 Thinking ("Cara kami berpikir")
- Headline: `How we read pressure in technical teams.` (phrase: `pressure in technical teams`)
1. `Pressure is not something to eliminate. It is something to balance. The Job Demands-Resources framework maps whether your team's resources match its demands.`
2. `Work culture is not good or bad. Four culture types are mapped as the team actually experiences them, then compared with the direction they hope for.`
3. `Data is read as patterns, not verdicts. Every report closes with one principle: this data is the start of a conversation, not a conclusion.`

### B.9 FAQ (6, merge dengan 2 poin proposal)
1. `Who can see my assessment results?` : `Only you open your personal report. Leadership receives aggregate patterns without names. This principle is standard across every Fammi program, and all data handling complies with Indonesia's Personal Data Protection Law (UU PDP).`
2. `How much time does our team need?` : `The screening takes 15 to 25 minutes per person, the main event runs 1 or 2 days depending on the chosen format, and each monitoring check-in takes about 5 minutes.`
3. `How is this different from a standard stress management training?` : `The material is built from your own team's data, not generic modules, and monitoring checks what actually happened after the event.`
4. `Can the program run online?` : `Yes. An honest note from us: in-person bonding is stronger, so the recommended combination is an offline main event with online monitoring reinforcement.`
5. `What is Fammi's experience in workplace settings?` : `Fammi's employee mental health assessment has supported 95+ institutions and organizations, spanning education, corporate, daycare, and NGO sectors across 21+ cities in Indonesia. This program applies the same system, with instruments that are continuously refined, and their status is shared openly at the start of every engagement.`
6. `How is the investment structured?` : `It depends on participant count, duration, and format. The investment is not a flat training fee: it covers instrument design, data processing, psychological analysis, individual and aggregate reporting, workshop facilitation, action planning, monitoring, and digital infrastructure. The amount is agreed after a needs-mapping discussion, so you pay for the package that actually fits.`

### B.10 Footer
- `PT Fammi Edutech Indonesia, Bandung` · `mitra@fammi.ly` · `+62 811-1945-700` (verifikasi dulu, dari proposal) · `www.fammi.ly` · `theswl.org`
- Baris privasi: `All participant data is handled with layered privacy: individual reports stay private, leadership reports are anonymized and aggregated. UU PDP compliant.`
- Copyright: `© 2026 PT Fammi Edutech Indonesia · In partnership with The SWL`

### B.11 Alt text semua gambar → English (15 slot).

---

## 5. Bagian C: Pengayaan section yang ada (Fase 2)

Detail proposal dimasukkan ke dalam tab pilar yang sudah ada (bukan section baru), supaya
struktur halaman tetap dan desain tidak berubah.

### C.1 Tab "Measured Assessment" diperkaya
Tambahkan di dalam panel tab (di bawah paragraf): daftar ringkas cakupan pre-survey
(10 poin proposal, bisa ditampilkan 2 kolom), lalu dua blok instrumen:
- `Psychological Wellbeing · based on Ryff's Psychological Well-Being Scale · 6 dimensions: Self-Acceptance, Personal Growth, Positive Relations, Environmental Mastery, Purpose in Life, Autonomy`
- `Work Culture and Happiness · 12 organizational health indicators: Job Satisfaction, Satisfaction with Leadership, Trust in Decisions, Role Fit, Peer Relationships, Institutional Pride, Personal Development, Career Opportunities, Work-Life Balance, Recognition System, Communication Transparency, Collaboration and Innovation`
- Catatan kecil: `This assessment is non-diagnostic. It is a mapping tool, not a clinical evaluation.`

### C.2 Tab "Two Reports" diperkaya
- Individual Report (Private, participant only): `Personal wellbeing profile · Areas of strength · Areas of attention · Dominant sources of work pressure · Self-management recommendations` + `This report is never shared with management.`
- Aggregate Report (For HR and leadership): `Overall team wellbeing picture · Work pressure pattern analysis · Culture dimensions needing attention · Unit comparison where applicable · Workshop and follow-up recommendations · Monitoring and evaluation results` + badge `Anonymized and role-based`.

### C.3 Tab "Applied Workshop" diperkaya
Judul workshop: `Managing Work Pressure: Building Personal Resilience and a Healthier Team Culture.`
5 modul ringkas:
1. `Understanding Work Pressure` : pressure vs stress vs distress vs eustress; the Job Demands-Resources framework.
2. `Recognizing Your Personal Response` : stress signals in body, mind, emotions, behavior; energy sources and drains.
3. `Practical Pressure Management` : focus and prioritization, emotional regulation, assertive communication under load, boundaries, turning pressure into an action plan.
4. `Managing Pressure as a Team` : team pressure dynamics, psychological safety, communication without blame, role clarity, leadership support.
5. `Team Action Plan` : each group defines 2-3 behavioral commitments, observable indicators, an owner, and an evaluation date.
Metode: `Case studies, group discussions, communication simulations, assessment reflection, action planning, follow-up commitment.`
Format: `Available in person (recommended), hybrid, or fully online.`

### C.4 Tab "Monitoring and Evaluation" diperkaya
Timeline: `Week 0` Workshop and action plan finalized · `Week 2-4` Check-in, brief team pulse survey · `Week 8-12` Re-assessment against baseline · `After` Progress report and next-step recommendations.
6 indikator evaluasi (dari proposal). Disclaimer: `We do not promise outcome numbers before a baseline exists. Change is measured against your team's own starting point, not an industry average.`

### C.5 Intro pilar ditambah baris program formal + chips
Di bawah intro: `Work Pressure and Team Resilience Development Program · In collaboration with Fammi.ly and The SWL.org`
Chips: `Data-Driven · Practical · Measurable · Confidential · Customized to Your Context`

### C.6 Section Thinking: pertahankan 3 kartu filosofi yang ada (B.8). Konten "Why This Works"
proposal (Data-Driven, Practical, Measurable) sudah terserap di chips C.5, tidak perlu section ganda.

---

## 6. Bagian D: Section baru (Fase 3)

### D.1 The Problem (posisi: setelah hero, sebelum trust strip)
- Eyebrow `The Problem` · Headline: `Unmanaged work pressure does not just affect individuals. It compounds across teams.` (phrase ungu: `compounds across teams`)
- 4 kartu:
  1. `Performance Degradation` : `Chronic stress reduces cognitive capacity, decision-making quality, and sustained focus, quietly undermining operational output.`
  2. `Talent Attrition` : `Burnout is the leading reason high performers leave, and replacing them is far more expensive than retaining them.` (angka 1.5-2x salary di-drop, lihat Bagian F)
  3. `Cultural Erosion` : `When pressure goes unaddressed, blame cultures form. Psychological safety declines. Communication breaks down.`
  4. `Invisible Until Critical` : `Most organizations only intervene after symptoms surface: turnover, conflict, or performance drops. A data-based approach changes that.`
- Catatan: `Rather than citing generalized statistics, this program starts by establishing your organization's own baseline, so the data reflects your team's actual condition, not a population average.`

### D.2 Packages (posisi: setelah Thinking, sebelum FAQ; anchor #packages)
- Eyebrow `Investment Options` · Headline: `Choose the scope that fits your organization.` (phrase: `fits your organization`)
- Sub: `All packages are customizable. Investment is discussed after a needs-mapping session.`
- Paket 1 `Essential Assessment`: Pre-survey · Psychological wellbeing assessment · Work culture assessment · Individual reports per participant · Aggregate report for leadership · Executive debrief session. Best for: `Organizations starting with a needs mapping.`
- Paket 2 `Assessment + Workshop` (badge `Most Recommended`): Everything in Package 1, plus: Customized stress management workshop · Managing work pressure workshop · Aggregate results discussion · Team action plan facilitation. Best for: `Organizations ready for full intervention.`
- Paket 3 `Full Development Cycle`: Everything in Package 2, plus: 4-12 week monitoring program · Pulse surveys · Re-assessment and comparison · HR and leadership review session · Evaluation report · Recommendations for further intervention. Best for: `Organizations committed to sustainable culture change.`
- Catatan investasi: `The investment is not priced as a speaker fee or a one-day training. It covers instrument design, data processing, psychological analysis, individual and aggregate reporting, workshop facilitation, action planning, monitoring, and digital infrastructure.`
- CTA: `Discuss the Right Package for Your Organization` → WhatsApp. (Tanpa harga, sesuai aturan awal.)

### D.3 Partnership: Fammi x The SWL (posisi: setelah trust/kolaborasi, sebelum pilar)
- Eyebrow `Our Partnership` · Headline: `Two organizations. One integrated program.` (phrase: `One integrated program`)
- Kartu Fammi.ly: `Indonesia's education and mental health technology platform, combining psychology expertise, mental health practitioners, assessment science, and digital infrastructure in one ecosystem.` Poin: `95+ institutions served · 21+ cities across Indonesia · Fammi Intelligence Report dashboard` (klaim sektor di-drop per F.6) · link fammi.ly
- Kartu The SWL.org (`Stars Who Launch`): `A culture development and leadership consultancy specializing in organizational transformation, team resilience, and sustainable performance in high-pressure environments.` Poin: `Organizational transformation · Team resilience building · Leadership under pressure` · link theswl.org
- Penutup: `Together, we bring the depth of psychology science and the breadth of organizational culture practice in one coherent program.`
- Butuh logo SWL sudah ada (`logo-swl.png`); poin "education to energy, healthcare to finance" adalah klaim cakupan sektor baru, cek kebenarannya (Bagian F).

### D.4 Closing CTA (mengganti copy lama, tergantung keputusan F.4)
- Headline: `Work pressure cannot always be eliminated.`
- Aksen: `But it can be understood, managed, and balanced with the right resources.`
- Paragraf: `Through assessment, applied workshop, and monitoring, Fammi x The SWL helps your organization build a team that is more resilient, more communicative, and able to sustain performance over time.`
- CTA: `Schedule a 30-Minute Discussion`

---

## 7. Bagian E: Urutan section final yang diusulkan

1. Header (nav English + link Packages)
2. Hero (fix bug, kredit Pertamina dipertahankan)
3. **The Problem** (baru)
4. Trust strip + slider Awards and collaborations (translate)
5. **Partnership Fammi x The SWL** (baru)
6. Program: intro + chips + 5 tab pilar diperkaya
7. Benefits per peran (translate)
8. Stats count-up (translate)
9. Stories / testimonials
10. Thinking (translate)
11. **Packages** (baru)
12. FAQ (translate + merge)
13. Closing CTA
14. Footer (lengkapi)

## 8. Bagian F: Keputusan (TERKUNCI, dikonfirmasi user 17 Jul 2026)

| # | Keputusan | Hasil |
|---|---|---|
| F.1 | Kutipan Yeni | **Versi English anonim dari proposal.** Kutipan ketiga di Stories menjadi: `"The assessment gave me language for what I was experiencing at work. The report was accurate in ways I didn't expect, and the follow-up recommendations were immediately useful. I rated it 9 out of 10."` Atribusi: `School Principal, Bandung`. Nama Yeni dihapus dari halaman. |
| F.2 | Kutipan Dr. Santi | **Diringkas jadi deskripsi English, bukan kutipan langsung.** Kartu Kemendikbud memakai body: `Launched in 2023 with the Ministry of Education's Early Childhood Directorate, creating measurable impact for 2,000+ preschool units across 200+ cities in Indonesia.` Nama pejabat tidak lagi dikutip. |
| F.3 | Klaim angka baru | **90% client satisfaction dipakai; 1.5-2x annual salary di-drop.** Penempatan 90% mengikuti hero proposal (caption pada visual hero) atau ditambahkan ke section stats; final saat implementasi Fase 1. Kartu Talent Attrition tetap tanpa angka gaji. |
| F.4 | Closing CTA | **Adopsi copy proposal** (Bagian D.4). |
| F.5 | Pilar Bonding | **Dibalik: dihapus** pada 17 Jul 2026 setelah user melihat panelnya jauh lebih pendek dari pilar lain (tidak ada materi dari proposal). Slot gambar `IMG-PILAR-4` sengaja tidak dinomori ulang; foto asli di IMG-PILAR-1/2/3/5 tidak perlu dipindah. |
| F.6 | Telepon dan klaim sektor | **Telepon `+62 811-1945-700` terverifikasi benar oleh user, dipakai di footer.** Klaim sektor `education to energy, healthcare to finance` **di-drop**; bullet itu dihapus dari kartu Fammi di section Partnership (D.3). |

## 9. Fase implementasi

| Fase | Isi | Status |
|---|---|---|
| 0 | Perbaikan cepat: bug hero, typo, casing CTA, lang="en", meta, pesan WA | **SELESAI** |
| 1 | Konversi English semua section yang ada (Bagian B) + nav + alt text + footer lengkap + closing swap | **SELESAI** |
| 2 | Pengayaan 4 tab pilar + chips (Bagian C) | **SELESAI** |
| 3 | Section baru: The Problem, Packages, Partnership (Bagian D) | **SELESAI** |
| 4 | QA berkelanjutan: sweep em-dash, sisa Bahasa Indonesia, kontras, responsif, build | Dijalankan di tiap fase |

Semua fase rencana ini sudah dieksekusi. Setiap fase diakhiri `npm run check` dan verifikasi
DOM di 375px dan 1440px.

## 10. Sisa pekerjaan terbuka

| Item | Catatan |
|---|---|
| Angka slider kolaborasi | Masih hasil transkrip dari screenshot, bukan teks sumber. **Wajib dicek user** terhadap deck asli sebelum tayang. |
| Logo asli | `logo-fammi`, `logo-swl`, `logo-pertamina`, `logo-telkomsel`, `logo-kemendikbud` masih dummy. Semua harus file resmi, bukan AI. |
| Foto Meyda Sefira | `img-testi-utama.png` perlu dipastikan berisi foto beliau, bukan foto narasumber lama. |
| Penempatan 90% | Saat ini jadi blok keempat di section stats. Proposal menempatkannya sebagai caption visual hero. |

**Selesai pada 17 Jul 2026:** pilar Bonding dihapus (F.5 dibalik), nomor WhatsApp
`+628111945700` dan email `henny.irniawan@fammi.ly` sudah terpasang di `site-config.ts`.
