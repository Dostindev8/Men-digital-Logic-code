import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const inputArg = process.argv[2];
const outArg = process.argv[3];

const candidates = [
  inputArg,
  "public/assets/raw/collage-comida.jpg",
  "public/assets/raw/collage-comida.png",
].filter(Boolean);

const input = candidates
  .map((p) => path.resolve(root, p))
  .find((p) => fs.existsSync(p));

if (!input) {
  console.error("No se encontró collage en public/assets/raw/");
  process.exit(1);
}

const outDir = path.resolve(root, outArg || "public/assets/food");
fs.mkdirSync(outDir, { recursive: true });

const meta = await sharp(input).metadata();
const w = meta.width ?? 0;
const h = meta.height ?? 0;
if (w < 10 || h < 10) {
  console.error("Imagen inválida:", input);
  process.exit(1);
}

const halfW = Math.floor(w / 2);
const halfH = Math.floor(h / 2);

const quadrants = [
  { name: "cafe-croissant.png", left: 0, top: 0 },
  { name: "picadera.png", left: halfW, top: 0 },
  { name: "tamales.png", left: 0, top: halfH },
  { name: "postres-bebidas.png", left: halfW, top: halfH },
];

for (const q of quadrants) {
  const out = path.join(outDir, q.name);
  await sharp(input)
    .extract({
      left: q.left,
      top: q.top,
      width: q.left === 0 ? halfW : w - halfW,
      height: q.top === 0 ? halfH : h - halfH,
    })
    .png()
    .toFile(out);
  const size = fs.statSync(out).size;
  console.log(`OK ${q.name} (${(size / 1024).toFixed(1)} KB)`);
}

console.log("Collage dividido en", outDir);
