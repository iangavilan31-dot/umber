// Visible-page QA shoot for Umber Studio (reuses the running :5129 dev server).
// Real clicks on a visible window — never dispatchEvent. Captures land in docs/qa/.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const BASE = "http://localhost:5129";
const OUT = join(fileURLToPath(new URL("../docs/qa/", import.meta.url)), "/");
mkdirSync(OUT, { recursive: true });

const errors = [];
const shot = async (page, name, opts = {}) =>
  page.screenshot({ path: `${OUT}${name}.png`, ...opts });

// Scroll the whole page top→bottom→top so every scroll-reveal fires before a
// full-page capture (otherwise below-fold reveals never enter the viewport and
// render as voids in the screenshot).
const primePage = async (page) => {
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y <= h; y += Math.round(window.innerHeight * 0.7)) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 250));
  });
};

const run = async () => {
  // Headless: this is a DOM/CSS site (no WebGL canvas), so headless renders
  // identically and doesn't depend on a physical window staying open.
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`console: ${m.text()}`);
  });
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));

  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  await shot(page, "01-hero-desktop");

  // Hero demo cycles — catch the scan stage
  await page.waitForTimeout(2600);
  await shot(page, "02-hero-scan-stage");

  // Section shots
  for (const [id, name] of [
    ["#why", "03-why"],
    ["#transformation", "04-transformation"],
    ["#work", "05-projects"],
    ["#portfolio", "05b-own-work"],
    ["#demo", "06-review-demo"],
    ["#process", "07-process"],
    ["#faq", "08-faq"],
    ["#book", "09-booking"],
  ]) {
    await page.locator(id).scrollIntoViewIfNeeded();
    await page.waitForTimeout(900);
    await shot(page, name);
  }

  // REAL CLICK TESTS
  // 1. Transformation: device toggle + slider keyboard
  await page.locator("#transformation").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "phone" }).click();
  await page.waitForTimeout(500);
  await shot(page, "10-transformation-phone");
  const slider = page.getByRole("slider");
  await slider.focus();
  for (let i = 0; i < 6; i++) await page.keyboard.press("ArrowLeft");
  await page.waitForTimeout(300);
  await shot(page, "11-transformation-slider-moved");
  // drag test
  await page.getByRole("button", { name: "desktop" }).click();
  await page.waitForTimeout(400);
  const box = await slider.boundingBox();
  if (box) {
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + 220, box.y + box.height / 2, { steps: 8 });
    await page.mouse.up();
  }
  await page.waitForTimeout(300);
  await shot(page, "12-transformation-dragged");

  // 2. Review demo: type + run
  await page.locator("#demo").scrollIntoViewIfNeeded();
  await page.getByLabel("Website address (demo only)").fill("summitroofing.com");
  await page.getByRole("button", { name: "Run demo review" }).click();
  await page.waitForTimeout(1500);
  await shot(page, "13-demo-scanning");
  await page.waitForTimeout(3500);
  await shot(page, "14-demo-results");

  // 3. FAQ: open second item
  await page.locator("#faq").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Do I own the website?" }).click();
  await page.waitForTimeout(500);
  await shot(page, "15-faq-open");

  // 4. Booking form fill (no submit — mailto would leave the page)
  await page.locator("#book").scrollIntoViewIfNeeded();
  await page.getByLabel("Your name").fill("Sam Carter");
  await page.getByLabel("Email").fill("sam@example.com");
  await page.waitForTimeout(400);
  await shot(page, "16-booking-filled");

  // Full page
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  await primePage(page);
  await shot(page, "00-fullpage-desktop", { fullPage: true });

  // Mobile viewport pass
  const mob = await ctx.newPage();
  await mob.setViewportSize({ width: 390, height: 844 });
  mob.on("pageerror", (e) => errors.push(`mobile pageerror: ${e.message}`));
  await mob.goto(BASE, { waitUntil: "networkidle" });
  await mob.waitForTimeout(1200);
  await shot(mob, "20-mobile-hero");
  await mob.getByRole("button", { name: "Open menu" }).click();
  await mob.waitForTimeout(400);
  await shot(mob, "21-mobile-menu");
  await mob.getByRole("button", { name: "Close menu" }).click();
  await primePage(mob);
  await shot(mob, "22-mobile-full", { fullPage: true });

  // Tablet
  await mob.setViewportSize({ width: 768, height: 1024 });
  await mob.reload({ waitUntil: "networkidle" });
  await mob.waitForTimeout(1000);
  await primePage(mob);
  await shot(mob, "30-tablet-full", { fullPage: true });

  // Reduced motion pass
  const rm = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const rmp = await rm.newPage();
  rmp.on("pageerror", (e) => errors.push(`reduced-motion pageerror: ${e.message}`));
  await rmp.goto(BASE, { waitUntil: "networkidle" });
  await rmp.waitForTimeout(1000);
  await shot(rmp, "40-reduced-motion-hero");
  await shot(rmp, "41-reduced-motion-full", { fullPage: true });

  await browser.close();
  console.log(errors.length ? `ERRORS:\n${errors.join("\n")}` : "CLEAN: no console/page errors");
  console.log(`Shots in docs/qa/`);
};

run().catch((e) => {
  console.error("SHOOT FAILED:", e.message);
  process.exit(1);
});
