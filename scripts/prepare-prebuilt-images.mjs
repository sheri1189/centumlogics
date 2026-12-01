// Turns the private PrebuiltProfit captures into web images. Run: node scripts/prepare-prebuilt-images.mjs
// Only the processed files in public/work/prebuilt are meant to be committed.
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "private-screenshots/prebuilt";
const OUT = "public/work/prebuilt";
const MAX_PART = 8000;
const S = 1.5; // boxes below are measured on 1280px previews of the 1920px captures
const open = (input) => sharp(input, { limitInputPixels: false });

// Left out on purpose: tenant and customer emails, test sign-ups, lorem ipsum, prices and profit figures.
const skip = ["superadmin-analytics", "superadmin-orders", "superadmin-support", "plans", "products-profit-calculator"];

// [left, top, right, bottom] areas to blur.
const blurs = {
  "tracking-page": [[404.5, 321, 622, 337]], // token in the standalone tracking link
  dashboard: [[336, 1481, 462, 1503]], // customer name
  analytics: [[336, 1170, 482, 1192]], // customer name
  "superadmin-products": [[1126, 28, 1252, 45]], // admin email
  "superadmin-dashboard": [[1126, 28, 1252, 45], [232, 458, 700, 680]], // admin email, tenant names and emails
  "quiz-1": [[588, 539, 742, 554]], // support email in the footer
  "quiz-2": [[588, 654, 742, 669]],
  "quiz-3": [[588, 539, 742, 554]],
  "quiz-4": [[588, 569, 742, 584]],
};
// Captures with broken areas lower down are cut to this height (preview units).
const maxHeight = { "tracking-page": 537, "superadmin-products": 800, "superadmin-dashboard": 800 };

const files = (await readdir(SRC)).filter((f) => f.endsWith(".png")).sort();
const pages = new Map();
let quiz = 0;
for (const file of files) {
  const match = file.match(/^screencapture-prebuiltprofit-(.*?)-\d{4}-\d{2}-\d{2}-/);
  if (!match) continue;
  const name = match[1] === "quiz" ? `quiz-${++quiz}` : match[1];
  if (!skip.includes(name) && !pages.has(name)) pages.set(name, file);
}

for (const dir of ["desktop", "full"]) await mkdir(path.join(OUT, dir), { recursive: true });
const manifest = {};
const info = async (file) => {
  const { width, height } = await sharp(file).metadata();
  return { src: "/" + path.relative("public", file).replaceAll("\\", "/"), width, height };
};

for (const [name, file] of pages) {
  let source = path.join(SRC, file);
  let { width, height } = await open(source).metadata();

  if (blurs[name]) {
    const layers = [];
    for (const [l, t, r, b] of blurs[name]) {
      const region = { left: Math.round(l * S), top: Math.round(t * S), width: Math.round((r - l) * S), height: Math.round((b - t) * S) };
      layers.push({ input: await open(source).extract(region).blur(9).toBuffer(), left: region.left, top: region.top });
    }
    source = await open(source).composite(layers).png().toBuffer();
  }
  if (maxHeight[name]) {
    height = Math.min(height, Math.round(maxHeight[name] * S));
    source = await open(source).extract({ left: 0, top: 0, width, height }).png().toBuffer();
  }

  const desktop = path.join(OUT, "desktop", `${name}.webp`);
  const screenHeight = Math.round(width * 0.625);
  // The last rows of a short capture are a white edge: drop them before continuing it.
  const cropHeight = height < screenHeight ? height - 4 : screenHeight;
  let screen = await open(source).extract({ left: 0, top: 0, width, height: cropHeight }).png().toBuffer();
  // Short captures are continued downwards, so the 16:10 laptop screen never cuts off their sides.
  if (cropHeight < screenHeight) screen = await open(screen).extend({ bottom: screenHeight - cropHeight, extendWith: "copy" }).png().toBuffer();
  await open(screen).resize({ width: 1600 }).webp({ quality: 82 }).toFile(desktop);
  manifest[`desktop/${name}`] = await info(desktop);

  const resized = await open(source).resize({ width: 1440 }).png().toBuffer({ resolveWithObject: true });
  const total = resized.info.height;
  const parts = Math.ceil(total / MAX_PART);
  const size = Math.ceil(total / parts);
  const list = [];
  for (let i = 0; i < parts; i++) {
    const out = path.join(OUT, "full", parts > 1 ? `${name}-part-${i + 1}.webp` : `${name}.webp`);
    await open(resized.data).extract({ left: 0, top: i * size, width: 1440, height: Math.min(size, total - i * size) }).webp({ quality: 80 }).toFile(out);
    list.push(await info(out));
  }
  manifest[`full/${name}`] = list;
}

const seo = path.join(SRC, pages.get("stores-35-seo"));
await open(seo).extract({ left: 0, top: 0, width: 1920, height: 1008 }).resize(1200, 630).png().toFile(path.join(OUT, "og.png"));

await writeFile("src/data/prebuilt-desktop.json", JSON.stringify(manifest, null, 2) + "\n");
console.log("used:", [...pages.keys()].join(", "));
console.log("skipped:", skip.join(", "));
