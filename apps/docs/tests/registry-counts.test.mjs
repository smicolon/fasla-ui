import { describe, expect, test } from "bun:test"
import { readFileSync } from "node:fs"
import path from "node:path"

const docsRoot = path.resolve(import.meta.dir, "..")
const registryPath = path.resolve(docsRoot, "../../packages/fasla-ui/registry.json")

describe("Registry-derived component counts", () => {
  test("match the source registry and cover every item once", async () => {
    const { registryCounts } = await import("../lib/registry")
    const registry = JSON.parse(readFileSync(registryPath, "utf8"))

    const components = registry.items.filter((item) => item.type !== "registry:block" && !["fasla-logo", "social-icons"].includes(item.name))
    expect(registryCounts.total).toBe(components.length)
    expect(registryCounts.primitives + registryCounts.effects).toBe(registryCounts.total)
    // 40 components: 33 UI primitives and 7 effects. The Fasla logo and the social icons are brand assets, not components.
    expect(registryCounts.total).toBe(40)
    expect(registryCounts.primitives).toBe(33)
    expect(registryCounts.effects).toBe(7)
    const blocks = registry.items.filter((item) => item.type === "registry:block").map((item) => item.name)
    const freeBlocks = JSON.parse(readFileSync(path.resolve(docsRoot, "../../packages/fasla-ui/free-blocks.json"), "utf8")).items
    expect(blocks).toEqual(freeBlocks)
  })

  test("the package description states the same counts", async () => {
    const { registryCounts } = await import("../lib/registry")
    const pkg = JSON.parse(readFileSync(path.resolve(docsRoot, "../../packages/fasla-ui/package.json"), "utf8"))
    expect(pkg.description).toContain(`${registryCounts.total} Arabic-first React components`)
    expect(pkg.description).toContain(`${registryCounts.primitives} UI primitives and ${registryCounts.effects} effects`)
  })

  test("are never hard-coded on the pages that state them", () => {
    for (const file of ["app/[locale]/(home)/page.tsx", "app/[locale]/docs/page.tsx"]) {
      const source = readFileSync(path.join(docsRoot, file), "utf8")
      expect(source).toContain("registryCounts")
      expect(source).not.toMatch(/count(?:=\{|: )\d+/)
    }
  })

  test("the docs introduction states the exact count and the free categories, with no blocks", () => {
    const page = readFileSync(path.join(docsRoot, "app/[locale]/docs/page.tsx"), "utf8")
    expect(page).toContain("primitives: registryCounts.primitives")
    expect(page).toContain("effects: registryCounts.effects")
    for (const lang of ["en", "ar"]) {
      const line = JSON.parse(readFileSync(path.join(docsRoot, `messages/${lang}.json`), "utf8")).docs.landing.features.components
      expect(line, lang).toContain("{count}")
      expect(line, lang).not.toContain("{count}+")
      expect(line, lang).toContain("{primitives}")
      expect(line, lang).toContain("{effects}")
      expect(line, lang).not.toMatch(/blocks|كتل/)
    }
  })
})

describe("The Introduction's component count and its cards", () => {
  test("the sentence says why the cards outnumber the components: Icon Button ships inside Button", async () => {
    const root = path.resolve(import.meta.dir, "..")
    for (const lang of ["en", "ar"]) {
      const text = JSON.parse(readFileSync(path.join(root, `messages/${lang}.json`), "utf8")).docs.landing.features.components
      expect(text).toContain("{count}")
      expect(text).toContain(lang === "en" ? "Icon Button is part of Button" : "زر الأيقونة جزء من الزر")
    }
    // Icon Button has a page and a card but no registry item of its own.
    const { componentRouteGroups } = await import("../lib/seo-routes")
    const { registryCounts } = await import("../lib/registry")
    const registry = JSON.parse(readFileSync(registryPath, "utf8"))
    expect(registry.items.some((item) => item.name === "icon-button")).toBe(false)
    const cards = componentRouteGroups.flatMap((group) => group.routes).length
    expect(cards).toBe(registryCounts.total + 1)
  })
})
