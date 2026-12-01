import { describe, expect, test } from "bun:test"
import { spawnSync } from "node:child_process"
import { existsSync, readFileSync } from "node:fs"
import path from "node:path"

const docsRoot = path.resolve(import.meta.dir, "..")
const read = (file) => readFileSync(path.join(docsRoot, file), "utf8")
const pkg = path.resolve(docsRoot, "../../packages/fasla-ui")

function withSwitches(free, pro, code) {
  const env = { ...process.env, NODE_ENV: "production" }
  delete env.NEXT_PUBLIC_FREE_BLOCKS
  delete env.NEXT_PUBLIC_PRO_INSTALL_PAGE
  if (free !== undefined) env.NEXT_PUBLIC_FREE_BLOCKS = free
  if (pro !== undefined) env.NEXT_PUBLIC_PRO_INSTALL_PAGE = pro
  const result = spawnSync("bun", ["-e", code], { cwd: docsRoot, env, encoding: "utf8" })
  if (result.status !== 0) throw new Error(result.stderr)
  return JSON.parse(result.stdout.trim().split("\n").at(-1))
}

const ROUTES = `
  const { routes, freeRoutes, templatesRoutes } = await import("./lib/seo-routes.ts")
  const { default: sitemap } = await import("./app/sitemap.ts")
  console.log(JSON.stringify({
    routes: routes.map((r) => r.path),
    free: freeRoutes.map((r) => ({ path: r.path, h1: r.h1, ar: r.ar.h1 })),
    templates: templatesRoutes.map((r) => r.path),
    sitemap: sitemap().map((e) => e.url),
  }))
`

describe("Free blocks: the list", () => {
  test("is the free registry's blocks: every free Type by family and number, with Mahaam", async () => {
    const { FREE_FAMILIES, FREE_TYPES, FREE_TEMPLATE } = await import("../lib/free-blocks.ts")
    const list = JSON.parse(readFileSync(path.join(pkg, "free-blocks.json"), "utf8")).items
    const registry = JSON.parse(readFileSync(path.join(pkg, "registry.json"), "utf8")).items
    const shared = new Set(FREE_FAMILIES.map((family) => family.key))
    const types = list.filter((name) => !shared.has(name) && registry.find((item) => item.name === name).categories[0] !== "template")
    expect(FREE_TYPES.map((type) => type.slug).sort()).toEqual(types.sort())
    expect(FREE_TYPES).toHaveLength(78)
    expect(FREE_FAMILIES).toHaveLength(17)
    expect(list).toContain(FREE_TEMPLATE.slug)
    for (const type of FREE_TYPES) {
      expect(type.slug.startsWith(type.family === "authentications" ? "auth-" : `${type.family}-`), type.slug).toBe(true)
      expect(type.name.en && type.name.ar, type.slug).toBeTruthy()
    }
  })

  test("keeps each Type's number in its family, as Figma and the preview host number it", async () => {
    const { freeType } = await import("../lib/free-blocks.ts")
    expect(freeType("hero", 6)?.slug).toBe("hero-framed-full-bleed")
    expect(freeType("faq", 2)?.slug).toBe("faq-split-sticky")
    expect(freeType("hero", 1)).toBeUndefined()
  })

  test("installs with the Fasla CLI, no token", async () => {
    const { freeInstallCommand } = await import("../lib/free-blocks.ts")
    expect(freeInstallCommand("hero-framed-full-bleed")).toBe("npx @smicolon/fasla-ui@latest add hero-framed-full-bleed")
    expect(read("components/install-command.tsx")).toContain("npx @smicolon/fasla-ui@latest add ${name}")
  })
})

