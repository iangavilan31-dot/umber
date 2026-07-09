// Capture the real live sites for the Showcase stages (desktop + phone).
import { chromium } from "playwright";
const browser = await chromium.launch({ headless: true });
const shots = [
  { url: "https://gavika.vercel.app", name: "gavika" },
  { url: "https://leah-gavilan.vercel.app", name: "leah" },
];
for (const { url, name } of shots) {
  const d = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await d.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await d.waitForTimeout(3500);
  await d.screenshot({ path: `public/shots/${name}-desktop.jpg`, type: "jpeg", quality: 82 });
  await d.close();
  const p = await browser.newPage({ viewport: { width: 390, height: 824 }, deviceScaleFactor: 2, isMobile: true });
  await p.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await p.waitForTimeout(3500);
  await p.screenshot({ path: `public/shots/${name}-phone.jpg`, type: "jpeg", quality: 82 });
  await p.close();
  console.log(`captured ${name}`);
}
await browser.close();
