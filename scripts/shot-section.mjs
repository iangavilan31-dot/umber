// Quick per-section capture against the running :5129 dev server (reused, never a
// second copy). Usage: node scripts/shot-section.mjs [#selector] [name]
// Captures desktop (1440x900) + mobile (390x844) into docs/qa/wip/.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const sel = process.argv[2] || "#top";
const name = process.argv[3] || sel.replace(/[^a-z0-9-]/gi, "");
const OUT = join(fileURLToPath(new URL("../docs/qa/wip/", import.meta.url)), "/");
mkdirSync(OUT, { recursive: true });

const errors = [];
const run = async () => {
  const browser = await chromium.launch({ headless: true });

  for (const [tag, vp] of [
    ["desktop", { width: 1440, height: 900 }],
    ["mobile", { width: 390, height: 844 }],
  ]) {
    const page = await browser.newPage({ viewport: vp });
    page.on("console", (m) => m.type() === "error" && errors.push(`${tag} console: ${m.text()}`));
    page.on("pageerror", (e) => errors.push(`${tag} pageerror: ${e.message}`));
    await page.goto("http://localhost:5129", { waitUntil: "networkidle" });
    if (sel !== "#top") {
      await page.locator(sel).scrollIntoViewIfNeeded();
    }
    await page.waitForTimeout(1700);
    await page.screenshot({ path: `${OUT}${name}-${tag}.png` });
    await page.close();
  }

  await browser.close();
  console.log(errors.length ? `ERRORS:\n${errors.join("\n")}` : "CLEAN");
  console.log(`Shots: docs/qa/wip/${name}-desktop.png, ${name}-mobile.png`);
};
run().catch((e) => { console.error("FAILED:", e.message); process.exit(1); });