describe("Free blocks: the switch", () => {
  test("is its own page extension and its own variable, on in next dev", () => {
    const config = read("next.config.mjs")
    expect(config).toContain('...(freeBlocksEnabled(phase) ? ["free.tsx"] : []),')
    expect(config).toContain('NEXT_PUBLIC_FREE_BLOCKS: freeBlocksEnabled(phase) ? "1" : "0",')
    expect(config).toContain('env.NEXT_PUBLIC_FREE_BLOCKS === "1" || phase === PHASE_DEVELOPMENT_SERVER')
  })

  test("off: no Free blocks page and no Mahaam page in the routes or the sitemap", () => {
    for (const value of [undefined, "", "0", "true"]) {
      const out = withSwitches(value, undefined, ROUTES)
      expect(out.free).toEqual([])
      expect(out.routes).not.toContain("/docs/free-blocks/")
      expect(out.routes).not.toContain("/docs/templates/mahaam/")
      expect(out.sitemap.filter((url) => url.includes("free-blocks") || url.includes("/templates/"))).toEqual([])
    }
  })

  test("on: the Free blocks page and Mahaam's, in both languages, with the Pro switch off", () => {
    const out = withSwitches("1", undefined, ROUTES)
    expect(out.free).toEqual([{ path: "/docs/free-blocks/", h1: "Free blocks", ar: "الكتل المجانية" }])
    // The templates page (every template) and Mahaam's.
    expect(out.templates).toEqual(["/docs/templates/", "/docs/templates/mahaam/"])
    // Round 7: the Free blocks page is built (its route is in the catalogue) but out of the sitemap and linked from nowhere.
    expect(out.routes).toContain("/docs/free-blocks/")
    expect(out.sitemap.filter((url) => url.includes("/docs/free-blocks/"))).toEqual([])
    expect(out.sitemap).toContain("https://fasla.smicolon.com/ar/docs/templates/mahaam/")
    expect(out.sitemap).toContain("https://fasla.smicolon.com/ar/docs/templates/")
    // The family pages of the families with free Types (all but Video Call), Navbar included, free Types only; no Install blocks page.
    const families = out.routes.filter((route) => route.startsWith("/docs/blocks/"))
    expect(families).toHaveLength(17)
    expect(families[0]).toBe("/docs/blocks/navbar/")
    expect(families).not.toContain("/docs/blocks/install/")
    expect(families).not.toContain("/docs/blocks/video-call/")
    expect(families).toContain("/docs/blocks/hero/")
  })

  test("with both on, the Pro template pages leave Mahaam to its own page", () => {
    const out = withSwitches("1", "1", ROUTES)
    expect(out.templates.filter((route) => route === "/docs/templates/mahaam/")).toHaveLength(1)
    expect(read("app/[locale]/docs/templates/[template]/page.pro.tsx")).toContain("GALLERY_TEMPLATES.filter((template) => !template.free)")
  })
})

