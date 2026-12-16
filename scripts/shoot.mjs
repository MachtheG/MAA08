// Full-page screenshots of every route, at four widths, in two locales.
// Usage: node scripts/shoot.mjs <base-url> <out-dir> [route-filter] [widths] [locales]
// Example: node scripts/shoot.mjs http://localhost:3100 ./shots / 375,1440 en
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const [base = "http://localhost:3100", out = "shots", only, w = "375,768,1280,1440", l = "en,sw"] = process.argv.slice(2);
const routes = ["/", "/story", "/vision", "/record", "/wards", "/news", "/get-involved", "/styleguide", "/missing-page"].filter(
  (r) => !only || only.split(",").includes(r),
);
const widths = w.split(",").map(Number);
const locales = l.split(",");
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ channel: "msedge" });
for (const locale of locales) {
  for (const width of widths) {
    const context = await browser.newContext({ viewport: { width, height: width < 700 ? 667 : width < 1300 ? 720 : 900 }, deviceScaleFactor: 1 });
    await context.addInitScript((loc) => localStorage.setItem("affey-locale", loc), locale);
    const page = await context.newPage();
    for (const route of routes) {
      await page.goto(base + route, { waitUntil: "networkidle" });
      // Reveal everything (the observer only reveals on scroll).
      await page.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((e) => e.setAttribute("data-revealed", "")));
      // Scroll through once so lazy images load, then return to the top.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo({ top: y, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 60));
        }
        window.scrollTo({ top: 0, behavior: "instant" });
      });
      await page.waitForTimeout(1200);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      const name = `${locale}-${width}-${route === "/" ? "home" : route.slice(1)}.png`;
      await page.screenshot({ path: path.join(out, name), fullPage: true });
      console.log(name, overflow > 0 ? `OVERFLOW ${overflow}px` : "");
    }
    await context.close();
  }
}
await browser.close();
