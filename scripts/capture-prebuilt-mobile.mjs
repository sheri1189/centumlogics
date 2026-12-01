// Real phone screenshots of the public PrebuiltProfit pages. Run: node scripts/capture-prebuilt-mobile.mjs
// Never types anything or submits an email or payment: it only taps quiz answers.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium, devices } from "@playwright/test";
import sharp from "sharp";

const BASE = (process.env.PREBUILT_URL ?? "https://prebuiltprofit.com").replace(/\/$/, "");
const OUT = "public/work/prebuilt/mobile";

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
const iphone = { ...devices["iPhone 14"] };
delete iphone.defaultBrowserType; // run it in Chromium
const context = await browser.newContext({ ...iphone, viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, reducedMotion: "reduce" });
const page = await context.newPage();
const manifest = {};
const failed = [];

async function shoot(key) {
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}html{scroll-behavior:auto!important}" });
  // Blur any email address shown on the page.
  await page.evaluate(() => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) if (/[\w.+-]+@[\w-]+\.\w+/.test(walker.currentNode.textContent)) walker.currentNode.parentElement.style.filter = "blur(5px)";
  });
  await page.waitForTimeout(900);
  const out = path.join(OUT, `${key}.webp`);
  await sharp(await page.screenshot()).resize({ width: 1170 }).webp({ quality: 82 }).toFile(out);
  const { width, height } = await sharp(out).metadata();
  manifest[`mobile/${key}`] = { src: "/" + path.relative("public", out).replaceAll("\\", "/"), width, height };
  console.log("captured", key, page.url());
}

async function dismiss() {
  const consent = page.getByRole("button", { name: /^(accept|accept all|got it|ok|agree|close)$/i }).first();
  if (await consent.isVisible().catch(() => false)) await consent.click();
}

try {
  await page.goto(BASE + "/", { waitUntil: "networkidle", timeout: 60000 });
  await dismiss();
  await shoot("home");
  await page.evaluate(() => window.scrollTo(0, window.innerHeight));
  await shoot("home-2");
} catch (error) {
  failed.push(`/: ${error.message.split("\n")[0]}`);
}

try {
  const response = await page.goto(BASE + "/quiz", { waitUntil: "networkidle", timeout: 60000 });
  if (!response?.ok()) throw new Error(`HTTP ${response?.status()}`);
  await dismiss();
  // One answer per step; the last step is only photographed.
  const answers = ["Add extra income on the side", "I'm not sure yet", "I have one store running"];
  for (let step = 1; step <= 4; step++) {
    await page.getByText(`Step ${step} of 4`).first().waitFor({ state: "visible", timeout: 15000 });
    await shoot(`quiz-${step}`);
    if (step < 4) await page.getByText(answers[step - 1], { exact: true }).first().click();
    await page.waitForTimeout(1200);
  }
} catch (error) {
  failed.push(`/quiz: ${error.message.split("\n")[0]}`);
}

await browser.close();
await writeFile("src/data/prebuilt-mobile.json", JSON.stringify(manifest, null, 2) + "\n");
console.log(failed.length ? `failed:\n${failed.join("\n")}` : "all pages captured");
