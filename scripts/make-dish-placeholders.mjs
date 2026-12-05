import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const dir = path.resolve("public/assets/dishes");
fs.mkdirSync(dir, { recursive: true });

const dishes = [
  ["pechuga-plancha", "Pechuga", "#C45C26"],
  ["pasta-alfredo", "Pasta", "#E8D5A3"],
  ["hamburguesa-clasica", "Burger", "#8B4513"],
  ["pizza-especial", "Pizza", "#D94F2B"],
];

for (const [id, label, color] of dishes) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="540">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="${color}"/>
      <stop offset="1" stop-color="#0B0B0E"/>
    </linearGradient>
  </defs>
  <rect width="720" height="540" fill="url(#g)"/>
  <circle cx="360" cy="240" r="120" fill="#FBF7EF" opacity="0.92"/>
  <text x="360" y="250" text-anchor="middle" font-family="Georgia,serif" font-size="36" fill="#0B1530">${label}</text>
  <text x="360" y="420" text-anchor="middle" font-family="Georgia,serif" font-size="22" fill="#FFD23F">Buen Sabor</text>
</svg>`;

  const out = path.join(dir, `${id}.webp`);
  await sharp(Buffer.from(svg)).webp({ quality: 82 }).toFile(out);
  const kb = (fs.statSync(out).size / 1024).toFixed(1);
  console.log(`${id}.webp ${kb} KB`);
}
