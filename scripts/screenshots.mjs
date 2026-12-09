// Takes a 1440×900 screenshot of the top of each project site
// and saves it to public/work/<slug>.png.
// Run with: npm run screenshots
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

// `hide`: text found inside overlays (cookie banners, chat pop-ups) that should
// not appear in the screenshot. The overlay is hidden, never accepted or declined.
const projects = [
  {
    slug: "menstrual-group",
    url: "https://the-menstrual-group.vercel.app/",
    hide: ["A quick question about cookies"],
  },
  { slug: "simply-islands", url: "https://simply-islands.vercel.app/", hide: [] },
  { slug: "alex-genzini", url: "https://alexgenzini.com/en/", hide: [] },
  {
    slug: "navia",
    url: "https://www.naviayachts.com/en-home",
    hide: ["cookie", "Assistente Navia", "Navia Assistant"],
  },
];

const outDir = new URL("../public/work/", import.meta.url);
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  reducedMotion: "reduce",
  locale: "en-GB",
});

for (const { slug, url, hide } of projects) {
  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
  } catch {
    // Some sites keep a connection open; fall back to the load event.
    await page.goto(url, { waitUntil: "load", timeout: 45000 });
  }
  // Give fonts, hero images, entrance animations and pop-ups time to appear.
  await page.waitForTimeout(4000);

  // Hide any fixed/sticky overlay (and its fixed parents) containing the given text.
  await page.evaluate((needles) => {
    const all = document.body.querySelectorAll("*");
    for (const needle of needles) {
      const n = needle.toLowerCase();
      for (const el of all) {
        if (!el.textContent?.toLowerCase().includes(n)) continue;
        // Walk up to the outermost fixed-position ancestor that isn't the header.
        let target = null;
        for (let a = el; a && a !== document.body; a = a.parentElement) {
          const pos = getComputedStyle(a).position;
          if ((pos === "fixed" || pos === "sticky") && a.tagName !== "HEADER" && a.tagName !== "NAV") target = a;
        }
        if (target && target.getBoundingClientRect().height < window.innerHeight * 0.9) {
          target.style.setProperty("display", "none", "important");
        }
      }
    }
  }, hide);
  await page.waitForTimeout(300);

  const path = new URL(`${slug}.png`, outDir).pathname;
  await page.screenshot({ path });
  console.log(`✓ ${slug} → public/work/${slug}.png  (${page.url()})`);
  await page.close();
}

await browser.close();
