#!/usr/bin/env node
/**
 * Reports which image slots are filled, which are still missing, and which
 * files in the folder do not match any slot (usually a typo in the filename).
 *
 * Usage: npm run check:images
 */

import { readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const EXTENSIONS = ["png", "jpg", "jpeg", "webp"];

const IMAGE_SLOTS = [
  "IMG-HERO",
  "IMG-PILAR-1",
  "IMG-PILAR-2",
  "IMG-PILAR-3",
  "IMG-PILAR-5",
  "IMG-KARTU-PESERTA",
  "IMG-KARTU-LEADER",
  "IMG-KARTU-PIMPINAN",
  "IMG-KARTU-HR",
  "IMG-THINK-1",
  "IMG-THINK-2",
  "IMG-THINK-3",
  "IMG-TESTI-UTAMA",
  "IMG-OG",
];

// Retired: the Data-Based Bonding pillar was removed from the page, so its
// image slot is no longer rendered anywhere. Kept here only so a leftover
// img-pilar-4 file isn't flagged as an unrecognised typo below.
const RETIRED_IMAGE_SLOTS = ["IMG-PILAR-4"];

// Chrome lockups: header brand mark, the pitch-deck "Prepared for" credit, and
// per-partner logos on the collaboration cards in Section 2.
const BRAND_SLOTS = [
  "LOGO-FAMMI",
  "LOGO-SWL",
  "LOGO-PERTAMINA",
  "LOGO-TELKOMSEL",
  "LOGO-KEMENDIKBUD",
];

// Retired: this 8-logo grid was replaced by the Section 2 collaboration
// slider and is no longer rendered anywhere on the page. Kept here only so
// leftover logo-01..08 files aren't flagged as unrecognised typos below.
const RETIRED_LOGO_SLOTS = Array.from(
  { length: 8 },
  (_, i) => `LOGO-0${i + 1}`,
);

// Running logo strip above the Awards and collaborations slider.
const MARQUEE_SLOTS = Array.from(
  { length: 15 },
  (_, i) => `MARQUEE-${String(i + 1).padStart(2, "0")}`,
);

const imagesDir = join(process.cwd(), "public", "images");
const logosDir = join(imagesDir, "logos");

const listFiles = (dir) =>
  existsSync(dir)
    ? readdirSync(dir, { withFileTypes: true })
        .filter((e) => e.isFile() && !e.name.startsWith("."))
        .map((e) => e.name)
    : [];

/** Groups sharing a directory must be checked together, otherwise each group
 *  flags the other's files as unrecognised. */
const report = (label, slots, files, used) => {
  const found = [];
  const missing = [];

  for (const slot of slots) {
    const base = slot.toLowerCase();
    const hit = EXTENSIONS.map((ext) => `${base}.${ext}`).find((name) =>
      files.some((f) => f.toLowerCase() === name),
    );
    if (hit) {
      found.push(`${slot}  ->  ${hit}`);
      used.add(hit.toLowerCase());
    } else {
      missing.push(`${slot}  ->  ${base}.png`);
    }
  }

  console.log(`\n${label}  (${found.length}/${slots.length} terpasang)`);
  if (found.length) {
    console.log("\n  Terpasang:");
    for (const line of found) console.log(`    OK    ${line}`);
  }
  if (missing.length) {
    console.log("\n  Belum ada, harapkan nama file ini:");
    for (const line of missing) console.log(`    --    ${line}`);
  }
  return missing.length;
};

/** Marks any leftover files from a retired slot group as accounted-for,
 *  without reporting them as OK — they're just no longer needed. */
const markRetiredAsUsed = (slots, files, used) => {
  for (const slot of slots) {
    const base = slot.toLowerCase();
    const hit = EXTENSIONS.map((ext) => `${base}.${ext}`).find((name) =>
      files.some((f) => f.toLowerCase() === name),
    );
    if (hit) used.add(hit.toLowerCase());
  }
};

const reportUnmatched = (dir, files, used) => {
  const unmatched = files.filter((f) => !used.has(f.toLowerCase()));
  if (unmatched.length) {
    console.log(`\n  File tak dikenali di ${dir}, cek ejaan namanya:`);
    for (const f of unmatched) console.log(`    ??    ${f}`);
  }
};

console.log("Cek slot gambar Fammi");
console.log("=".repeat(52));

const imageFiles = listFiles(imagesDir);
const imageUsed = new Set();
const missingImages = report(
  "GAMBAR  public/images/",
  IMAGE_SLOTS,
  imageFiles,
  imageUsed,
);
markRetiredAsUsed(RETIRED_IMAGE_SLOTS, imageFiles, imageUsed);
reportUnmatched("public/images/", imageFiles, imageUsed);

const retiredImagePresent = RETIRED_IMAGE_SLOTS.filter((slot) => {
  const base = slot.toLowerCase();
  return EXTENSIONS.some((ext) =>
    imageFiles.some((f) => f.toLowerCase() === `${base}.${ext}`),
  );
});
if (retiredImagePresent.length) {
  console.log(
    `\n  Catatan: img-pilar-4 masih ada tapi sudah tidak dipakai di halaman ` +
      `(pilar Data-Based Bonding sudah dihapus).`,
  );
}

const logoFiles = listFiles(logosDir);
const logoUsed = new Set();
const missingBrand = report(
  "LOGO CHROME   public/images/logos/",
  BRAND_SLOTS,
  logoFiles,
  logoUsed,
);
const missingMarquee = report(
  "LOGO MARQUEE  public/images/logos/",
  MARQUEE_SLOTS,
  logoFiles,
  logoUsed,
);
markRetiredAsUsed(RETIRED_LOGO_SLOTS, logoFiles, logoUsed);
reportUnmatched("public/images/logos/", logoFiles, logoUsed);

const retiredPresent = RETIRED_LOGO_SLOTS.filter((slot) => {
  const base = slot.toLowerCase();
  return EXTENSIONS.some((ext) =>
    logoFiles.some((f) => f.toLowerCase() === `${base}.${ext}`),
  );
});
if (retiredPresent.length) {
  console.log(
    `\n  Catatan: ${retiredPresent.length} file logo-01..08 masih ada tapi ` +
      `sudah tidak dipakai di halaman (Section 2 sekarang jadi slider kolaborasi).`,
  );
}

console.log("\n" + "=".repeat(52));
const total = missingImages + missingBrand + missingMarquee;
console.log(
  total === 0
    ? "Semua slot terisi."
    : `${total} slot masih kosong dan akan tampil sebagai placeholder.`,
);
console.log("Ekstensi yang diterima: " + EXTENSIONS.join(", ") + "\n");
