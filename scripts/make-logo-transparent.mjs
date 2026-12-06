/**
 * Remove contiguous white/near-white background from logo (edge flood-fill).
 * Keeps white letter fills that are not connected to the border.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const input = path.join(root, "public/assets/brand/logo-ref.png");
const outPng = path.join(root, "public/assets/brand/logo-buen-sabor.png");
const outWebp = path.join(root, "public/assets/brand/logo-buen-sabor.webp");
const outTransparent = path.join(root, "public/assets/brand/logo-transparent.png");

const THRESHOLD = 245; // near-white

const { data, info } = await sharp(input)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const rgba = Buffer.from(data);
const visited = new Uint8Array(width * height);

function idx(x, y) {
  return (y * width + x) * channels;
}

function isNearWhite(x, y) {
  const i = idx(x, y);
  const r = rgba[i];
  const g = rgba[i + 1];
  const b = rgba[i + 2];
  return r >= THRESHOLD && g >= THRESHOLD && b >= THRESHOLD;
}

const queue = [];
for (let x = 0; x < width; x++) {
  queue.push([x, 0], [x, height - 1]);
}
for (let y = 0; y < height; y++) {
  queue.push([0, y], [width - 1, y]);
}

while (queue.length) {
  const [x, y] = queue.pop();
  if (x < 0 || y < 0 || x >= width || y >= height) continue;
  const vi = y * width + x;
  if (visited[vi]) continue;
  visited[vi] = 1;
  if (!isNearWhite(x, y)) continue;
  rgba[idx(x, y) + 3] = 0;
  queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
}

const transparent = await sharp(rgba, {
  raw: { width, height, channels },
})
  .png()
  .toBuffer();

await sharp(transparent).resize(512, 512, { fit: "inside" }).png().toFile(outTransparent);
await sharp(transparent).resize(512, 512, { fit: "inside" }).png().toFile(outPng);
await sharp(transparent).resize(512, 512, { fit: "inside" }).webp({ quality: 90 }).toFile(outWebp);

// Brand placeholder for dishes without photos
const placeholder = await sharp({
  create: {
    width: 640,
    height: 640,
    channels: 3,
    background: { r: 11, g: 31, b: 75 },
  },
})
  .composite([
    {
      input: await sharp(outTransparent).resize(320, 320, { fit: "inside" }).png().toBuffer(),
      gravity: "center",
    },
  ])
  .webp({ quality: 88 })
  .toFile(path.join(root, "public/assets/brand/dish-placeholder.webp"));

console.log("logo transparent OK", {
  outPng: fs.statSync(outPng).size,
  outWebp: fs.statSync(outWebp).size,
  outTransparent: fs.statSync(outTransparent).size,
  placeholder,
});
