import { describe, expect, test } from "bun:test"
import { readFileSync } from "node:fs"
import { spawnSync } from "node:child_process"
import path from "node:path"
import { PRIVATE_SKIP_MESSAGE, privateCheckout } from "./private-checkout.mjs"

const root = path.resolve(import.meta.dir, "../../..")
const privateRepo = privateCheckout(root)
if (privateRepo) console.log(`free-only-blocks-pages: ${PRIVATE_SKIP_MESSAGE}`)
const check = readFileSync(path.join(root, "scripts/check-free-only.mjs"), "utf8")

// The free-only check refuses every path the Pro blocks and templates used,
// apart from the Blocks and Templates sections' three switched page files.
describe("free-only check: the Blocks and Templates sections' own pages", () => {
  test("allows exactly the Install blocks page, the family page, the Pro template page, Mahaam's page, the templates page and Navbar's family page", () => {
    const set = /const PRO_SECTION_PAGES = new Set\(\[([\s\S]*?)\]\)/.exec(check)?.[1] ?? ""
    const entries = [...set.matchAll(/"([^"]+)"/g)].map((match) => match[1])
    expect(entries).toEqual([
      "apps/docs/app/[locale]/docs/blocks/install/page.pro.tsx",
      "apps/docs/app/[locale]/docs/blocks/[family]/page.gallery.tsx",
      "apps/docs/app/[locale]/docs/templates/[template]/page.pro.tsx",
      "apps/docs/app/[locale]/docs/templates/mahaam/page.free.tsx",
      "apps/docs/app/[locale]/docs/templates/page.free.tsx",
      "apps/docs/app/[locale]/docs/blocks/navbar/page.tsx",
    ])
  })

  test("still refuses the rest of docs/blocks, docs/templates and the old preview routes", () => {
    const rx = new RegExp(/const PRO_PATHS =\s*\n?\s*(\/.*\/)\n/.exec(check)[1].slice(1, -1))
    for (const file of [
      "apps/docs/app/[locale]/docs/blocks/hero/page.tsx",
      "apps/docs/app/[locale]/docs/blocks/[family]/page.tsx",
      "apps/docs/app/[locale]/docs/blocks/install/page.tsx",
      "apps/docs/app/[locale]/docs/templates/mahaam/page.tsx",
      "apps/docs/app/[locale]/docs/templates/[template]/page.tsx",
      "apps/docs/app/[locale]/docs/templates/mahaam/page.pro.tsx",
      "apps/docs/app/[locale]/templates-preview/mahaam/page.tsx",
      "apps/docs/app/[locale]/blocks-preview/[slug]/page.tsx",
      "apps/docs/components/blocks/block-components.tsx",
    ]) {
      expect(rx.test(file), file).toBe(true)
    }
    expect(check).toContain("const isProPath = (file) => PRO_PATHS.test(file) && !PRO_SECTION_PAGES.has(file)")
  })

  test.skipIf(privateRepo)("passes on this repository (skipped in the private checkout)", () => {
    const result = spawnSync("node", ["scripts/check-free-only.mjs"], { cwd: root, encoding: "utf8" })
    expect(result.status, result.stderr).toBe(0)
  })
})
