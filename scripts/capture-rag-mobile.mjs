// Real phone screenshots of the live Knowledge Assistant chat widget on a fictional demo page.
// Run: RAG_WIDGET_KEY=<site key> node scripts/capture-rag-mobile.mjs   (PowerShell: $env:RAG_WIDGET_KEY="..."; node scripts/capture-rag-mobile.mjs)
// The key is read from the environment or .env.local. It is never written to the page file, the output or git.
// The admin panel is behind a login, so this script never logs in. It does not draw or fake a widget:
// if the key is missing or the widget does not load, it stops and says so.
import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium, devices } from "@playwright/test";
import sharp from "sharp";

const OUT = "public/work/rag_system/mobile";
const QUESTION = process.env.RAG_QUESTION; // optional: type this instead of tapping the first suggested question

async function readKey() {
  if (process.env.RAG_WIDGET_KEY) return process.env.RAG_WIDGET_KEY.trim();
  try {
    const line = (await readFile(".env.local", "utf8")).split(/\r?\n/).find((l) => l.startsWith("RAG_WIDGET_KEY="));
    return line ? line.slice("RAG_WIDGET_KEY=".length).trim().replace(/^["']|["']$/g, "") : "";
  } catch {
    return "";
  }
}

function stop(message) {
  console.error(`\nSTOPPED: ${message}`);
  process.exit(1);
}

const key = await readKey();
if (!key) stop("RAG_WIDGET_KEY is not set (environment or .env.local). Nothing was captured and nothing was faked.");

// Serve the demo page locally with the key filled in memory only.
const template = await readFile("scripts/rag-widget-demo/index.html", "utf8");
const html = template.replace("__RAG_WIDGET_KEY__", key.replace(/[&"<>]/g, ""));
const server = createServer((req, res) => {
  if (req.url === "/" || req.url?.startsWith("/?")) {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
    res.end(html);
  } else {
    res.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const url = `http://127.0.0.1:${server.address().port}/`;

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
const iphone = { ...devices["iPhone 14"] };
delete iphone.defaultBrowserType; // run it in Chromium
const context = await browser.newContext({ ...iphone, viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, reducedMotion: "reduce" });
const page = await context.newPage();
const manifest = {};

// What the widget asked the server, so a bad key or an offline API is reported instead of photographed.
const config = { status: null };
const chat = { status: null };
page.on("response", (response) => {
  const u = response.url();
  if (u.includes("/widget-config")) config.status = response.status();
  if (u.endsWith("/chat") && response.request().method() === "POST") chat.status = response.status();
});

async function shoot(name) {
  await page.waitForTimeout(700);
  const out = path.join(OUT, `${name}.webp`);
  await sharp(await page.screenshot({ animations: "disabled" })).resize({ width: 1170 }).webp({ quality: 82 }).toFile(out);
  const { width, height } = await sharp(out).metadata();
  manifest[`mobile/${name}`] = { src: "/" + path.relative("public", out).replaceAll("\\", "/"), width, height };
  console.log("captured", name, `${width}x${height}`);
}

try {
  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  // The widget lives in an open shadow root, so these locators reach inside it.
  const bubble = page.locator("button.ka-widget-button");
  await bubble.waitFor({ state: "visible", timeout: 20000 }).catch(() => stop("The chat widget did not appear on the demo page (widget.js blocked, offline, or wrong key)."));
  if (config.status !== 200) stop(`The widget could not load its settings for this key (widget-config returned ${config.status ?? "no response"}). Check RAG_WIDGET_KEY.`);

  await shoot("widget-closed");

  await bubble.click();
  await page.locator(".ka-widget-popup").waitFor({ state: "visible", timeout: 10000 });
  if (await page.locator("#ka-widget-contact-view").isVisible().catch(() => false)) stop("This site key asks visitors for a name and email first (contact form). Turn that off in Widget Settings for the demo, or tell me to handle it.");
  await shoot("widget-open");

  if (QUESTION) {
    await page.locator(".ka-widget-input").fill(QUESTION);
    await page.locator(".ka-widget-send").click();
  } else {
    await page.locator(".ka-widget-chip").first().click();
  }
  // Wait for the typing dots to go and the bot reply to land.
  await page.locator(".ka-widget-typing-dots").waitFor({ state: "attached", timeout: 10000 }).catch(() => {});
  await page.locator(".ka-widget-typing-dots").waitFor({ state: "detached", timeout: 60000 }).catch(() => stop("The assistant did not finish answering within 60 seconds."));
  if (chat.status !== 200) stop(`The chat API did not answer normally (status ${chat.status ?? "none"}). Not photographing an error.`);
  const replies = await page.locator(".ka-widget-bubble").allInnerTexts();
  const reply = replies.at(-1) ?? "";
  console.log("reply:", reply.replace(/\s+/g, " ").slice(0, 400));
  if (/[\w.+-]+@[\w-]+\.\w+|\+?\d[\d\s().-]{7,}\d/.test(reply)) stop("The reply contains what looks like an email or phone number. Review it before using the screenshot.");
  await page.waitForTimeout(500);
  await shoot("widget-answer");
} finally {
  await browser.close();
  server.close();
}

await writeFile("src/data/rag-mobile.json", JSON.stringify(manifest, null, 2) + "\n");
console.log("all widget screens captured");
