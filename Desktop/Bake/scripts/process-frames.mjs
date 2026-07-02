/**
 * Pipeline dos frames do "cookie-movie" (F1 da preparação):
 *  - cookie-movie/*.jpg  →  public/cookie/desktop/frame-XXX.webp (1280x720, q72)
 *  - cookie-movie/*.jpg  →  public/cookie/mobile/frame-XXX.webp  (960x540,  q68)
 *  - posters: frame 0 (cookie inteiro) e frame 95 (cookie partido)
 */
import sharp from "sharp";
import { readdir, mkdir, copyFile, stat } from "node:fs/promises";
import path from "node:path";

const SRC = "cookie-movie";
const OUT_DESKTOP = "public/cookie/desktop";
const OUT_MOBILE = "public/cookie/mobile";

const files = (await readdir(SRC)).filter((f) => f.toLowerCase().endsWith(".jpg")).sort();
if (files.length === 0) {
  console.error(`Nenhum .jpg encontrado em ${SRC}/`);
  process.exit(1);
}

await mkdir(OUT_DESKTOP, { recursive: true });
await mkdir(OUT_MOBILE, { recursive: true });

console.log(`Processando ${files.length} frames…`);

const CONCURRENCY = 8;
let done = 0;

async function processOne(file, i) {
  const id = String(i).padStart(3, "0");
  const src = path.join(SRC, file);
  await sharp(src)
    .resize(1280, 720, { fit: "cover" })
    .webp({ quality: 72 })
    .toFile(path.join(OUT_DESKTOP, `frame-${id}.webp`));
  await sharp(src)
    .resize(960, 540, { fit: "cover" })
    .webp({ quality: 68 })
    .toFile(path.join(OUT_MOBILE, `frame-${id}.webp`));
  done++;
  if (done % 32 === 0) console.log(`  ${done}/${files.length}`);
}

for (let i = 0; i < files.length; i += CONCURRENCY) {
  await Promise.all(files.slice(i, i + CONCURRENCY).map((f, j) => processOne(f, i + j)));
}

// Posters (fallback reduced-motion / OG)
await copyFile(path.join(OUT_DESKTOP, "frame-000.webp"), "public/cookie/poster.webp");
await copyFile(path.join(OUT_DESKTOP, "frame-095.webp"), "public/cookie/poster-open.webp");

async function dirSize(dir) {
  const entries = await readdir(dir);
  let total = 0;
  for (const e of entries) total += (await stat(path.join(dir, e))).size;
  return (total / 1024 / 1024).toFixed(1);
}

console.log(`Pronto! desktop: ${await dirSize(OUT_DESKTOP)} MB · mobile: ${await dirSize(OUT_MOBILE)} MB`);
