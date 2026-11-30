#!/usr/bin/env node
/**
 * Real clicks on every link of the home page's footer, in English and Arabic,
 * at three desktop widths and on a phone, in a real browser. For each link it
 * checks that nothing covers its centre (document.elementFromPoint), then
 * clicks it and checks where the browser lands. It found the decorative
 * "fasla" word covering the legal links (landing-footer.tsx).
 *
 *   PLAYWRIGHT_DIR=<a folder whose node_modules has playwright> \
 *   node scripts/check-footer-clicks.mjs http://localhost:4431
 *
 * Playwright is not a dependency of this repository, so the script takes it
 * from PLAYWRIGHT_DIR. External links (GitHub, the review sites) are checked
 * for cover and target only: the script answers them locally and opens no site.
 */
import { createRequire } from "node:module"
import path from "node:path"

const base = (process.argv[2] ?? "http://localhost:4431").replace(/\/$/, "")
const dir = process.env.PLAYWRIGHT_DIR
if (!dir) {
  console.error("Set PLAYWRIGHT_DIR to a folder whose node_modules has playwright.")
  process.exit(2)
}
const { chromium } = createRequire(path.join(dir, "node_modules/"))("playwright")

const sizes = [
  { width: 1280, height: 900 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
  { width: 390, height: 844, isMobile: true, hasTouch: true },
]
const failures = []
let checked = 0
const browser = await chromium.launch()
for (const locale of ["en", "ar"]) {
  for (const size of sizes) {
    const context = await browser.newContext({ viewport: { width: size.width, height: size.height }, isMobile: size.isMobile, hasTouch: size.hasTouch })
    await context.route((url) => !url.href.startsWith(base), (route) => route.fulfill({ status: 200, body: "" }))
    const page = await context.newPage()
    const home = `${base}/${locale}/`
    await page.goto(home, { waitUntil: "load" })
    const hrefs = await page.$$eval("footer a[href]", (links) => [...new Set(links.map((a) => a.getAttribute("href")))])
    for (const href of hrefs) {
      if (page.url() !== home) await page.goto(home, { waitUntil: "load" })
      const link = page.locator(`footer a[href="${href}"]`).first()
      // The page can still move while pictures load: measure again until the
      // link's centre is on screen (elementFromPoint answers null off screen).
      let box = null
      let covered = "off screen"
      for (let attempt = 0; attempt < 4 && covered === "off screen"; attempt++) {
        await link.scrollIntoViewIfNeeded()
        await page.waitForTimeout(150)
        box = await link.boundingBox()
        if (!box) break
        covered = await page.evaluate(
          ([x, y, target]) => {
            const hit = document.elementFromPoint(x, y)
            if (!hit) return "off screen"
            const anchor = hit.closest("a")
            return anchor?.getAttribute("href") === target ? null : `${hit.tagName.toLowerCase()}.${String(hit.className).slice(0, 60)}`
          },
          [box.x + box.width / 2, box.y + box.height / 2, href],
        )
      }
      const where = `${locale} ${size.width}px ${href}`
      if (!box) {
        failures.push(`${where}: not visible`)
        continue
      }
      if (covered) {
        failures.push(`${where}: covered by ${covered}`)
        continue
      }
      checked++
      if (!href.startsWith("/")) continue
      // The navigation only has to start: "commit" is enough to know where the click goes.
      await Promise.all([page.waitForURL((url) => url.pathname === href.split("#")[0], { timeout: 5000, waitUntil: "commit" }).catch(() => {}), link.click()])
      const landed = new URL(page.url()).pathname
      if (landed !== href.split("#")[0]) failures.push(`${where}: the click landed on ${landed}`)
    }
    await context.close()
  }
}
await browser.close()
if (failures.length) {
  console.error(`check-footer-clicks: ${failures.length} problems\n${failures.join("\n")}`)
  process.exit(1)
}
console.log(`check-footer-clicks: ${checked} footer links clicked or checked in English and Arabic, at 1280, 1440, 1920 and 390 px, none covered`)
