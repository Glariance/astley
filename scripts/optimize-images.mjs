/**
 * Compress large JPG/PNG assets to WebP for faster LCP.
 * Run: node scripts/optimize-images.mjs
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ASSETS = path.resolve(import.meta.dirname, "../src/assets");

const TARGETS = [
  "hero-living.jpg",
  "hero-bedroom.jpg",
  "hero-dining.jpg",
  "craftsmanship.jpg",
  "inner-banner.jpg",
  "footer-banner.jpg",
  "cat-sofa.jpg",
  "cat-bed.jpg",
  "cat-dining.jpg",
  "cat-chair.jpg",
  "logo-header.png",
  "footer-logo-white.png",
];

async function optimize(file) {
  const input = path.join(ASSETS, file);
  if (!fs.existsSync(input)) {
    console.warn("skip (missing):", file);
    return;
  }

  const ext = path.extname(file);
  const base = file.slice(0, -ext.length);
  const output = path.join(ASSETS, `${base}.webp`);

  const img = sharp(input);
  const meta = await img.metadata();

  let pipeline = img;
  if (meta.width && meta.width > 1920) {
    pipeline = pipeline.resize(1920, undefined, { withoutEnlargement: true });
  }

  const isCategory = file.startsWith("cat-");
  if (isCategory && meta.width && meta.width > 1200) {
    pipeline = pipeline.resize(1200, undefined, { withoutEnlargement: true });
  }

  const quality = isCategory ? 78 : 82;
  await pipeline.webp({ quality, effort: 4 }).toFile(output);

  const before = fs.statSync(input).size;
  const after = fs.statSync(output).size;
  console.log(`${file} → ${base}.webp  ${Math.round(before / 1024)}KB → ${Math.round(after / 1024)}KB`);
}

for (const file of TARGETS) {
  await optimize(file);
}

console.log("Done.");
