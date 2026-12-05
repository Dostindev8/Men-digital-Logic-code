import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();

async function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

async function toWebp(src, dest, { width, quality = 82 } = {}) {
  let pipeline = sharp(src).rotate();
  if (width) pipeline = pipeline.resize({ width, withoutEnlargement: true });
  await pipeline.webp({ quality, alphaQuality: 90 }).toFile(dest);
  return fs.statSync(dest).size;
}

async function convertFolder(folder, maxWidth) {
  if (!fs.existsSync(folder)) return [];
  const files = fs
    .readdirSync(folder)
    .filter((f) => /\.(png|jpe?g)$/i.test(f));
  const report = [];
  for (const file of files) {
    const src = path.join(folder, file);
    const dest = path.join(folder, file.replace(/\.(png|jpe?g)$/i, ".webp"));
    const size = await toWebp(src, dest, { width: maxWidth });
    report.push({ file: path.basename(dest), kb: +(size / 1024).toFixed(1) });
  }
  return report;
}

await ensureDir(path.join(root, "public/assets/brand"));
await ensureDir(path.join(root, "public/assets/food"));
await ensureDir(path.join(root, "public/assets/dishes"));

const logoPng = path.join(root, "public/assets/brand/logo-buen-sabor.png");
if (fs.existsSync(logoPng)) {
  const webp = path.join(root, "public/assets/brand/logo-buen-sabor.webp");
  const size = await toWebp(logoPng, webp, { width: 800, quality: 90 });
  console.log(`logo webp ${(size / 1024).toFixed(1)} KB`);
}

const food = await convertFolder(path.join(root, "public/assets/food"), 720);
const dishes = await convertFolder(path.join(root, "public/assets/dishes"), 720);

// OG image 1200x630
const ogPath = path.join(root, "public/og.png");
const canvas = sharp({
  create: {
    width: 1200,
    height: 630,
    channels: 3,
    background: "#0B0B0E",
  },
});

if (fs.existsSync(logoPng)) {
  const logoBuf = await sharp(logoPng)
    .resize({ width: 520, withoutEnlargement: true })
    .png()
    .toBuffer();
  const logoMeta = await sharp(logoBuf).metadata();
  const lw = logoMeta.width ?? 520;
  const lh = logoMeta.height ?? 200;
  await canvas
    .composite([
      {
        input: logoBuf,
        left: Math.round((1200 - lw) / 2),
        top: Math.round((630 - lh) / 2),
      },
    ])
    .png()
    .toFile(ogPath);
} else {
  await canvas.png().toFile(ogPath);
}

console.log("og.png listo");
console.log("food:", food);
console.log("dishes:", dishes);

for (const item of [...food, ...dishes]) {
  if (item.kb > 70) {
    console.warn(`AVISO: ${item.file} pesa ${item.kb} KB (>70)`);
  }
}
