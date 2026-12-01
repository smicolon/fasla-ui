import { describe, expect, test } from "bun:test"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import path from "node:path"

const docsRoot = path.resolve(import.meta.dir, "..")
const read = (file) => readFileSync(path.join(docsRoot, file), "utf8")
const count = (source, pattern) => (source.match(pattern) ?? []).length

// The site's top-level sections: Docs, Components, Blocks, Templates and
// GitHub. Blocks and Templates open the Free blocks page and the templates page
// once the Free blocks switch is on, else the Coming soon page (blocksLink,
// templatesLink; pro-install-page.test.mjs covers both states).
describe("Top-level section links", () => {
  test("the docs header and its mobile menu list Blocks then Templates after Components, through the switched links", () => {
    const source = read("components/site-header.tsx")
    const components = count(source, /p\("\/docs\/components\/button"\)/g)
    expect(count(source, /templatesHref/g)).toBe(components + 1)
    expect(count(source, /blocksHref/g)).toBe(components + 1)
    // The bar writes {t("blocks")}; the shared phone menu takes label: t("blocks").
    expect(count(source, /t\("blocks"\)/g)).toBe(components)
    expect(count(source, /t\("templates"\)/g)).toBe(components)
    expect(source.indexOf('t("blocks")')).toBeGreaterThan(source.indexOf('t("components")'))
    expect(source.indexOf('t("templates")')).toBeGreaterThan(source.indexOf('t("blocks")'))
    expect(source.lastIndexOf('t("templates")')).toBeGreaterThan(source.lastIndexOf('t("blocks")'))
    expect(source.lastIndexOf('t("blocks")')).toBeGreaterThan(source.lastIndexOf('t("components")'))
    expect(source).not.toContain("/docs/blocks")
    expect(source).not.toContain("/docs/templates")
  })

  test("the landing header and footer list Blocks then Templates after Components", () => {
    for (const file of ["app/[locale]/(home)/_components/landing-nav.tsx", "app/[locale]/(home)/_components/landing-footer.tsx"]) {
      const source = read(file)
      const components = count(source, /landingLinks\.components\(locale\)/g)
      // Blocks goes through blocksHref (the Free blocks switch; see
      // pro-install-page.test.mjs): one use in the bar or footer, one more in
      // the phone menu.
      expect(count(source, /\bblocksHref\b/g), file).toBe(components + 1)
      expect(count(source, /landingLinks\.templates\(locale\)/g), file).toBe(components)
      expect(source.indexOf("href={blocksHref}"), file).toBeGreaterThan(source.indexOf("landingLinks.components"))
      expect(source.indexOf("landingLinks.templates("), file).toBeGreaterThan(source.indexOf("href={blocksHref}"))
    }
  })

  // The tests run without the switch; pro-install-page.test.mjs covers both states.
  test("Blocks and Templates follow the Free blocks switch, in both languages", async () => {
    const { landingLinks } = await import("../app/[locale]/(home)/_components/links")
    const on = process.env.NEXT_PUBLIC_FREE_BLOCKS === "1"
    for (const locale of ["en", "ar"]) {
      expect(landingLinks.blocks(locale)).toBe(on ? `/${locale}/docs/free-blocks/` : `/${locale}/coming-soon/`)
      expect(landingLinks.templates(locale)).toBe(on ? `/${locale}/docs/templates/` : `/${locale}/coming-soon/`)
    }
  })

  test("the nav messages name Blocks and Templates", () => {
    for (const [file, blocks, templates] of [["messages/en.json", "Blocks", "Templates"], ["messages/ar.json", "الكتل", "القوالب"]]) {
      const messages = JSON.parse(read(file))
      expect(messages.nav.blocks).toBe(blocks)
      expect(messages.landing.nav.blocks).toBe(blocks)
      expect(messages.nav.templates).toBe(templates)
      expect(messages.landing.nav.templates).toBe(templates)
    }
  })

  // The exceptions are switched pages: the Install blocks guide and the Pro
  // template pages (Pro switch, page.pro.tsx), the family pages (either switch,
  // page.gallery.tsx), and Mahaam's page and the templates page (Free blocks
  // switch, page.free.tsx).
  test("adds no blocks or templates route, apart from the switched pages", () => {
    const blocksDir = path.join(docsRoot, "app/[locale]/docs/blocks")
    const files = readdirSync(blocksDir, { recursive: true }).map(String).sort()
    // Plus Navbar's old address, now a redirect to the Free blocks page (navbar/page.tsx).
    expect(files).toEqual(["[family]", path.join("[family]", "page.gallery.tsx"), "install", path.join("install", "page.pro.tsx"), "navbar", path.join("navbar", "page.tsx")])
    const templatesDir = path.join(docsRoot, "app/[locale]/docs/templates")
    expect(readdirSync(templatesDir, { recursive: true }).map(String).sort()).toEqual([
      "[template]",
      path.join("[template]", "page.pro.tsx"),
      "mahaam",
      path.join("mahaam", "page.free.tsx"),
      "page.free.tsx",
    ])
  })

  test("the Storybook link is relative and opens the Button docs in this site's Storybook", async () => {
    const { landingLinks } = await import("../app/[locale]/(home)/_components/links")
    expect(landingLinks.storybook).toBe("/components/?path=/docs/ui-button--docs")
    expect(landingLinks.storybook).not.toMatch(/^[a-z]+:\/\//)
    const stories = read("../storybook/stories/ui/Button.stories.tsx")
    expect(stories).toMatch(/title: "UI\/Button"/)
  })
})

// GitHub Discussions are off on the repository, so a link to them is a 404.
describe("No link to GitHub Discussions", () => {
  test("the site links nowhere to /discussions, and the FAQ has no ask line left", () => {
    for (const file of [
      "app/[locale]/(home)/_components/links.ts",
      "app/[locale]/(home)/_components/faq-section.tsx",
      "messages/en.json",
      "messages/ar.json",
    ]) {
      expect(read(file), file).not.toContain("/discussions")
    }
    for (const file of ["messages/en.json", "messages/ar.json"]) {
      const faq = JSON.parse(read(file)).landing.faq
      expect(faq.ask, file).toBeUndefined()
      expect(faq.askLink, file).toBeUndefined()
    }
  })
})

// Her decision of 2026-11-30 (round 3): a branded 404 page, the home page's
// header and footer with a short message in both languages, served as
// {locale}/404.html and as the root 404.html.
describe("404 page", () => {
  const page = read("app/[locale]/(home)/404/page.tsx")

  test("has the home page's header and footer, the message, and links to home and the docs", () => {
    expect(page).toContain("<LandingNav />")
    expect(page).toContain("<LandingFooter />")
    expect(page).toContain("href={`/${locale}/`}")
    expect(page).toContain("href={`/${locale}/docs/`}")
    // The same message in the other language.
    expect(page).toContain('const other = locale === "ar" ? "en" : "ar"')
    expect(page).toContain("robots: { index: false, follow: true }")
  })

  test("the export writes {locale}/404.html and copies the English page to the root 404.html", () => {
    const script = read("scripts/export-404.mjs")
    expect(script).toContain('copyFileSync(path.join(outputDirectory, "en", "404.html"), path.join(outputDirectory, "404.html"))')
    expect(read("package.json")).toContain("next build && node scripts/export-404.mjs")
  })

  test("its words exist in both languages", () => {
    for (const file of ["messages/en.json", "messages/ar.json"]) {
      const notFound = JSON.parse(read(file)).notFound
      for (const key of ["title", "description", "home", "docs"]) expect(typeof notFound[key], `${file} ${key}`).toBe("string")
    }
  })
})

// Round 9: the decorative "fasla" word at the foot of the home page covered
// the last legal links on desktop (its glyph boxes reach above its block).
// scripts/check-footer-clicks.mjs real-clicks every footer link in a browser.
describe("Home page footer: nothing covers the links", () => {
  const footer = read("app/[locale]/(home)/_components/landing-footer.tsx")

  test("the decorative word is out of hit testing and hidden from assistive technology", () => {
    expect(footer).toMatch(/aria-hidden="true"\s+className="pointer-events-none mt-14 flex select-none/)
  })

  test("the real-click check exists and covers both languages, three desktop widths and a phone", () => {
    const script = read("scripts/check-footer-clicks.mjs")
    expect(script).toContain('for (const locale of ["en", "ar"])')
    expect(script).toContain("{ width: 1440, height: 900 }")
    expect(script).toContain("document.elementFromPoint(x, y)")
    expect(script).toContain("await link.click()".replace("await ", ""))
  })
})
