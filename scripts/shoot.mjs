// Visual QA for the running :5129 dev server (reused, never a second copy).
// Real clicks on a headless page; captures land in docs/qa/.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const BASE = "http://localhost:5129";
const OUT = join(fileURLToPath(new URL("../docs/qa/", import.meta.url)), "/");
mkdirSync(OUT, { recursive: true });

const errors = [];
const shot = (page, name, opts = {}) => page.screenshot({ path: `${OUT}${name}.png`, ...opts });

// Pace matters: 90ms steps race the IntersectionObserver and produce fullPage
// captures with reveals still at opacity 0 (false alarm, S05). Human-ish pacing
// lets every once:true reveal fire before capture.
const primePage = async (page) => {
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y <= h; y += Math.round(window.innerHeight * 0.6)) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 400));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    await new Promise((r) => setTimeout(r, 600));
  });
};

const run = async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  page.on("console", (m) => m.type() === "error" && errors.push(`console: ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));

  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(1400);
  await shot(page, "01-hero");

  // THE WORK — the flagship showcase (chapter 01): both launches + upcoming index.
  await page.evaluate(() => {
    const el = document.querySelector("#work");
    window.scrollTo({ top: el.offsetTop + 120, behavior: "instant" });
  });
  await page.waitForTimeout(900);
  await shot(page, "02-work-lead");
  await page.evaluate(() => {
    const h = [...document.querySelectorAll("#work h3")].find((x) =>
      x.textContent.includes("Leah Gavilan")
    );
    window.scrollTo({ top: h.getBoundingClientRect().top + window.scrollY - 220, behavior: "instant" });
  });
  await page.waitForTimeout(900);
  await shot(page, "02b-work-leah");

  // INSPECT — the signature. Capture all three lenses (real clicks).
  await page.locator("#inspect").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1800); // let attention path draw
  await shot(page, "02-inspect-attention");
  await page.getByRole("button", { name: /Conversion/ }).click();
  await page.waitForTimeout(1000);
  await shot(page, "03-inspect-conversion");
  await page.getByRole("button", { name: /Performance/ }).click();
  await page.waitForTimeout(1000);
  await shot(page, "04-inspect-performance");

  // Statement (Act II pivot)
  await page.getByText("design websites to be admired", { exact: false }).first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await shot(page, "05-statement");

  // Transformation slider — real drag
  await page.locator("#transformation").scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await shot(page, "06-transformation");
  const slider = page.getByRole("slider");
  const box = await slider.boundingBox();
  if (box) {
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + 240, box.y + box.height / 2, { steps: 10 });
    await page.mouse.up();
  }
  await page.waitForTimeout(300);
  await shot(page, "07-transformation-dragged");

  // Concepts rail (Act II close) — now desktop+phone stages
  await page.locator("#industries").scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await shot(page, "09-concepts");

  // Timeline — scroll-scrubbed sticky artboard
  const tl = await page.evaluate(() => {
    const el = document.querySelector("#timeline");
    const r = el.getBoundingClientRect();
    return { top: r.top + window.scrollY, height: el.offsetHeight };
  });
  for (let i = 0; i < 5; i++) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), tl.top + i * (tl.height / 5.4));
    await page.waitForTimeout(600);
    await shot(page, `08-timeline-${i}`);
  }

  // FAQ — open an item
  await page.locator("#faq").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.getByRole("button", { name: "Do I own the website?" }).click();
  await page.waitForTimeout(500);
  await shot(page, "11-faq");

  // Booking — fill (no submit; mailto would navigate away)
  await page.locator("#book").scrollIntoViewIfNeeded();
  await page.getByLabel("Your name").fill("Sam Carter");
  await page.getByLabel("Email").fill("sam@example.com");
  await page.waitForTimeout(400);
  await shot(page, "12-booking");

  // Footer
  await page.locator("footer").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await shot(page, "13-footer");

  // Full page
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  await primePage(page);
  await shot(page, "00-fullpage", { fullPage: true });

  // Mobile
  const mob = await ctx.newPage();
  mob.on("pageerror", (e) => errors.push(`mobile pageerror: ${e.message}`));
  await mob.setViewportSize({ width: 390, height: 844 });
  await mob.goto(BASE, { waitUntil: "networkidle" });
  await mob.waitForTimeout(1400);
  await shot(mob, "20-mobile-hero");
  await mob.locator("#work").scrollIntoViewIfNeeded();
  await mob.waitForTimeout(1200);
  await shot(mob, "20b-mobile-work");
  await mob.locator("#inspect").scrollIntoViewIfNeeded();
  await mob.waitForTimeout(1200);
  await shot(mob, "21-mobile-inspect");
  await mob.getByRole("button", { name: "Open menu" }).click();
  await mob.waitForTimeout(400);
  await shot(mob, "22-mobile-menu");
  await mob.getByRole("button", { name: "Close menu" }).click();
  await primePage(mob);
  await shot(mob, "23-mobile-full", { fullPage: true });

  // Reduced motion
  const rm = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const rmp = await rm.newPage();
  rmp.on("pageerror", (e) => errors.push(`reduced-motion pageerror: ${e.message}`));
  await rmp.goto(BASE, { waitUntil: "networkidle" });
  await rmp.waitForTimeout(1000);
  await shot(rmp, "40-reduced-hero");
  await rmp.locator("#inspect").scrollIntoViewIfNeeded();
  await rmp.waitForTimeout(700);
  await shot(rmp, "41-reduced-inspect");

  await browser.close();
  console.log(errors.length ? `ERRORS:\n${errors.join("\n")}` : "CLEAN: no console/page errors");
  console.log("Shots in docs/qa/");
};

run().catch((e) => {
  console.error("SHOOT FAILED:", e.message);
  process.exit(1);
});
