import { readFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { describe, expect, it } from "vitest"
import { PRICING_URL, isProName, proNotice } from "./pro"

const REGISTRY = resolve(dirname(fileURLToPath(import.meta.url)), "../../registry.json")
const freeNames: string[] = JSON.parse(readFileSync(REGISTRY, "utf8")).items.map((item: { name: string }) => item.name)

describe("Fasla Pro names", () => {
  it("never claims a free item", () => {
    expect(freeNames).toHaveLength(143)
    expect(freeNames.filter(isProName)).toEqual([])
  })

  it("knows a family Type, a family's shared parts and a former application block", () => {
    for (const name of ["hero-split-image", "faq-dark-panel", "video-call", "data-table"]) {
      expect(isProName(name), name).toBe(true)
    }
    for (const name of ["button", "card", "sidebar", "buton", "heroic", "hero-framed-full-bleed", "navbar", "navbar-rounded", "footer", "mahaam"]) {
      expect(isProName(name), name).toBe(false)
    }
  })

  it("lists in free-blocks.json exactly the registry's blocks", () => {
    const items: { name: string; type: string }[] = JSON.parse(readFileSync(REGISTRY, "utf8")).items
    const list = JSON.parse(readFileSync(resolve(dirname(REGISTRY), "free-blocks.json"), "utf8")).items
    expect(list).toEqual(items.filter((item) => item.type === "registry:block").map((item) => item.name))
  })

  it("says coming soon and links the pricing", () => {
    expect(proNotice(["hero-split-image"])).toContain("hero-split-image is part of Fasla Pro, coming soon.")
    expect(proNotice(["a", "b"])).toContain("a, b are part of Fasla Pro")
    expect(proNotice(["a"])).toContain(PRICING_URL)
  })
})

describe("CLI help", () => {
  it("states the registry's component counts", async () => {
    const { createProgram } = await import("./program")
    const items: { categories: string[] }[] = JSON.parse(readFileSync(REGISTRY, "utf8")).items
    const effects = items.filter((item) => item.categories.includes("effects")).length
    const blocks = items.filter((item) => (item as { type?: string }).type === "registry:block").length
    expect(createProgram().description()).toBe(
      `CLI for installing the ${items.length} free Fasla UI items: ${items.length - effects - blocks} UI primitives, ${effects} effects and ${blocks} blocks`
    )
  })
})
