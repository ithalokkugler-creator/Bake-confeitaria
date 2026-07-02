/**
 * Otimiza as fotos reais da Bake (raiz do projeto) para WebP em public/fotos/.
 */
import sharp from "sharp";
import { mkdir, stat } from "node:fs/promises";

const OUT = "public/fotos";
await mkdir(OUT, { recursive: true });

const jobs = [
  { src: "Cookie de chocolate aberto.png", out: "cookie-chocolate.webp" },
  { src: "Brownie.png", out: "brownie.webp" },
  { src: "cookie lotus.png", out: "cookie-lotus.webp" },
  { src: "Pão de queijo.png", out: "pao-de-queijo.webp" },
];

for (const j of jobs) {
  await sharp(j.src)
    .resize(1100, 1100, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(`${OUT}/${j.out}`);
  const s = await stat(`${OUT}/${j.out}`);
  console.log(`  ${j.out} — ${(s.size / 1024).toFixed(0)} KB`);
}
console.log("Fotos prontas em public/fotos/");
