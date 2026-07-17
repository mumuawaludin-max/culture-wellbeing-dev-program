#!/usr/bin/env node
/**
 * Generates solid-colour dummy PNGs for every image slot, at the correct
 * aspect ratio, so the layout can be reviewed before the real photos are
 * ready. Replace each file in place with the final image later; the
 * filenames are exactly what the components already look for, so nothing
 * else needs to change.
 *
 * Pure Node, no dependencies: hand-builds a minimal PNG (IHDR + zlib-deflated
 * raw scanlines in one IDAT + IEND) since no image library is installed in
 * this environment.
 *
 * Usage: node scripts/generate-placeholders.mjs
 */

import { deflateSync } from "node:zlib";
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crc]);
}

/** Solid RGB fill, plus a faint centered label rendered as a block grid font
 * would be overkill here; a flat swatch is enough to tell slots apart while
 * confirming layout, ratio, and object-fit. */
function makePng(width, height, [r, g, b]) {
  const stride = width * 3 + 1; // filter byte + RGB per row
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * stride;
    raw[rowStart] = 0; // filter: none
    for (let x = 0; x < width; x++) {
      const px = rowStart + 1 + x * 3;
      raw[px] = r;
      raw[px + 1] = g;
      raw[px + 2] = b;
    }
  }

  const idatData = deflateSync(raw, { level: 6 });

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // color type: RGB
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([
    signature,
    chunk("IHDR", ihdr),
    chunk("IDAT", idatData),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

// Fammi palette, cycled per slot so adjacent placeholders are distinguishable
// at a glance while reviewing the layout.
const PALETTE = [
  [108, 43, 217], // brand purple
  [59, 30, 119], // brand dark
  [217, 164, 6], // gold
  [241, 234, 255], // brand soft
];

const IMAGE_SLOTS = [
  { name: "img-hero", w: 2000, h: 1200 }, // 5:3
  { name: "img-pilar-1", w: 900, h: 600 }, // 3:2
  { name: "img-pilar-2", w: 900, h: 600 },
  { name: "img-pilar-3", w: 900, h: 600 },
  // img-pilar-4 intentionally absent: the Data-Based Bonding pillar was removed.
  { name: "img-pilar-5", w: 900, h: 600 },
  { name: "img-kartu-peserta", w: 1156, h: 900 }, // section ratio
  { name: "img-kartu-leader", w: 1156, h: 900 },
  { name: "img-kartu-pimpinan", w: 1156, h: 900 },
  { name: "img-kartu-hr", w: 1156, h: 900 },
  { name: "img-think-1", w: 800, h: 800 }, // 1:1
  { name: "img-think-2", w: 800, h: 800 },
  { name: "img-think-3", w: 800, h: 800 },
  { name: "img-testi-utama", w: 800, h: 1000 }, // 4:5
  { name: "img-og", w: 512, h: 512 }, // OG/Twitter share image, square logo
];

// Chrome lockups: header brand mark, the pitch-deck "Prepared for" credit, and
// per-partner logos on the collaboration cards in Section 2. Rendered
// height-locked with object-contain (see BrandLogo.tsx), so the exact dummy
// ratio here doesn't need to match the real file precisely.
const BRAND_SLOTS = [
  { name: "logo-fammi", w: 800, h: 200 },
  { name: "logo-swl", w: 700, h: 200 },
  { name: "logo-pertamina", w: 480, h: 160 },
  { name: "logo-telkomsel", w: 400, h: 160 },
  { name: "logo-kemendikbud", w: 400, h: 160 },
];

// Running logo strip above Awards and collaborations. Widths vary slightly so
// the dummy strip doesn't look perfectly uniform.
const MARQUEE_SLOTS = Array.from({ length: 15 }, (_, i) => ({
  name: `marquee-${String(i + 1).padStart(2, "0")}`,
  w: 160 + (i % 3) * 40,
  h: 80,
}));

const imagesDir = join(process.cwd(), "public", "images");
const logosDir = join(imagesDir, "logos");
mkdirSync(logosDir, { recursive: true });

let count = 0;
for (const [i, slot] of IMAGE_SLOTS.entries()) {
  const color = PALETTE[i % PALETTE.length];
  const png = makePng(slot.w, slot.h, color);
  writeFileSync(join(imagesDir, `${slot.name}.png`), png);
  console.log(`  public/images/${slot.name}.png  (${slot.w}x${slot.h})`);
  count++;
}

for (const slot of BRAND_SLOTS) {
  const png = makePng(slot.w, slot.h, [200, 200, 205]);
  writeFileSync(join(logosDir, `${slot.name}.png`), png);
  console.log(`  public/images/logos/${slot.name}.png  (${slot.w}x${slot.h})`);
  count++;
}

for (const slot of MARQUEE_SLOTS) {
  const png = makePng(slot.w, slot.h, [200, 200, 205]);
  writeFileSync(join(logosDir, `${slot.name}.png`), png);
  console.log(`  public/images/logos/${slot.name}.png  (${slot.w}x${slot.h})`);
  count++;
}

console.log(`\n${count} PNG dummy dibuat. Ganti file di tempat yang sama nanti.`);