describe("Free blocks: the page and the sidebar", () => {
  test("with the Pro switch the sidebar puts Navbar right after Install blocks, and no Free blocks item", () => {
    const sidebar = read("components/docs-sidebar.tsx")
    expect(sidebar).toContain("const at = links.findIndex((route) => route.path === PRO_INSTALL_PATH) + 1")
    expect(sidebar).toContain("const navbar = freeFamilyPageRoutes.filter((route) => route.path === NAVBAR_PATH)")
    expect(sidebar).toContain("return [...links.slice(0, at), ...navbar, ...links.slice(at)]")
  })

  // Round 7: nothing links to the Free blocks page until the Pro blocks are out.
  test("no source links to the Free blocks page; it stays out of the sitemap with both switches too", () => {
    const sources = ["components/site-header.tsx", "components/docs-sidebar.tsx", "app/[locale]/(home)/_components/links.ts", "app/[locale]/(home)/_components/landing-nav.tsx", "app/[locale]/(home)/_components/landing-footer.tsx", "app/[locale]/(home)/_components/pro-showcase.tsx", "components/block-family-page.tsx", "components/pro-gallery.tsx", "lib/pro-install-page.ts"]
    for (const file of sources) {
      expect(read(file), file).not.toContain("/docs/free-blocks/")
      expect(read(file), file).not.toContain("FREE_BLOCKS_PATH")
    }
    const both = withSwitches("1", "1", ROUTES)
    expect(both.sitemap.filter((url) => url.includes("/docs/free-blocks/"))).toEqual([])
  })

  test("with both switches the five placeholder template pages stay out of the sitemap", () => {
    const out = withSwitches("1", "1", ROUTES)
    for (const key of ["rihla", "qahwahouse", "sanad", "dar", "majalla"]) {
      expect(out.routes).toContain(`/docs/templates/${key}/`)
      expect(out.sitemap.filter((url) => url.includes(`/docs/templates/${key}/`)), key).toEqual([])
    }
    expect(out.sitemap).toContain("https://fasla.smicolon.com/en/docs/templates/mahaam/")
    expect(out.sitemap).toContain("https://fasla.smicolon.com/en/docs/blocks/navbar/")
  })

  test("the page has line tabs (All, then one per family) in one row that scrolls sideways, lazy frames, and only the families in its table of contents", () => {
    const gallery = read("components/pro-gallery.tsx")
    expect(read("app/[locale]/docs/free-blocks/page.free.tsx")).toContain("<FreeGallery")
    expect(gallery).toContain('<TabsList variant="bordered" aria-label={filter.label}>')
    expect(gallery).toContain('[{ key: "all", label: filter.all }, ...families.map(')
    expect(gallery).toContain('<div ref={rowRef} className="scrollbar-hide -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">')
    expect(gallery).toContain('row.addEventListener("wheel", onWheel, { passive: false })')
    expect(gallery).toContain('<div data-toc-ignore className="space-y-6">')
    expect(gallery).toContain('loading="lazy"')
  })

  test("Mahaam's page is free: its Free label, preview, code and install command", () => {
    const page = read("app/[locale]/docs/templates/mahaam/page.free.tsx")
    expect(page).toContain('<GalleryHeading name={name} freeBadge={g("free.badge")} />')
    expect(page).toContain("<FreeTemplate")
  })

  test("speaks Arabic on /ar: every Free blocks string is in both catalogues", () => {
    for (const locale of ["en", "ar"]) {
      const docs = JSON.parse(read(`messages/${locale}.json`)).docs
      expect(Object.keys(docs.freeBlocks).sort()).toEqual(["all", "count", "filterLabel", "lead"])
      expect(Object.keys(docs.blocksGallery.free).sort()).toEqual(["badge", "code", "codeFailed", "codeLoading", "preview", "previewUnavailable", "show", "template"])
    }
    expect(JSON.parse(read("messages/ar.json")).docs.blocksGallery.free.badge).toBe("مجاني")
  })
})

