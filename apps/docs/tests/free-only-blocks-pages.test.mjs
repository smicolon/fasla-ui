import { describe, expect, test } from "bun:test"
import { readFileSync } from "node:fs"
import { spawnSync } from "node:child_process"
import path from "node:path"

const root = path.resolve(import.meta.dir, "../../..")
const check = readFileSync(path.join(root, "scripts/check-free-only.mjs"), "utf8")

// The free-only check refuses every path the Pro blocks used, apart from the
// Blocks section's two switched page files.
describe("free-only check: the Blocks section's own pages", () => {
  test("allows exactly the Install blocks page and the gallery page", () => {
    const set = /const BLOCKS_SECTION_PAGES = new Set\(\[([\s\S]*?)\]\)/.exec(check)?.[1] ?? ""
    const entries = [...set.matchAll(/"([^"]+)"/g)].map((match) => match[1])
    expect(entries).toEqual([
      "apps/docs/app/[locale]/docs/blocks/install/page.pro.tsx",
      "apps/docs/app/[locale]/docs/blocks/[family]/page.pro.tsx",
    ])
  })

  test("still refuses the rest of docs/blocks, docs/templates and the old preview routes", () => {
    const rx = new RegExp(/const PRO_PATHS =\s*\n?\s*(\/.*\/)\n/.exec(check)[1].slice(1, -1))
    for (const file of [
      "apps/docs/app/[locale]/docs/blocks/navbar/page.tsx",
      "apps/docs/app/[locale]/docs/blocks/[family]/page.tsx",
      "apps/docs/app/[locale]/docs/blocks/install/page.tsx",
      "apps/docs/app/[locale]/docs/templates/mahaam/page.tsx",
      "apps/docs/app/[locale]/blocks-preview/[slug]/page.tsx",
      "apps/docs/components/blocks/block-components.tsx",
    ]) {
      expect(rx.test(file), file).toBe(true)
    }
    expect(check).toContain("const isProPath = (file) => PRO_PATHS.test(file) && !BLOCKS_SECTION_PAGES.has(file)")
  })

  test("passes on this repository", () => {
    const result = spawnSync("node", ["scripts/check-free-only.mjs"], { cwd: root, encoding: "utf8" })
    expect(result.status, result.stderr).toBe(0)
  })
})
