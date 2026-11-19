import { describe, expect, test } from "bun:test"
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import path from "node:path"

const docsRoot = path.resolve(import.meta.dir, "..")
const read = (file) => readFileSync(path.join(docsRoot, file), "utf8")
const locales = ["en", "ar"]

const sources = (dir) =>
  readdirSync(path.join(docsRoot, dir)).flatMap((name) => {
    const file = path.join(dir, name)
    if (statSync(path.join(docsRoot, file)).isDirectory()) return sources(file)
    return /\.(tsx?|mjs)$/.test(name) ? [file] : []
  })

const { LEGAL_DRAFT, legalDocs, legalPath, bareLegalRedirects, legalAliases, formatLegalDate } = await import("../lib/legal")

// The five legal pages: Terms, License, Refund, Privacy and Imprint, in
// English and Arabic, each from its own MDX file, drafts behind one switch.
describe("legal pages", () => {
  test("lists the five documents, Imprint last", () => {
    expect([...legalDocs]).toEqual(["terms", "license", "refund", "privacy", "imprint"])
    expect(legalPath("imprint", "ar")).toBe("/ar/imprint/")
  })

  test("keeps each document in one MDX file per language, with its own date", () => {
    for (const locale of locales) {
      for (const doc of legalDocs) {
        const file = `content/legal/${locale}/${doc}.mdx`
        expect(existsSync(path.join(docsRoot, file))).toBe(true)
        const text = read(file)
        expect(text).toMatch(/^export const lastUpdated = "\d{4}-\d{2}-\d{2}"\n/)
        expect(text).toMatch(/^## /m)
        // The reviewer's preamble stays out of the page; the banner says it is a draft.
        expect(text).not.toMatch(/Status: draft for review|النسخة العربية|Related documents/)
      }
    }
  })

  test("gives the English and Arabic text of each document the same sections", () => {
    const headings = (file) => read(file).match(/^## .*/gm) ?? []
    for (const doc of legalDocs) {
      const en = headings(`content/legal/en/${doc}.mdx`)
      const ar = headings(`content/legal/ar/${doc}.mdx`)
      expect(ar.length).toBe(en.length)
      // Numbered sections keep their numbers in both languages.
      expect(ar.map((h) => h.match(/^## (\d+)\./)?.[1] ?? null)).toEqual(en.map((h) => h.match(/^## (\d+)\./)?.[1] ?? null))
    }
  })

  test("never glues the Arabic waw to a Latin name, which renders as «Teamو»", () => {
    for (const doc of legalDocs) {
      expect(read(`content/legal/ar/${doc}.mdx`)).not.toMatch(/(^|[^ء-ي])و[A-Za-z]/m)
    }
  })

  test("serves every document under both locales, from the shared layout", () => {
    for (const doc of legalDocs) {
      const page = read(`app/[locale]/(home)/${doc}/page.tsx`)
      expect(page).toContain(`<LegalPage doc="${doc}" params={params} />`)
      expect(page).toContain(`legalMetadata("${doc}", params, parent)`)
    }
  })

  test("sends bare paths and /impressum to the English page", () => {
    expect(legalAliases).toEqual({ impressum: "imprint" })
    expect(bareLegalRedirects).toEqual({
      terms: "/en/terms/",
      license: "/en/license/",
      refund: "/en/refund/",
      privacy: "/en/privacy/",
      imprint: "/en/imprint/",
      impressum: "/en/imprint/",
    })
    for (const name of Object.keys(bareLegalRedirects)) {
      expect(read(`app/${name}/page.tsx`)).toContain(`bareLegalRedirects["${name}"]`)
    }
    expect(read("app/[locale]/(home)/impressum/page.tsx")).toContain("legalAliases.impressum")
  })

  test("switches the draft banner, noindex and sitemap in one place", async () => {
    const declared = sources("app").concat(sources("components"), sources("lib")).filter((file) => /LEGAL_DRAFT\s*=/.test(read(file)))
    expect(declared).toEqual(["lib/legal.ts"])

    const layout = read("app/[locale]/(home)/_components/legal-page.tsx")
    expect(layout).toContain("robots: LEGAL_DRAFT ? { index: false, follow: true } : undefined")
    expect(layout).toContain("{LEGAL_DRAFT && (")

    const { default: sitemap } = await import("../app/sitemap")
    const legalUrls = sitemap()
      .map((entry) => new URL(entry.url).pathname)
      .filter((pathname) => legalDocs.some((doc) => pathname.endsWith(`/${doc}/`)))
    expect(legalUrls.length).toBe(LEGAL_DRAFT ? 0 : legalDocs.length * locales.length)
  })

  test("links all five from the landing footer and the docs footer", () => {
    const links = read("components/legal-links.tsx")
    expect(links).toContain("legalDocs.map((doc) =>")
    expect(links).toContain("href={legalPath(doc, locale)}")
    expect(read("app/[locale]/(home)/_components/landing-footer.tsx")).toContain("<LegalLinks")
    expect(read("components/docs-footer.tsx")).toContain("<LegalLinks")
    expect(read("app/[locale]/docs/layout.tsx")).toContain("<DocsFooter />")
  })

  test("names every page in both languages, the Imprint «بيانات الشركة» in Arabic", () => {
    for (const locale of locales) {
      const legal = JSON.parse(read(`messages/${locale}.json`)).legal
      for (const doc of legalDocs) {
        for (const key of ["title", "link", "meta", "description"]) expect(legal[doc][key]).toBeString()
      }
      expect(legal.lastUpdated).toContain("{date}")
      expect(legal.draft.title).toBeString()
    }
    expect(JSON.parse(read("messages/en.json")).legal.imprint.title).toBe("Imprint")
    expect(JSON.parse(read("messages/ar.json")).legal.imprint.title).toBe("بيانات الشركة")
  })

  test("writes the date with Western digits in both languages", () => {
    expect(formatLegalDate("2026-11-19", "en")).toBe("19 November 2026")
    expect(formatLegalDate("2026-11-19", "ar")).toBe("19 نوفمبر 2026")
  })
})
