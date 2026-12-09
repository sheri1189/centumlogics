// Real phone screenshots of the public PDFNova pages. Run: node scripts/capture-pdfnova-mobile.mjs
// Set PDFNOVA_URL if the product moves to another domain.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium, devices } from "@playwright/test";
import sharp from "sharp";

const BASE = (process.env.PDFNOVA_URL ?? "https://test.reshortai.com").replace(/\/$/, "");
const OUT = "public/work/pdfnova/mobile";
const pages = [
  ["home", "/", 2],
  ["tools", "/tools", 2],
  ["workflows", "/workflows", 1],
  ["features", "/features", 1],
  ["developers", "/developers", 1],
  ["solutions-students", "/solutions/students", 1],
  ["solutions-freelancers", "/solutions/freelancers", 1],
];

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
// iPhone 14 profile at its full screen size.
const iphone = { ...devices["iPhone 14"] };
delete iphone.defaultBrowserType; // run it in Chromium
const context = await browser.newContext({ ...iphone, viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, colorScheme: "dark", reducedMotion: "reduce" });
const page = await context.newPage();
const manifest = {};
const failed = [];

for (const [name, route, screens] of pages) {
  try {
    const response = await page.goto(BASE + route, { waitUntil: "networkidle", timeout: 60000 });
    if (!response?.ok()) throw new Error(`HTTP ${response?.status()}`);
    await page.evaluate(() => document.fonts.ready);
    const consent = page.getByRole("button", { name: /^(accept|accept all|got it|ok|agree|close)$/i }).first();
    if (await consent.isVisible().catch(() => false)) await consent.click();
    await page.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}html{scroll-behavior:auto!important}" });
    for (let n = 0; n < screens; n++) {
      if (n) await page.evaluate(() => window.scrollTo(0, window.innerHeight));
      await page.waitForTimeout(900);
      const key = n ? `${name}-${n + 1}` : name;
      const out = path.join(OUT, `${key}.webp`);
      await sharp(await page.screenshot()).resize({ width: 1170 }).webp({ quality: 82 }).toFile(out);
      const { width, height } = await sharp(out).metadata();
      manifest[`mobile/${key}`] = { src: "/" + path.relative("public", out).replaceAll("\\", "/"), width, height };
      console.log("captured", key, `${width}x${height}`);
    }
  } catch (error) {
    failed.push(`${route}: ${error.message.split("\n")[0]}`);
    console.log("FAILED", route, error.message.split("\n")[0]);
  }
}

await browser.close();
await writeFile("src/data/pdfnova-mobile.json", JSON.stringify(manifest, null, 2) + "\n");
console.log(failed.length ? `failed:\n${failed.join("\n")}` : "all pages captured");
