import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

await mkdir("screenshots", { recursive: true });

const browser = await chromium.launch({
  headless: true,
  executablePath: "/home/codespace/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome",
  args: ["--no-sandbox"]
});

const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
await page.goto("http://127.0.0.1:8080/", { waitUntil: "networkidle" });
await page.screenshot({ path: "screenshots/1-start.jpg", type: "jpeg", quality: 88 });

await page.locator('[data-hotspot="sign"]').click();
await page.locator("#continueButton").click();
await page.locator('[data-item="vial"]').click();
await page.locator('[data-hotspot="lantern"]').click();
await page.screenshot({ path: "screenshots/2-lantern-lit.jpg", type: "jpeg", quality: 88 });

await page.locator("#continueButton").click();
await page.locator('[data-item="key"]').click();
await page.locator('[data-hotspot="door"]').click();
await page.screenshot({ path: "screenshots/3-resolved.jpg", type: "jpeg", quality: 88 });

console.log("Captured 3 screenshots.");
await browser.close();
