import { copyFileSync, existsSync, renameSync, rmSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

// Cloudflare Pages serves the closest 404.html up the requested path, so each
// locale folder needs its own. Next's static export writes app/[locale]/404
// as out/{locale}/404/index.html; move it to out/{locale}/404.html and drop the
// folder, so /{locale}/404/ is not also published as a 200 page.
const locales = ["en", "ar"]

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url))
const outputDirectory = path.resolve(scriptDirectory, "../out")

for (const locale of locales) {
  const source = path.join(outputDirectory, locale, "404", "index.html")
  const target = path.join(outputDirectory, locale, "404.html")

  if (!existsSync(source)) {
    throw new Error(`Missing ${path.relative(outputDirectory, source)}; did next build run?`)
  }

  renameSync(source, target)
  rmSync(path.join(outputDirectory, locale, "404"), { recursive: true, force: true })
  console.log(`Exported ${path.relative(outputDirectory, target)}`)
}

// The root 404.html (a missing path outside /en/ and /ar/) is the English
// page, which carries the Arabic message too. It replaces the bare one Next
// writes from app/not-found.tsx, with its folder copy.
copyFileSync(path.join(outputDirectory, "en", "404.html"), path.join(outputDirectory, "404.html"))
rmSync(path.join(outputDirectory, "404"), { recursive: true, force: true })
console.log("Exported 404.html (the English page)")
