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

  it("needs no name for the private agent guide: it is asked for in the Pro namespace, and the bare name stays the free guide's", () => {
    // `add` sends every explicit Pro-namespace name to the private side's registry without asking this list
    // (commands/add.ts), and the private side's own test installs the private guide that way. A bare "agent-guide" is the
    // free guide, so listing it here would send that name to the private side (or print the Pro notice) instead.
    expect(isProName("agent-guide")).toBe(false)
    expect(isProName("agent-guide-pro")).toBe(false)
  })

  it("lists in free-blocks.json exactly the registry's blocks", () => {
    const items: { name: string; type: string }[] = JSON.parse(readFileSync(REGISTRY, "utf8")).items
    const list = JSON.parse(readFileSync(resolve(dirname(REGISTRY), "free-blocks.json"), "utf8")).items
    expect(list).toEqual(items.filter((item) => item.type === "registry:block").map((item) => item.name))
  })

  it("says it is a Pro block that needs a license, never coming soon, and links the plans", () => {
    expect(proNotice(["hero-split-image"])).toBe(
      `hero-split-image is a Fasla Pro block. Pro blocks are installed with a Fasla Pro license: see the plans at ${PRICING_URL}`,
    )
    expect(proNotice(["a", "b"])).toContain("a, b are Fasla Pro blocks.")
    expect(proNotice(["a"])).toContain(PRICING_URL)
    expect(proNotice(["a", "b"]).toLowerCase()).not.toContain("coming soon")
  })
})

describe("CLI help", () => {
  it("states the registry's component counts", async () => {
    const { createProgram } = await import("./program")
    const items: { categories: string[] }[] = JSON.parse(readFileSync(REGISTRY, "utf8")).items
    const effects = items.filter((item) => item.categories.includes("effects")).length
    const blocks = items.filter((item) => (item as { type?: string }).type === "registry:block").length
    // The Fasla logo and the social icons are brand assets, not components: 40 components, as the docs say.
    const brandAssets = items.filter((item) => ["fasla-logo", "social-icons"].includes((item as { name?: string }).name ?? "")).length
    const primitives = items.length - effects - blocks - brandAssets
    expect(brandAssets).toBe(2)
    expect(createProgram().description()).toBe(
      `CLI for installing the ${items.length} free Fasla UI items: ${primitives + effects} components (${primitives} UI primitives and ${effects} effects), the Fasla logo, the social icons and ${blocks} blocks`
    )
  })
})
