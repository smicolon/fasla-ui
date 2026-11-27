import { describe, expect, test } from "bun:test"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import path from "node:path"

const docsRoot = path.resolve(import.meta.dir, "..")
const read = (file) => readFileSync(path.join(docsRoot, file), "utf8")
const count = (source, pattern) => (source.match(pattern) ?? []).length

// The site's top-level sections: Docs, Components, Blocks, Templates and
// GitHub. Blocks and templates are part of Fasla Pro, so every link to them
// opens the Coming soon page; the site has no /docs/blocks or /docs/templates
// section.
describe("Top-level section links", () => {
  test("the docs header and its mobile menu list Blocks then Templates after Components, leading to Coming soon", () => {
    const source = read("components/site-header.tsx")
    const components = count(source, /p\("\/docs\/components\/button"\)/g)
    // Templates always opens Coming soon; Blocks does too until the Install
    // blocks page's switch is on, through blocksLink (pro-install-page.test.mjs).
    expect(count(source, /p\("\/coming-soon\/"\)/g)).toBe(components)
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
      // Blocks goes through blocksHref (the Install blocks page's switch; see
      // pro-install-page.test.mjs): one use in the bar or footer, one more in
      // the phone menu.
      expect(count(source, /\bblocksHref\b/g), file).toBe(components + 1)
      expect(count(source, /landingLinks\.templates\(locale\)/g), file).toBe(components)
      expect(source.indexOf("href={blocksHref}"), file).toBeGreaterThan(source.indexOf("landingLinks.components"))
      expect(source.indexOf("landingLinks.templates("), file).toBeGreaterThan(source.indexOf("href={blocksHref}"))
    }
  })

  // Blocks leads there until the Install blocks page's switch is on (the tests
  // run without it; pro-install-page.test.mjs covers both states).
  test("Blocks and templates lead to the Coming soon page, in both languages", async () => {
    const { landingLinks } = await import("../app/[locale]/(home)/_components/links")
    for (const locale of ["en", "ar"]) {
      expect(landingLinks.blocks(locale)).toBe(process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? `/${locale}/docs/blocks/install/` : `/${locale}/coming-soon/`)
      expect(landingLinks.templates(locale)).toBe(`/${locale}/coming-soon/`)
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

  // The exceptions are the Install blocks guide, the family galleries and the
  // template pages, built only when the launch-day switch is on (page.pro.tsx;
  // see pro-install-page.test.mjs).
  test("adds no blocks or templates route, apart from the switched Install blocks, family and template pages", () => {
    const blocksDir = path.join(docsRoot, "app/[locale]/docs/blocks")
    const files = readdirSync(blocksDir, { recursive: true }).map(String).sort()
    expect(files).toEqual(["[family]", path.join("[family]", "page.pro.tsx"), "install", path.join("install", "page.pro.tsx")])
    const templatesDir = path.join(docsRoot, "app/[locale]/docs/templates")
    // Mahaam is free: its own page, built with the Free blocks switch (page.free.tsx).
    expect(readdirSync(templatesDir, { recursive: true }).map(String).sort()).toEqual([
      "[template]",
      path.join("[template]", "page.pro.tsx"),
      "mahaam",
      path.join("mahaam", "page.free.tsx"),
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
