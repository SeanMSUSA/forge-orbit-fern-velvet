import { chromium } from "playwright";

const browser = await chromium.launch({
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await page.goto("file:///workspace/.grok/og-card.html", { waitUntil: "networkidle" });
const box = await page.locator("h1").boundingBox();
const tag = await page.locator(".tag").boundingBox();
console.log("og h1", box);
console.log("og tag", tag);
await page.screenshot({
  path: "/workspace/.grok/og-raw.png",
  type: "png",
  clip: { x: 0, y: 0, width: 1200, height: 630 },
});
await page.setViewportSize({ width: 1200, height: 264 });
await page.goto("file:///workspace/.grok/x-banner.html", { waitUntil: "networkidle" });
const bh = await page.locator("h1").boundingBox();
const bt = await page.locator(".tag").boundingBox();
console.log("banner h1", bh);
console.log("banner tag", bt);
await page.screenshot({
  path: "/workspace/.grok/x-banner-raw.png",
  type: "png",
  clip: { x: 0, y: 0, width: 1200, height: 264 },
});
await browser.close();
