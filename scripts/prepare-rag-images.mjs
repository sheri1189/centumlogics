// Turns the private Knowledge Assistant captures into web images. Run: node scripts/prepare-rag-images.mjs
// Source: private-screenshots/rag_system_new (browser window screenshots, about 1520px wide).
// Only the processed files in public/work/rag_system are meant to be committed.
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "private-screenshots/rag_system_new";
const OUT = "public/work/rag_system";
const W = 1519; // the captures differ by a few pixels; all are cut to the same size so the frames match
const H = 723;
const open = (input) => sharp(input, { limitInputPixels: false });

// File name to page. null = never processed or published (the profile page shows a personal email address).
const pages = {
  "Screenshot 2026-12-02 115124.jpg": null, // profile
  "Screenshot 2026-12-02 115212.jpg": "dashboard",
  "Screenshot 2026-12-02 115229.jpg": "documents",
  "Screenshot 2026-12-02 115246.jpg": "playground",
  "Screenshot 2026-12-02 115308.jpg": "widget-settings",
  "Screenshot 2026-12-02 115332.jpg": "chat-insights",
  "Screenshot 2026-12-02 115351.jpg": "leads",
  "Screenshot 2026-12-02 115416.jpg": "handoff-requests",
};

// [left, top, right, bottom] areas to blur. None are needed: no email, key or token is visible in these captures
// (the data-key value of the embed code is scrolled out of view).
const blurs = {};

// Rebuild desktop images from scratch so nothing from the old captures stays behind. mobile/ is left alone.
await rm(path.join(OUT, "desktop"), { recursive: true, force: true });
await rm(path.join(OUT, "full"), { recursive: true, force: true });
await rm(path.join(OUT, "og.png"), { force: true });
await mkdir(path.join(OUT, "desktop"), { recursive: true });

const manifest = {};
const info = async (file) => {
  const { width, height } = await sharp(file).metadata();
  return { src: "/" + path.relative("public", file).replaceAll("\\", "/"), width, height };
};

const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();
const used = [];
const skipped = [];
for (const file of files) {
  if (!(file in pages)) {
    skipped.push(`${file} (not in the list, ignored)`);
    continue;
  }
  const name = pages[file];
  if (!name) {
    skipped.push(`${file} (profile)`);
    continue;
  }
  let image = await open(path.join(SRC, file)).extract({ left: 0, top: 0, width: W, height: H }).png().toBuffer();
  for (const [l, t, r, b] of blurs[name] ?? []) {
    const region = { left: l, top: t, width: r - l, height: b - t };
    image = await open(image).composite([{ input: await open(image).extract(region).blur(9).toBuffer(), left: l, top: t }]).png().toBuffer();
  }
  const desktop = path.join(OUT, "desktop", `${name}.webp`);
  await open(image).webp({ quality: 92 }).toFile(desktop);
  manifest[`desktop/${name}`] = await info(desktop);
  used.push(name);

  // Just the right-hand "Live Preview" card.
  if (name === "widget-settings") {
    const preview = path.join(OUT, "desktop", "widget-preview.webp");
    // Shown at about 570px, so it is enlarged 2x with a Lanczos filter for retina screens.
    await open(image).extract({ left: 893, top: 113, width: 596, height: 432 }).resize({ width: 1192, kernel: "lanczos3" }).sharpen({ sigma: 0.7, m1: 0.6, m2: 1.2 }).webp({ quality: 92 }).toFile(preview);
    manifest["desktop/widget-preview"] = await info(preview);
    // Share image, 1200x630.
    await open(image).resize(1200, 630, { fit: "cover", position: "left top" }).png().toFile(path.join(OUT, "og.png"));
  }
}

await writeFile("src/data/rag-desktop.json", JSON.stringify(manifest, null, 2) + "\n");
console.log("used:", used.join(", "));
console.log("skipped:", skipped.join("; "));