describe("Free blocks: the tabs, the On this page list and the hash stay on one family", () => {
  const keys = ["navbar", "hero", "footer", "about"]

  test("a hash opens its family's tab; no hash, or an unknown one, opens All", async () => {
    const { familyFromHash, hashFor } = await import("../lib/free-blocks.ts")
    expect(familyFromHash("#footer", keys)).toBe("footer")
    expect(familyFromHash("", keys)).toBe("all")
    expect(familyFromHash("#nothing", keys)).toBe("all")
    expect(hashFor("footer")).toBe("#footer")
    expect(hashFor("all")).toBe("")
  })

  test("with All, the family in view is the last heading past the header; none above the first; the last at the bottom", async () => {
    const { familyInView } = await import("../lib/free-blocks.ts")
    const tops = (...values) => keys.map((key, i) => ({ key, top: values[i] }))
    expect(familyInView(tops(300, 900, 1600, 2400), 104, false)).toBeNull()
    expect(familyInView(tops(-500, 80, 700, 1400), 104, false)).toBe("hero")
    expect(familyInView(tops(-2000, -1400, -300, 600), 104, false)).toBe("footer")
    expect(familyInView(tops(-2000, -1400, -300, 600), 104, true)).toBe("about")
  })

  test("the underlined tab and the highlighted list item are the same family", async () => {
    const { underlinedTab, highlightedFamily } = await import("../lib/free-blocks.ts")
    // A chosen family: both on it.
    expect(underlinedTab("footer", null)).toBe("footer")
    expect(highlightedFamily("footer", null, "navbar")).toBe("footer")
    // All, scrolled to Hero: both on Hero.
    expect(underlinedTab("all", "hero")).toBe("hero")
    expect(highlightedFamily("all", "hero", "navbar")).toBe("hero")
    // All, at the top: the tab on All, the list on the first family.
    expect(underlinedTab("all", null)).toBe("all")
    expect(highlightedFamily("all", null, "navbar")).toBe("navbar")
  })

  test("the page drives the list through one store, and hands it back when it leaves", async () => {
    const { setTocActive, subscribeTocActive, tocActive } = await import("../lib/toc-sync.ts")
    const seen = []
    const stop = subscribeTocActive((id) => seen.push(id))
    setTocActive("footer")
    setTocActive("footer")
    setTocActive("hero")
    setTocActive(undefined)
    stop()
    setTocActive("about")
    expect(seen).toEqual(["footer", "hero", undefined])
    expect(tocActive()).toBe("about")
    setTocActive(undefined)
  })

  test("the list follows the page when driven, and its links write the hash the tabs read", () => {
    const toc = read("components/docs-toc.tsx")
    expect(toc).toContain("const driven = tocActive()")
    expect(toc).toContain("const unsubscribe = subscribeTocActive(update)")
    expect(toc).toContain("href={`#${item.id}`}")
    const gallery = read("components/pro-gallery.tsx")
    expect(gallery).toContain('window.addEventListener("hashchange", fromHash)')
    expect(gallery).toContain("setTocActive(highlightedFamily(shown, inView, keys[0] ?? \"\"))")
    expect(gallery).toContain("React.useEffect(() => () => setTocActive(undefined), [])")
    expect(gallery).toContain('window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}${hashFor(value)}`)')
    // The family heading's id is the family key, the hash and the list's link.
    expect(gallery).toContain('<h2 id={family.key} className="scroll-mt-24 text-2xl font-semibold">')
    // Every family stays in the page, hidden when another is chosen.
    expect(gallery).toContain('hidden={shown !== "all" && shown !== family.key}')
    expect(gallery).toContain('<Tabs value={tab} onValueChange={(value) => choose(String(value))}>')
  })
})

describe("Free blocks: the Pro family pages' search description", () => {
  test("a family with free Types says some are free; Video Call, with none, stays all Pro", () => {
    const out = withSwitches("1", "1", `
      const { routes } = await import("./lib/seo-routes.ts")
      const pick = (path) => { const r = routes.find((x) => x.path === path); return [r.description, r.ar.description] }
      console.log(JSON.stringify({ hero: pick("/docs/blocks/hero/"), videoCall: pick("/docs/blocks/video-call/") }))
    `)
    expect(out.hero[0]).toEndWith("at desktop, tablet and phone width. Some are free; the others are part of Fasla Pro.")
    expect(out.hero[1]).toEndWith("على سطح المكتب والجهاز اللوحي والهاتف. بعضها مجاني، والباقي جزء من فاصلة Pro.")
    expect(out.videoCall[0]).toEndWith("at desktop, tablet and phone width. Part of Fasla Pro.")
    expect(out.videoCall[1]).toEndWith("على سطح المكتب والجهاز اللوحي والهاتف. جزء من فاصلة Pro.")
  })
})

