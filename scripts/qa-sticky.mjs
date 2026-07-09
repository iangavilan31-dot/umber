import { chromium } from "playwright";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errs = [];
page.on("pageerror", (e) => errs.push(e.message));
await page.goto("http://localhost:5129", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
// scroll into Act II (past the Statement pivot) — sticky should be visible
await page.locator("#industries").scrollIntoViewIfNeeded();
await page.waitForTimeout(900);
const stickyActII = await page.locator("text=Get your free homepage concept").last().isVisible();
await page.screenshot({ path: "docs/qa/24-mobile-sticky-actII.png" });
// scroll to booking — sticky should hide
await page.locator("#book").scrollIntoViewIfNeeded();
await page.waitForTimeout(900);
const stickyAtBook = await page.evaluate(() => {
  const wraps = [...document.querySelectorAll("div.fixed")];
  const w = wraps.find((d) => d.textContent.includes("free homepage concept"));
  return w ? getComputedStyle(w).opacity : "missing";
});
await page.screenshot({ path: "docs/qa/25-mobile-sticky-book.png" });
// Act I check — hero, sticky must be hidden
await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
await page.waitForTimeout(600);
const stickyHero = await page.evaluate(() => {
  const wraps = [...document.querySelectorAll("div.fixed")];
  const w = wraps.find((d) => d.textContent.includes("free homepage concept"));
  return w ? getComputedStyle(w).opacity : "missing";
});
console.log(JSON.stringify({ stickyActII, stickyAtBook, stickyHero, errs }));
await browser.close();
