import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "private-screenshots/clinmora";
const OUT = "public/work/clinmora";
const WIDTH = 1600;
const open = (file) => sharp(path.join(SRC, file), { limitInputPixels: false });

const whole = {
  "online-booking": "booking-form.png",
  "appointment-booked": "booking-confirmed.png",
  "patient-portal": "portal.png",
  "portal-request": "portal-request.png",
};

const crops = {
  "landing-hero": [0, 1010],
  "dashboard-queue": [1636, 700],
  "problems-solved": [3290, 850],
  "main-features": [4260, 1000],
  "staff-roles": [6430, 680],
  "full-feature-list": [7290, 990],
};

await rm(path.join(OUT, "desktop"), { recursive: true, force: true });
await mkdir(path.join(OUT, "desktop"), { recursive: true });

const manifest = {};
const write = async (name, pipeline) => {
  const file = path.join(OUT, "desktop", `${name}.webp`);
  const { width, height } = await pipeline.resize({ width: WIDTH }).webp({ quality: 86 }).toFile(file);
  manifest[`desktop/${name}`] = { src: `/work/clinmora/desktop/${name}.webp`, width, height };
};

for (const [name, file] of Object.entries(whole)) await write(name, open(file));
for (const [name, [top, height]] of Object.entries(crops)) {
  await write(name, open("landing.png").extract({ left: 0, top, width: 1920, height }));
}

await sharp(path.join(SRC, "landing.png"), { limitInputPixels: false })
  .extract({ left: 0, top: 0, width: 1920, height: 1008 })
  .resize({ width: 1200, height: 630, fit: "cover" })
  .png({ compressionLevel: 9 })
  .toFile(path.join(OUT, "og.png"));

await writeFile("src/data/clinmora-desktop.json", JSON.stringify(manifest, null, 2) + "\n");
console.log(Object.keys(manifest).length, "images written");