// Her decision of 2026-11-30: "See all templates" opens the page that already
// collected the templates (branch feat/template-mahaam, 2026-11-09), brought
// back with the five on their way.
describe("Templates page", () => {
  const page = read("app/[locale]/docs/templates/page.free.tsx")

  // Round 6 (her pick, 2026-11-30): version 5 of 6 November (8998ad82), reused as it was.
  test("the Mahaam card is the 6 November card: tags, title, description, View template, two large pictures", async () => {
    const { GALLERY_TEMPLATES } = await import("../lib/pro-gallery.ts")
    expect(GALLERY_TEMPLATES).toHaveLength(6)
    expect(page).toContain("<div data-docs-wide className=\"space-y-8\">")
    expect(page).toContain('{ key: "hero", src: "/landing/templates/mahaam-hero.webp" }')
    expect(page).toContain('{ key: "features", src: "/landing/templates/mahaam-features.webp" }')
    expect(page).toContain('className="aspect-[3/2] w-full rounded-lg border bg-muted object-cover"')
    expect(page).toContain("<Link href={`/${locale}/docs/templates/mahaam/`}>")
    for (const file of ["mahaam-hero.webp", "mahaam-features.webp"]) expect(existsSync(path.join(docsRoot, "public/landing/templates", file)), file).toBe(true)
    expect(read("app/[locale]/docs/layout.tsx")).toContain("<div data-docs-grid ")
    expect(read("app/globals.css")).toContain("[data-docs-grid]:has([data-docs-wide])")
  })

  test("only Mahaam: no card for the five on their way (their pages stay unlinked)", () => {
    expect(page).not.toContain("coming-soon")
    expect(page).not.toContain("!template.free")
    expect(page.match(/<h2 /g)).toHaveLength(1)
  })

  test("has its text in both languages", () => {
    const en = JSON.parse(read("messages/en.json")).docs.templates
    const ar = JSON.parse(read("messages/ar.json")).docs.templates
    expect(Object.keys(ar).sort()).toEqual(Object.keys(en).sort())
    expect(en.title).toBe("Templates")
    expect(ar.title).toBe("القوالب")
    expect(en.lead).toBe("Whole pages built from Fasla blocks and components, in English and Arabic, at three breakpoints.")
    expect(en).not.toHaveProperty("soon")
    expect(en.mahaam.thumbs.hero).toBeString()
  })
})

// Her decision of 2026-11-30 (round 3): Navbar is a family page like the
// others, all 17 Types free, built whenever the Free blocks switch is on;
// Coming soon with it off.
describe("Navbar's family page", () => {
  const page = read("app/[locale]/docs/blocks/navbar/page.tsx")

  test("is the shared family page with the switch on, and Coming soon with it off", () => {
    expect(page).toContain('if (process.env.NEXT_PUBLIC_FREE_BLOCKS === "1") return <BlockFamilyPage locale={locale} family="navbar" />')
    expect(page).toContain("<meta httpEquiv=\"refresh\" content={`0;url=/${locale}/coming-soon/`} />")
    expect(page).not.toContain("#navbar")
  })

  test("shows all of Navbar's Types, every one free, in both switch states", async () => {
    const { FREE_FAMILIES } = await import("../lib/free-blocks.ts")
    expect(FREE_FAMILIES.find((family) => family.key === "navbar")?.types).toHaveLength(17)
    expect(read("components/block-family-page.tsx")).toContain('if (free && (!withCode || process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE !== "1")) {')
    const both = withSwitches("1", "1", ROUTES)
    expect(both.routes).toContain("/docs/blocks/navbar/")
    const off = withSwitches(undefined, "1", ROUTES)
    expect(off.routes).not.toContain("/docs/blocks/navbar/")
  })

  test("Navbar is not a Pro gallery family", async () => {
    const { GALLERY_FAMILIES, FIGMA_FAMILIES } = await import("../lib/pro-gallery.ts")
    expect([...GALLERY_FAMILIES, ...FIGMA_FAMILIES].some((family) => family.path === "/docs/blocks/navbar/")).toBe(false)
  })
})
