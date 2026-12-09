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
        // The review markers stay out of the public text; the open points are tracked outside the repo.
        expect(text).not.toMatch(/CONFIRM|للتأكيد|Items marked/)
      }
      expect(JSON.stringify(JSON.parse(read(`messages/${locale}.json`)).legal)).not.toMatch(/CONFIRM|للتأكيد/)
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

  test("heads the Imprint tables with what they hold, with no phone row", () => {
    const en = read("content/legal/en/imprint.mdx")
    const ar = read("content/legal/ar/imprint.mdx")
    expect(en).toContain("| Company data | Details |")
    expect(en).toContain("| Contact | Details |")
    expect(ar).toContain("| بيانات الشركة | التفاصيل |")
    expect(ar).toContain("| وسيلة التواصل | التفاصيل |")
    expect(en).not.toMatch(/^\| Phone \|/m)
    expect(ar).not.toMatch(/^\| الهاتف \|/m)
  })

  test("isolates Latin addresses and spaces a glued waw in Arabic text, without touching the files", async () => {
    const { createElement, Fragment } = await import("react")
    const { renderToStaticMarkup } = await import("react-dom/server")
    const { arabicRuns } = await import("../lib/arabic-runs")
    const html = (text) => renderToStaticMarkup(createElement(Fragment, null, ...arabicRuns(text)))

    expect(html("وعنوانها Karl-Kessler-Str 1, 85551 Kirchheim b. München، ألمانيا")).toBe(
      'وعنوانها <bdi dir="ltr">Karl-Kessler-Str 1, 85551 Kirchheim b. München</bdi>، ألمانيا'
    )
    expect(html("عبر Polar Software, Inc. («Polar»)")).toBe('عبر <bdi dir="ltr">Polar Software, Inc.</bdi> («Polar»)')
    expect(html("(Fasla Pro وFasla Team)")).toBe("(Fasla Pro و Fasla Team)")
    // A waw before a numeral and a Latin run with no comma stay as they are.
    expect(html("48 ساعة عمل لـ Fasla Pro و24 ساعة")).toBe("48 ساعة عمل لـ Fasla Pro و24 ساعة")
    expect(read("app/[locale]/(home)/_components/legal-page.tsx")).toContain("<Text components={proseFor(locale, doc)} />")
  })

  test("gives every section a fixed id, one per heading, unique within its page", async () => {
    const { legalSectionIds } = await import("../lib/legal")
    for (const doc of legalDocs) {
      const ids = legalSectionIds[doc]
      expect(new Set(ids).size).toBe(ids.length)
      for (const locale of locales) {
        const headings = read(`content/legal/${locale}/${doc}.mdx`).match(/^## .*/gm) ?? []
        expect(headings.length).toBe(ids.length)
        // Numbered sections carry their number in the id.
        headings.forEach((heading, i) => {
          const number = heading.match(/^## (\d+)\./)?.[1]
          if (number) expect(ids[i].startsWith(`s${number}-`)).toBe(true)
        })
      }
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

  test("answers the same redirects at the edge in public/_redirects", () => {
    const rules = read("public/_redirects")
      .split("\n")
      .filter((line) => line && !line.startsWith("#") && !line.startsWith("/:locale/docs/blocks/") && !/^\/docs(\/|\s)/.test(line))
      .map((line) => line.split(/\s+/))
    const expected = [
      ...Object.entries(bareLegalRedirects).flatMap(([name, to]) => [[`/${name}`, to, "301"], [`/${name}/`, to, "301"]]),
      ...locales.flatMap((locale) => [
        [`/${locale}/impressum`, legalPath(legalAliases.impressum, locale), "301"],
        [`/${locale}/impressum/`, legalPath(legalAliases.impressum, locale), "301"],
      ]),
    ]
    expect(rules).toEqual(expected)
  })

  test("the texts are final: no draft banner, no noindex, in the sitemap", () => {
    expect(LEGAL_DRAFT).toBe(false)
  })

  test("switches the draft banner, noindex and sitemap in one place", async () => {
    const declared = sources("app").concat(sources("components"), sources("lib")).filter((file) => /LEGAL_DRAFT\s*=/.test(read(file)))
    expect(declared).toEqual(["lib/legal.ts"])

    const layout = read("app/[locale]/(home)/_components/legal-page.tsx")
    expect(layout).toContain("robots: LEGAL_DRAFT ? { index: false, follow: true } : undefined")
    expect(layout).not.toContain("<Alert")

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

  test("names every page in both languages, and the footer uses the page names", () => {
    for (const locale of locales) {
      const legal = JSON.parse(read(`messages/${locale}.json`)).legal
      for (const doc of legalDocs) {
        for (const key of ["title", "meta", "description"]) expect(legal[doc][key]).toBeString()
      }
      expect(legal.lastUpdated).toContain("{date}")
      // The texts are final (30 November 2026): no draft banner and no banner words.
      expect(legal).not.toHaveProperty("draft")
    }
    // The footer names each page by its title, the same words as the H1.
    const titles = (locale) => legalDocs.map((doc) => JSON.parse(read(`messages/${locale}.json`)).legal[doc].title)
    expect(titles("en")).toEqual(["Terms of Service", "License Agreement", "Refund and Withdrawal Policy", "Privacy Policy", "Imprint"])
    expect(titles("ar")).toEqual(["شروط الخدمة", "اتفاقية الترخيص", "سياسة الاسترجاع والانسحاب", "سياسة الخصوصية", "بيانات الشركة"])
    expect(read("components/legal-links.tsx")).toContain("{t(`${doc}.title`)}")
  })

  test("writes the date with Western digits in both languages", () => {
    expect(formatLegalDate("2026-11-19", "en")).toBe("19 November 2026")
    expect(formatLegalDate("2026-11-19", "ar")).toBe("19 نوفمبر 2026")
  })
})

// Her final legal decisions of 2026-11-30.
describe("Legal pages: the final text of 2026-11-30", () => {
  const text = (locale, doc) => readFileSync(path.join(import.meta.dir, `../content/legal/${locale}/${doc}.mdx`), "utf8")

  test("no CONFIRM mark and no draft word is left in any page", () => {
    for (const locale of ["en", "ar"]) {
      for (const doc of ["terms", "license", "refund", "privacy", "imprint"]) {
        expect(text(locale, doc), `${locale} ${doc}`).not.toMatch(/CONFIRM|للتأكيد|مسودة|Draft/)
        expect(text(locale, doc)).toContain('export const lastUpdated = "2026-11-30"')
      }
    }
  })

  test("Terms 12: no cap at the price paid; the indirect-damage sentence stays", () => {
    expect(text("en", "terms")).not.toContain("limited to the price you paid")
    expect(text("en", "terms")).toContain("We are not liable for indirect damage such as lost profit or business interruption")
    expect(text("ar", "terms")).not.toContain("بالسعر الذي دفعته مقابل الترخيص")
    expect(text("ar", "terms")).toContain("ولا نتحمّل الضرر غير المباشر")
  })

  test("Privacy: the processing-terms sentence, Amazon SES as a processor, and the Waitlist subsection", () => {
    expect(text("en", "privacy")).toContain("We have a data processing agreement, or the provider's standard data processing terms apply, with each processor.")
    expect(text("ar", "privacy")).toContain("لدينا اتفاقية معالجة بيانات مع كل جهة معالجة، أو تسري شروط معالجة البيانات القياسية لدى المزوّد.")
    expect(text("en", "privacy")).toContain("| Amazon Web Services (Amazon SES, EU region Frankfurt) | Sends the waitlist and launch emails | Processor for us |")
    expect(text("ar", "privacy")).toContain("| Amazon Web Services (خدمة Amazon SES في منطقة الاتحاد الأوروبي، فرانكفورت) | ترسل رسائل قائمة الانتظار ورسائل الإطلاق | جهة معالجة لصالحنا |")
    expect(text("en", "privacy")).toMatch(/### Waitlist\n\nIf you leave your email address on a Coming soon page/)
    expect(text("ar", "privacy")).toMatch(/### قائمة الانتظار\n\nإذا تركتَ بريدك الإلكتروني/)
    // The subsection closes section 2.
    for (const locale of ["en", "ar"]) {
      const source = text(locale, "privacy")
      expect(source.indexOf("###")).toBeLessThan(source.indexOf("## 3."))
      expect(source.indexOf("###")).toBeGreaterThan(source.indexOf("## 2."))
    }
  })
})

// Her 8 consistency fixes of 30 November 2026 (LEGAL-CONFLICTS.md, checked against the final text).
describe("Legal pages: the consistency fixes of 2026-11-30", () => {
  const text = (locale, doc) => readFileSync(path.join(import.meta.dir, `../content/legal/${locale}/${doc}.mdx`), "utf8")
  const cases = [
    ["refund", "End Products you already delivered or shipped may stay in use, as described in the License Agreement (section 8).", "أما المنتجات النهائية التي سلّمتها أو أطلقتها فيجوز أن تبقى قيد الاستخدام، كما هو موضح في اتفاقية الترخيص (القسم 8)."],
    ["terms", "Before you pay you accept the Terms of Service and the License, confirm that you have read the Privacy Policy, and confirm that you want immediate access (see our Refund and Withdrawal Policy).", "قبل أن تدفع توافق على شروط الخدمة والترخيص، وتؤكد أنك قرأت سياسة الخصوصية، وتؤكد رغبتك في الوصول الفوري (انظر سياسة الاسترجاع والانسحاب لدينا)."],
    ["terms", "The English version of these terms, the License Agreement, the Refund and Withdrawal Policy and the Privacy Policy prevails over any translation.", "النسخة الإنجليزية من هذه الشروط واتفاقية الترخيص وسياسة الاسترجاع والانسحاب وسياسة الخصوصية هي المعتمدة عند أي اختلاف مع أي ترجمة."],
    ["refund", "paying the difference between the two prices at the time of the upgrade, as shown at checkout, taxes included", "بدفع الفرق بين سعري الخطتين وقت الترقية كما يظهر في صفحة الدفع، شاملًا الضريبة"],
    ["privacy", "[Polar Software, Inc.](https://polar.sh/legal/privacy)", "[Polar Software, Inc.](https://polar.sh/legal/privacy)"],
    ["privacy", "the waitlist on the Fasla documentation site (fasla.smicolon.com), and your purchases of Fasla Pro and Fasla Team.", "وقائمة الانتظار في موقع توثيق فاصلة (fasla.smicolon.com) ومشترياتك للخطة الاحترافية وخطة الفريق."],
    ["license", "Do not give them to anyone outside your plan, and do not post them publicly.", "لا تعطهما لأحد خارج خطتك ولا تنشرهما علنًا."],
    ["refund", "A partial refund, such as the refund of an upgrade (section 8), does not end your license unless we tell you so in writing.", "الاسترجاع الجزئي، مثل استرجاع الترقية (القسم 8)، لا ينهي ترخيصك ما لم نخبرك بذلك كتابةً."],
  ]

  test("each of the 8 places carries the approved wording, in English and Arabic", () => {
    for (const [doc, en, ar] of cases) {
      expect(text("en", doc), doc).toContain(en)
      expect(text("ar", doc), doc).toContain(ar)
    }
  })

  test("the old wording is gone", () => {
    expect(text("en", "refund")).not.toMatch(/in good faith|EUR 200/)
    expect(text("ar", "refund")).not.toMatch(/بحسن نية|200 يورو/)
    expect(text("en", "privacy") + text("ar", "privacy")).not.toContain("checkout-buyer-terms")
    expect(text("en", "license")).not.toContain("Do not give it")
    expect(text("ar", "license")).not.toContain("لا تعطه ")
  })
})
