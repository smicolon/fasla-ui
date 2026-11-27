import { describe, expect, test } from "bun:test"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import path from "node:path"

const docsRoot = path.resolve(import.meta.dir, "..")
const read = (file) => readFileSync(path.join(docsRoot, file), "utf8")
const showcase = read("app/[locale]/(home)/_components/pro-showcase.tsx")
const rail = read("app/[locale]/(home)/_components/pro-template-rail.tsx")
const pictures = path.join(docsRoot, "public/landing/pro")

// The Fasla Pro showcase on the home page: pictures of the blocks and
// templates, never their code. Cards open their own page through landingLinks.
describe("Fasla Pro showcase", () => {
  test("sits after the components table, Blocks then Templates", () => {
    const page = read("app/[locale]/(home)/page.tsx")
    const order = ["<AtomsTable />", "<ProBlocksShowcase />", "<ProTemplatesShowcase />", "<ArabicWord />"].map((tag) => page.indexOf(tag))
    expect(order.every((at) => at > 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
  })

  // Every link goes through landingLinks (links.ts), which follows the launch
  // switch. Nothing links into /docs/ by a literal path.
  test("links only through landingLinks: Coming soon, or the Install blocks page via its switch", () => {
    for (const source of [showcase, rail]) {
      expect(source.match(/href=\{landingLinks\.(blocks|templates)\(locale\)\}/g)?.length ?? 0).toBeGreaterThan(0)
      expect(source).not.toMatch(/href=\{?["`'][^"`']*\/docs\//)
      expect(source).not.toContain("/docs/blocks")
      expect(source).not.toContain("/docs/templates")
    }
  })

  test("draws pictures, and imports no block or template code", () => {
    for (const source of [showcase, rail]) {
      expect(source).not.toMatch(/@fasla-ui\/blocks|registry\/(blocks|templates)|block-library|blocks-data|templates-carousel|scaled-preview/)
    }
  })

  test("has a picture for every card in both languages and both themes", () => {
    const families = [...showcase.matchAll(/\["[a-z]+", "([a-z]+)", \d+, \d+\]/g)].map((m) => m[1])
    const templates = [...rail.matchAll(/\["[a-z]+", \d+\]/g)].length
    expect(families).toHaveLength(16)
    expect(templates).toBe(6)
    const expected = []
    for (const locale of ["en", "ar"]) {
      for (const theme of ["light", "dark"]) {
        for (const family of families) expected.push(`blocks-${family}-${locale}-${theme}.webp`)
        for (let i = 1; i <= templates; i++) expected.push(`templates-${String(i).padStart(2, "0")}-${locale}-${theme}.webp`)
      }
    }
    expect(expected.filter((file) => !existsSync(path.join(pictures, file)))).toEqual([])
    expect(readdirSync(pictures).sort()).toEqual(expected.sort())
  })
})

const { CARD_FAMILY_PAGES, CARD_SOON_PAGES, landingLinks, templatePagePath } = await import("../app/[locale]/(home)/_components/links.ts")
const { FIGMA_FAMILIES, GALLERY_FAMILIES, GALLERY_TEMPLATES } = await import("../lib/pro-gallery.ts")

describe("Pro showcase: each block card opens its own page", () => {
  const cards = [...showcase.matchAll(/\["([a-z]+)", "[a-z]+", \d+, \d+\]/g)].map((m) => m[1])

  test("every card is either a family card or one of the five with its own Coming soon page", () => {
    expect(cards).toHaveLength(16)
    const family = Object.keys(CARD_FAMILY_PAGES)
    const soon = Object.keys(CARD_SOON_PAGES)
    expect(family).toHaveLength(11)
    expect([...family, ...soon].sort()).toEqual([...cards].sort())
    expect(family.filter((key) => soon.includes(key))).toEqual([])
  })

  test("a family card names a real family page: with code (live gallery) or Figma only (Coming soon)", () => {
    const pages = new Set([...GALLERY_FAMILIES, ...FIGMA_FAMILIES].map((family) => family.path))
    for (const [key, page] of Object.entries(CARD_FAMILY_PAGES)) expect(pages.has(page), key).toBe(true)
    expect(CARD_FAMILY_PAGES.price).toBe("/docs/blocks/billing-payments/")
  })

  test("a template card names its template's page", () => {
    const keys = [...rail.matchAll(/\["([a-z]+)", \d+\]/g)].map((m) => m[1])
    const pages = new Set(GALLERY_TEMPLATES.map((template) => template.path))
    expect(keys.map(templatePagePath).every((page) => pages.has(page))).toBe(true)
    expect(rail).toContain("href={landingLinks.proPage(locale, templatePagePath(key))}")
    expect(rail).toContain("<Link href={landingLinks.templates(locale)}>{t(\"all\")}</Link>")
  })

  test("a card's page link follows the launch switch: the page when on, Coming soon when off", () => {
    expect(showcase).toContain("landingLinks.proPage(locale, CARD_FAMILY_PAGES[")
    const on = process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1"
    expect(landingLinks.proPage("ar", "/docs/blocks/faq/")).toBe(on ? "/ar/docs/blocks/faq/" : "/ar/coming-soon/")
  })
})

describe("Pro showcase: the five cards with no block family", () => {
  test("each links to its own Coming soon page", async () => {
    const { CARD_SOON_PAGES, landingLinks } = await import("../app/[locale]/(home)/_components/links.ts")
    expect(CARD_SOON_PAGES).toEqual({ dash: "dashboard", chat: "messages", ai: "ai-assistant", cal: "date-pickers", toast: "notifications" })
    expect(landingLinks.comingSoonItem("ar", "messages")).toBe("/ar/coming-soon/messages/")
    const showcase = readFileSync(path.join(import.meta.dir, "../app/[locale]/(home)/_components/pro-showcase.tsx"), "utf8")
    expect(showcase).toContain("href={cardHref(key, locale)}")
    expect(showcase).toContain(": landingLinks.blocks(locale)")
    const page = readFileSync(path.join(import.meta.dir, "../app/[locale]/(home)/coming-soon/[item]/page.tsx"), "utf8")
    expect(page).toContain("Object.values(CARD_SOON_PAGES).map((item) => ({ item }))")
    expect(page).toContain("robots: { index: false, follow: true }")
  })

  test("their names and the page's line exist in both languages", () => {
    for (const locale of ["en", "ar"]) {
      const landing = JSON.parse(readFileSync(path.join(import.meta.dir, `../messages/${locale}.json`), "utf8")).landing
      for (const key of ["dash", "chat", "ai", "cal", "toast"]) expect(typeof landing.blocks.families[key], `${locale} ${key}`).toBe("string")
      expect(landing.soon.itemMeta).toContain("{name}")
      expect(typeof landing.soon.itemLede).toBe("string")
    }
  })

  test("the Order summary card carries the approved Arabic family name", () => {
    const ar = JSON.parse(readFileSync(path.join(import.meta.dir, "../messages/ar.json"), "utf8")).landing.blocks.families
    expect(ar.order).toBe("ملخّص الطلب وتتبّعه")
  })
})

// Nothing on the home page promises what does not exist yet: no block count on
// a card with no block code, no "templates" in the plans or the FAQ while no
// template is out, and the template rail says they are on their way.
describe("Pro showcase: no promise of blocks or templates that do not exist", () => {
  const counts = Object.fromEntries([...showcase.matchAll(/\["([a-z]+)", "[a-z]+", (\d+), \d+\]/g)].map((m) => [m[1], Number(m[2])]))

  test("only the cards with block code carry a count, the number of their Types", () => {
    expect(counts).toEqual({
      hero: 29, feat: 27, gallery: 22, ban: 0, auth: 26, price: 0, checkout: 0, order: 0,
      dash: 0, prod: 0, chat: 0, ai: 0, faq: 26, err: 28, cal: 0, toast: 0,
    })
    expect(showcase).toContain('t.rich("countFree", {')
    expect(showcase).toContain(': t.rich("count", { count, num: String(count), n: ltr })')
  })

  test("a card with free Types says how many: 29 blocks · 6 free, without a number on the plans", async () => {
    const { freeCount } = await import("../lib/free-blocks")
    expect(["hero", "features", "gallery", "authentications", "faq", "error-state"].map(freeCount)).toEqual([6, 3, 3, 7, 5, 4])
    const en = JSON.parse(readFileSync(path.join(docsRoot, "messages/en.json"), "utf8")).landing
    expect(en.blocks.countFree).toBe("{count, plural, one {{num} block} other {{num} blocks}} · {freeNum} free")
    for (const line of [...en.pricing.os.features, ...en.pricing.pro.features]) expect(line).not.toMatch(/\d+ (free|Pro|premium) block/i)
  })

  test("the plans and the FAQ do not promise templates; the rail says they are on their way", () => {
    for (const [locale, word] of [["en", /templates/i], ["ar", /قوالب|القوالب/]]) {
      const landing = JSON.parse(readFileSync(path.join(docsRoot, `messages/${locale}.json`), "utf8")).landing
      const plans = [landing.pricing.lede, ...["os", "pro", "team"].flatMap((plan) => landing.pricing[plan].features)]
      expect(plans.filter((line) => word.test(line)), locale).toEqual([])
      expect(landing.faq.items.filter((item) => word.test(item.q) || word.test(item.a)), locale).toEqual([])
    }
    const en = JSON.parse(readFileSync(path.join(docsRoot, "messages/en.json"), "utf8")).landing.templates
    const ar = JSON.parse(readFileSync(path.join(docsRoot, "messages/ar.json"), "utf8")).landing.templates
    expect(en.title).toBe("Templates, on their way.")
    expect(ar.title).toBe("قوالب في الطريق.")
  })
})

// Fasla delivers no Figma file: the home page promises none. Left on purpose:
// the footer's sentence about the Figma library, the "Figma" label of the
// parity panel, and the component pages' "as in Figma" design references.
describe("Home page: no promise of a Figma file", () => {
  test("no landing text names Figma, except the footer credits", () => {
    for (const locale of ["en", "ar"]) {
      const landing = JSON.parse(readFileSync(path.join(docsRoot, `messages/${locale}.json`), "utf8")).landing
      const hits = []
      const walk = (value, at) => {
        if (typeof value === "string") {
          if (/figma|فيجما|فيغما/i.test(value)) hits.push(at)
        } else if (value && typeof value === "object") for (const [key, child] of Object.entries(value)) walk(child, `${at}.${key}`)
      }
      walk(landing, "landing")
      expect(hits, locale).toEqual(["landing.footer.credits"])
    }
  })

  test("the open-source plan strikes through nothing: it has free blocks, the Pro plan every Pro block", () => {
    const pricing = read("app/[locale]/(home)/_components/pricing-section.tsx")
    expect(pricing).toContain("const MISSING: Record<string, number[]> = { os: [], pro: [], team: [] }")
    const en = JSON.parse(readFileSync(path.join(docsRoot, "messages/en.json"), "utf8")).landing
    expect(en.pricing.os.features[5]).toBe("Free blocks to start")
    expect(en.pricing.pro.features[3]).toBe("Every Pro block")
    expect(en.pricing.os.features).toHaveLength(6)
    expect(en.faq.items).toHaveLength(7)
  })
})
