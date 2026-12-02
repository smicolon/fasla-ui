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

  test("the templates rail starts with Mahaam, then the other five in their order", () => {
    const keys = [...rail.matchAll(/\["([a-z]+)", \d+\]/g)].map((m) => m[1])
    expect(keys).toEqual(["mahaam", "rihla", "qahwahouse", "sanad", "dar", "majalla"])
  })

  test("has a picture for every card in both languages and both themes", () => {
    const families = [...showcase.matchAll(/\["[a-z]+", "([a-z]+)", \d+, \d+\]/g)].map((m) => m[1])
    const templates = [...rail.matchAll(/\["[a-z]+", \d+\]/g)].length
    expect(families).toHaveLength(28)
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

const { CARD_FAMILY_PAGES, CARD_FIGMA_PAGES, CARD_PRO_ONLY_PAGES, CARD_SOON_ITEMS, CARD_SOON_PAGES, cardLink, landingLinks, templateCardLink } = await import(
  "../app/[locale]/(home)/_components/links.ts"
)
const { FIGMA_FAMILIES, FREE_FAMILY_PAGES, FREE_GALLERY_FAMILIES, GALLERY_FAMILIES, GALLERY_TEMPLATES } = await import("../lib/pro-gallery.ts")

// Her decisions of 2026-11-30: a family card opens its own family page, which
// the Free blocks switch alone already builds (free Types only); a card with no
// code opens its own Coming soon page; with both switches off, Coming soon.
const OFF = { free: false, pro: false }
const FREE = { free: true, pro: false }
const BOTH = { free: true, pro: true }

describe("Pro showcase: each block card opens its own page", () => {
  const cards = [...showcase.matchAll(/\["([a-z]+)", "[a-z]+", \d+, \d+\]/g)].map((m) => m[1])

  test("every card is in exactly one list: family with free Types, Video Call, family in Figma only, or no family", () => {
    expect(cards).toHaveLength(28)
    const lists = [CARD_FAMILY_PAGES, CARD_PRO_ONLY_PAGES, CARD_FIGMA_PAGES, CARD_SOON_PAGES].map(Object.keys)
    expect(lists.map((list) => list.length)).toEqual([17, 1, 5, 5])
    expect(lists.flat().sort()).toEqual([...cards].sort())
    expect(Object.keys(CARD_SOON_ITEMS).sort()).toEqual([...lists[1], ...lists[2], ...lists[3]].sort())
  })

  test("every family with code has a card: the 17 family pages the Free blocks switch builds, and Video Call", () => {
    expect(Object.values(CARD_FAMILY_PAGES).sort()).toEqual(FREE_FAMILY_PAGES.map((family) => family.path).sort())
    expect(CARD_PRO_ONLY_PAGES).toEqual({ video: "video-call" })
    expect(GALLERY_FAMILIES.length + 1).toBe(Object.keys(CARD_FAMILY_PAGES).length + 1)
  })

  test("a family card names a family page that the Free blocks switch builds; a Figma card a Figma-only family", () => {
    const freePages = new Set(FREE_FAMILY_PAGES.map((family) => family.path))
    for (const [key, page] of Object.entries(CARD_FAMILY_PAGES)) expect(freePages.has(page), key).toBe(true)
    const figma = new Set(FIGMA_FAMILIES.map((family) => family.path))
    for (const [key, item] of Object.entries(CARD_FIGMA_PAGES)) expect(figma.has(`/docs/blocks/${item}/`), key).toBe(true)
    expect(CARD_FIGMA_PAGES.price).toBe("billing-payments")
  })

  test("a family card: its page with either switch, Coming soon with both off", () => {
    expect(cardLink("en", "hero", FREE)).toBe("/en/docs/blocks/hero/")
    expect(cardLink("ar", "faq", BOTH)).toBe("/ar/docs/blocks/faq/")
    expect(cardLink("en", "hero", OFF)).toBe("/en/coming-soon/")
  })

  test("a card without code: its own Coming soon page in every state (round 3)", () => {
    // Video Call alone changes, with the Pro switch (launch day): see the next test.
    for (const state of [OFF, FREE, BOTH]) {
      for (const [key, item] of Object.entries(CARD_SOON_ITEMS)) {
        if (key === "video" && state.pro) continue
        expect(cardLink("en", key, state), key).toBe(`/en/coming-soon/${item}/`)
      }
    }
    expect(cardLink("ar", "price", BOTH)).toBe("/ar/coming-soon/billing-payments/")
  })

  test("a card with no family: its own Coming soon page in every state", () => {
    for (const state of [OFF, FREE, BOTH]) expect(cardLink("ar", "chat", state)).toBe("/ar/coming-soon/messages/")
  })

  test("Video Call opens its family page on launch day (Pro switch), Coming soon before", () => {
    for (const state of [OFF, FREE]) expect(cardLink("en", "video", state)).toBe("/en/coming-soon/video-call/")
    expect(cardLink("en", "video", BOTH)).toBe("/en/docs/blocks/video-call/")
    expect(cardLink("ar", "video", { free: false, pro: true })).toBe("/ar/docs/blocks/video-call/")
    expect(GALLERY_FAMILIES.some((family) => family.path === "/docs/blocks/video-call/")).toBe(true)
  })

  test("Video Call, the one family with no free Type, has no card and no page with the Free blocks switch alone", () => {
    expect(GALLERY_FAMILIES.some((family) => family.path === "/docs/blocks/video-call/")).toBe(true)
    expect(FREE_GALLERY_FAMILIES.some((family) => family.path === "/docs/blocks/video-call/")).toBe(false)
    expect(FREE_GALLERY_FAMILIES).toHaveLength(GALLERY_FAMILIES.length - 1)
  })

  test("the cards read the switches inline, and show the free count only with the Free blocks switch", () => {
    expect(showcase).toContain("href={landingLinks.card(locale, key)}")
    expect(showcase).toContain('process.env.NEXT_PUBLIC_FREE_BLOCKS === "1" && freeCount(FREE_FAMILY[file] ?? "") > 0')
    expect(read("app/[locale]/(home)/_components/links.ts")).toContain(
      'cardLink(locale, key, { free: process.env.NEXT_PUBLIC_FREE_BLOCKS === "1", pro: process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" })',
    )
  })

  test("a template card: Mahaam's page with the Free blocks switch; the five others Coming soon in every state", () => {
    const keys = [...rail.matchAll(/\["([a-z]+)", \d+\]/g)].map((m) => m[1])
    expect(keys.sort()).toEqual(GALLERY_TEMPLATES.map((template) => template.path.split("/").at(-2)).sort())
    expect(rail).toContain("href={landingLinks.templateCard(locale, key)}")
    expect(rail).toContain('<Link href={landingLinks.templates(locale)}>{t("all")}</Link>')
    expect(templateCardLink("en", "mahaam", FREE)).toBe("/en/docs/templates/mahaam/")
    expect(templateCardLink("en", "mahaam", OFF)).toBe("/en/coming-soon/")
    expect(templateCardLink("ar", "rihla", FREE)).toBe("/ar/coming-soon/")
    for (const key of ["rihla", "qahwahouse", "sanad", "dar", "majalla"]) expect(templateCardLink("ar", key, BOTH), key).toBe("/ar/coming-soon/")
  })
})

describe("Pro showcase: the cards with their own Coming soon page", () => {
  test("eleven pages: the five with no family, the five Figma-only families and Video Call", () => {
    expect(CARD_SOON_PAGES).toEqual({ dash: "dashboard", chat: "messages", ai: "ai-assistant", cal: "date-pickers", toast: "notifications" })
    expect(CARD_FIGMA_PAGES).toEqual({ ban: "banners", price: "billing-payments", checkout: "checkout", order: "order-summary", prod: "product-list" })
    expect(landingLinks.comingSoonItem("ar", "messages")).toBe("/ar/coming-soon/messages/")
    const page = read("app/[locale]/(home)/coming-soon/[item]/page.tsx")
    // Round 7: also one for each Figma-only family without a home card, where its docs address sends the reader.
    expect(page).toContain("return [...Object.values(CARD_SOON_ITEMS), ...FIGMA_ITEMS.map((family) => familyKey(family.path))].map((item) => ({ item }))")
    expect(page).toContain("robots: { index: false, follow: true }")
  })

  test("their names and the page's line exist in both languages", () => {
    for (const locale of ["en", "ar"]) {
      const landing = JSON.parse(readFileSync(path.join(import.meta.dir, `../messages/${locale}.json`), "utf8")).landing
      for (const key of ["dash", "chat", "ai", "cal", "toast", "ban", "price", "checkout", "order", "prod", "video"]) expect(typeof landing.blocks.families[key], `${locale} ${key}`).toBe("string")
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
    // Round 3: the 18 families with code all have a card, the ones with free Types first.
    expect(counts).toEqual({
      hero: 29, feat: 27, gallery: 22, auth: 26, faq: 26, err: 28,
      nav: 17, pricing: 5, footer: 33, blog: 21, careers: 11, contact: 23, how: 24, social: 23, team: 14, logos: 22, about: 19,
      video: 14,
      ban: 0, price: 0, checkout: 0, order: 0, dash: 0, prod: 0, chat: 0, ai: 0, cal: 0, toast: 0,
    })
    expect(Object.keys(counts).slice(0, 17).every((key) => counts[key] > 0)).toBe(true)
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

// Her decision of 2026-11-30: the home page keeps its Figma promises
// (hero, parity panel, FAQ, plan cards), as before the free blocks.
describe("Home page: plan cards and FAQ", () => {
  // Round 9: the open-source card's last line is a normal line: the free Figma file, coming soon.
  test("the open-source plan has free blocks and the free Figma file, coming soon, and strikes nothing through", () => {
    const pricing = read("app/[locale]/(home)/_components/pricing-section.tsx")
    expect(pricing).toContain("const MISSING: Record<string, number[]> = { os: [], pro: [], team: [] }")
    const arLanding = JSON.parse(readFileSync(path.join(docsRoot, "messages/ar.json"), "utf8")).landing
    expect(arLanding.pricing.os.features[6]).toBe("ملف Figma المجاني لفاصلة، قريبًا")
    const en = JSON.parse(readFileSync(path.join(docsRoot, "messages/en.json"), "utf8")).landing
    expect(en.pricing.os.features).toHaveLength(7)
    expect(en.pricing.os.features[5]).toBe("Free blocks to start")
    expect(en.pricing.os.features[6]).toBe("Fasla's free Figma file, coming soon")
    expect(en.pricing.pro.features[3]).toBe("Every Pro block")
    // The same words as the dashboard's Buy page; the Arabic names the plan as the dashboard does.
    const ar = JSON.parse(readFileSync(path.join(docsRoot, "messages/ar.json"), "utf8")).landing
    expect(ar.pricing.pro.features[3]).toBe("كل كتل الخطة الاحترافية")
    expect(en.pricing.pro.features[4]).toBe("Fasla's Figma file")
    expect(en.pricing.team.features[3]).toBe("One shared Figma file for all seats")
  })

  test("the FAQ has eight questions, the Figma file one included", () => {
    for (const locale of ["en", "ar"]) {
      const faq = JSON.parse(readFileSync(path.join(docsRoot, `messages/${locale}.json`), "utf8")).landing.faq
      expect(faq.items, locale).toHaveLength(8)
    }
    const en = JSON.parse(readFileSync(path.join(docsRoot, "messages/en.json"), "utf8")).landing.faq
    expect(en.items.map((item) => item.q)).toContain("Is there a Figma file?")
  })
})

// Round 3: with the Free blocks switch the template rail stops saying Mahaam is
// coming soon. A proposal, pending her approval.
describe("Template rail: its words with the Free blocks switch", () => {
  test("say Mahaam is free today and the other five are on their way, in both languages", () => {
    const en = JSON.parse(readFileSync(path.join(docsRoot, "messages/en.json"), "utf8")).landing.templates
    const ar = JSON.parse(readFileSync(path.join(docsRoot, "messages/ar.json"), "utf8")).landing.templates
    expect(en.ledeFree).toContain("Mahaam is free today")
    expect(ar.ledeFree).toContain("قالب مهام مجاني اليوم")
    for (const text of [en.titleFree, en.ledeFree, ar.titleFree, ar.ledeFree]) expect(text).not.toMatch(/coming soon|قريبًا/i)
    expect(showcase).toContain('process.env.NEXT_PUBLIC_FREE_BLOCKS === "1" ? (')
  })
})
