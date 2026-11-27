// Optimizează pozele sursă (JPG mari) în WebP responsive: public/images/<cheie>-{480,800,1200,1600}.webp
// Folosire: npm run images -- <folder-cu-jpg>
// Scrie dimensiunile în content/image-meta.json (folosite pentru width/height și aspect-ratio).
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const src = process.argv[2];
if (!src) { console.error("Folosire: npm run images -- <folder>"); process.exit(1); }
const out = "public/images";
const widths = [480, 800, 1200, 1600];
const meta = {};

for (const file of fs.readdirSync(src).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort()) {
  const key = file.replace(/\.[^.]+$/, "");
  const input = sharp(path.join(src, file)).rotate();
  const { width, height } = await input.metadata();
  for (const w of widths) {
    await input.clone().resize({ width: Math.min(w, width) }).webp({ quality: w > 1000 ? 62 : 66, effort: 6 }).toFile(path.join(out, `${key}-${w}.webp`));
  }
  meta[key] = { w: 1600, h: Math.round((height / width) * 1600) };
}
fs.writeFileSync("content/image-meta.json", JSON.stringify(meta, null, 2) + "\n");
console.log(`${Object.keys(meta).length} imagini optimizate.`);
