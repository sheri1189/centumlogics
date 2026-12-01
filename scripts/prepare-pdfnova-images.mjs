// Turns the private full-page captures into web images. Run: node scripts/prepare-pdfnova-images.mjs
// Only the processed files in public/work/pdfnova are meant to be committed.
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "private-screenshots/pdfnova";
const OUT = "public/work/pdfnova";
const MAX_PART = 8000;
const open = (input) => sharp(input, { limitInputPixels: false });

const files = (await readdir(SRC)).sort();
const pages = new Map();
for (const file of files) {
  const match = file.match(/^screencapture-test-reshortai(?:-(.*?))?-\d{4}-\d{2}-\d{2}-/);
  if (!match) continue;
  const name = match[1] ?? "home";
  if (!pages.has(name)) pages.set(name, file); // duplicates: first one wins
}

for (const dir of ["desktop", "full"]) await mkdir(path.join(OUT, dir), { recursive: true });
const manifest = {};
const record = async (key, file) => {
  const { width, height } = await sharp(file).metadata();
  manifest[key] = { src: "/" + path.relative("public", file).replaceAll("\\", "/"), width, height };
};

for (const [name, file] of pages) {
  let source = path.join(SRC, file);
  const meta = await open(source).metadata();

  if (name === "dashboard") {
    // The greeting carries a test account name: blur the whole heading line.
    const region = { left: 225, top: 128, width: 880, height: 80 };
    const blurred = await open(source).extract(region).blur(18).toBuffer();
    source = await open(source).composite([{ input: blurred, left: region.left, top: region.top }]).png().toBuffer();
  }

  // Top of the page at 16:10 for the laptop screens.
  const desktop = path.join(OUT, "desktop", `${name}.webp`);
  const cropHeight = Math.min(meta.height, Math.round(meta.width * 0.625));
  await open(source).extract({ left: 0, top: 0, width: meta.width, height: cropHeight }).resize({ width: 1600 }).webp({ quality: 82 }).toFile(desktop);
  await record(`desktop/${name}`, desktop);

  // Full length for the lightbox, split when very tall.
  const resized = await open(source).resize({ width: 1440 }).png().toBuffer({ resolveWithObject: true });
  const total = resized.info.height;
  const parts = Math.ceil(total / MAX_PART);
  const size = Math.ceil(total / parts);
  const list = [];
  for (let i = 0; i < parts; i++) {
    const out = path.join(OUT, "full", parts > 1 ? `${name}-part-${i + 1}.webp` : `${name}.webp`);
    const top = i * size;
    await open(resized.data).extract({ left: 0, top, width: 1440, height: Math.min(size, total - top) }).webp({ quality: 80 }).toFile(out);
    const { width, height } = await sharp(out).metadata();
    list.push({ src: "/" + path.relative("public", out).replaceAll("\\", "/"), width, height });
  }
  manifest[`full/${name}`] = list;
}

// Mega-menu screenshots, matched by the time in their file names.
for (const [stamp, name] of [["160401", "menu-tools"], ["160505", "menu-solutions"]]) {
  const file = files.find((f) => f.includes(stamp) && f.endsWith(".jpg"));
  if (!file) continue;
  const out = path.join(OUT, "desktop", `${name}.webp`);
  await sharp(path.join(SRC, file)).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out);
  await record(`desktop/${name}`, out);
}

// Social share image (PNG, because some networks do not accept WebP).
await open(path.join(SRC, pages.get("home"))).extract({ left: 0, top: 0, width: 1920, height: 1008 }).resize(1200, 630).png().toFile(path.join(OUT, "og.png"));

await writeFile("src/data/pdfnova-desktop.json", JSON.stringify(manifest, null, 2) + "\n");
console.log("pages:", [...pages.keys()].join(", "));
for (const [key, value] of Object.entries(manifest)) console.log(key, Array.isArray(value) ? value.map((v) => `${v.width}x${v.height}`).join(" + ") : `${value.width}x${value.height}`);
