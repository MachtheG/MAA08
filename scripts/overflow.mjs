// Lists elements wider than the viewport. Usage: node scripts/overflow.mjs <url> [width]
import { chromium } from "playwright";
const [url, w = "375"] = process.argv.slice(2);
const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage({ viewport: { width: Number(w), height: 667 } });
await page.goto(url, { waitUntil: "networkidle" });
const rows = await page.evaluate(() => {
  const vw = window.innerWidth;
  return [...document.querySelectorAll("body *")]
    .map((el) => ({ el, r: el.getBoundingClientRect() }))
    .filter(({ r }) => r.right > vw + 1 && r.width > 0)
    .slice(0, 15)
    .map(({ el, r }) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 90)} right=${Math.round(r.right)} w=${Math.round(r.width)}`);
});
console.log(rows.join("\n") || "no overflow");
await browser.close();
