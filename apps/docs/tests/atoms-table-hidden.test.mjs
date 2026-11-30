import { describe, expect, test } from "bun:test"
import { readFileSync } from "node:fs"
import path from "node:path"

const docsRoot = path.resolve(import.meta.dir, "..")
const source = readFileSync(path.join(docsRoot, "app/[locale]/(home)/_components/atoms-table.tsx"), "utf8")
const registry = JSON.parse(readFileSync(path.join(docsRoot, "../../packages/fasla-ui/registry.json"), "utf8"))

/** The slugs the table hides: the registry's brand assets, not components (lib/registry.ts NOT_COMPONENTS). */
const { NOT_COMPONENTS } = await import("../lib/registry")
const hidden = [...NOT_COMPONENTS]

// The home page's components table hides the two registry items that have no
// docs page, so it shows no name that leads nowhere. Display only.
describe("Home page components table", () => {
  test("hides exactly Fasla Logo and Social Icons", () => {
    expect([...hidden].sort()).toEqual(["fasla-logo", "social-icons"])
    expect(source).toContain("atoms.filter((atom) => !hiddenAtoms.has(atom.slug)).map(")
    expect(source).toContain("export const hiddenAtoms = NOT_COMPONENTS")
  })

  test("hides only items without a docs page, and shows every item that has one", async () => {
    const { atoms } = await import("../lib/atoms")
    for (const slug of hidden) {
      const atom = atoms.find((candidate) => candidate.slug === slug)
      expect(atom, slug).toBeDefined()
      expect(atom.path, `${slug} now has a docs page: show it again`).toBeNull()
    }
    const shown = atoms.filter((atom) => !hidden.includes(atom.slug))
    expect(shown.every((atom) => atom.path !== null)).toBe(true)
    expect(shown.length).toBe(atoms.length - 2)
  })

  // Round 9: the title counts the components only (40), the same number as the cards, the plan card and the docs.
  test("keeps both items in the registry, and the title's count leaves them out", async () => {
    const { atomCounts } = await import("../lib/atoms")
    for (const slug of hidden) expect(registry.items.some((item) => item.name === slug), slug).toBe(true)
    expect(atomCounts.total).toBe(registry.items.filter((item) => item.type !== "registry:block").length - 2)
    expect(atomCounts.total).toBe(40)
    expect(source).toContain('t("title", { count: atomCounts.total, n: fmt.format(atomCounts.total) })')
  })
})
