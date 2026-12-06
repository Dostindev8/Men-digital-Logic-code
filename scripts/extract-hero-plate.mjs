/**
 * Crop hero plate region from mockup-hero.png for the light hero composition.
 * Also builds dedicated dish crops where possible from promo/mockup assets.
 */
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const food = path.join(root, "public/assets/food");
const dishes = path.join(root, "public/assets/dishes");

const mockup = path.join(food, "mockup-hero.png");
const meta = await sharp(mockup).metadata();
const w = meta.width ?? 1200;
const h = meta.height ?? 800;

// Right-side plate in hero mockup (approx lower half of top panel)
await sharp(mockup)
  .extract({
    left: Math.floor(w * 0.48),
    top: Math.floor(h * 0.08),
    width: Math.floor(w * 0.48),
    height: Math.floor(h * 0.42),
  })
  .resize(900, 900, { fit: "cover" })
  .webp({ quality: 86 })
  .toFile(path.join(food, "hero-plate.webp"));

await sharp(mockup)
  .extract({
    left: Math.floor(w * 0.48),
    top: Math.floor(h * 0.08),
    width: Math.floor(w * 0.48),
    height: Math.floor(h * 0.42),
  })
  .resize(900, 900, { fit: "cover" })
  .png()
  .toFile(path.join(food, "hero-plate.png"));

// Unique specials from existing food assets + focus crops
const crops = [
  {
    src: path.join(food, "tamales.webp"),
    out: path.join(dishes, "pastel-hoja.webp"),
    // center leaf wraps
  },
  {
    src: path.join(food, "tamales.webp"),
    out: path.join(dishes, "pernil-horno.webp"),
  },
  {
    src: path.join(food, "hero-plate.webp"),
    out: path.join(dishes, "moro-guandules.webp"),
  },
  {
    src: path.join(food, "hero-plate.webp"),
    out: path.join(dishes, "arroz-pollo.webp"),
  },
  {
    src: path.join(food, "postres-bebidas.webp"),
    out: path.join(dishes, "ponche-crema.webp"),
  },
];

for (const c of crops) {
  await sharp(c.src).resize(800, 800, { fit: "cover" }).webp({ quality: 85 }).toFile(c.out);
}

console.log("hero + dish crops OK", { w, h });
