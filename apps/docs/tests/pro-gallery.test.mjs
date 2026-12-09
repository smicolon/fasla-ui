import { describe, expect, test } from "bun:test"
import { readFileSync } from "node:fs"
import { spawnSync } from "node:child_process"
import path from "node:path"
import {
  FIGMA_FAMILIES,
  GALLERY_FAMILIES,
  GALLERY_TEMPLATES,
  MIN_SCALE,
  familyKey,
  frameScale,
  frameSrc,
  frameWidth,
  getCodeHref,
  manifestFamily,
  manifestTemplate,
  previewBase,
  sidebarShowsBlocksPath,
  sidebarShowsTemplatePath,
} from "../lib/pro-gallery.ts"

const docsRoot = path.resolve(import.meta.dir, "..")
const read = (file) => readFileSync(path.join(docsRoot, file), "utf8")
const PAGE = "app/[locale]/docs/blocks/[family]/page.gallery.tsx"
const COMPONENT = "components/pro-gallery.tsx"
// The family page's body, shared by [family]/page.gallery.tsx and navbar/page.tsx.
const FAMILY_PAGE = "components/block-family-page.tsx"
const TEMPLATE_PAGE = "app/[locale]/docs/templates/[template]/page.pro.tsx"

describe("Pro gallery: the preview host's address", () => {
  test("an empty or missing address means Coming soon", () => {
    for (const value of [undefined, "", "   "]) expect(previewBase(value)).toBe(null)
  })

  test("keeps only the origin of an https address, or a local one", () => {
    expect(previewBase("https://fasla-preview.smicolon.com/")).toBe("https://fasla-preview.smicolon.com")
    expect(previewBase("https://fasla-preview.smicolon.com/some/path")).toBe("https://fasla-preview.smicolon.com")
    expect(previewBase("http://localhost:4411")).toBe("http://localhost:4411")
    expect(previewBase("http://preview.example.com")).toBe(null)
    expect(previewBase("not a url")).toBe(null)
  })

  test("the pages read the variable where they use it, so the build inlines it", () => {
    expect(read(FAMILY_PAGE)).toContain("previewBase(process.env.NEXT_PUBLIC_PRO_PREVIEW_URL)")
    expect(read(TEMPLATE_PAGE)).toContain("previewBase(process.env.NEXT_PUBLIC_PRO_PREVIEW_URL)")
  })
})

describe("Pro gallery: addresses carry numbers, never registry names", () => {
  test("a frame is <host>/<locale>/<family>/<n>/, or <host>/<locale>/templates/<key>/", () => {
    expect(frameSrc("https://fasla-preview.smicolon.com", "ar", "navbar/3", "dark")).toBe(
      "https://fasla-preview.smicolon.com/ar/navbar/3/?theme=dark"
    )
    expect(frameSrc("https://fasla-preview.smicolon.com", "en", "templates/mahaam", "light")).toBe(
      "https://fasla-preview.smicolon.com/en/templates/mahaam/?theme=light"
    )
    expect(read(COMPONENT)).toContain("address={`${family}/${type.n}`}")
    expect(read(COMPONENT)).toContain("address={`templates/${template}`}")
  })

  test("Get Code opens the pricing section", () => {
    expect(getCodeHref("en")).toBe("/en/#pricing")
    expect(getCodeHref("ar")).toBe("/ar/#pricing")
  })

  test("the families so far, by page address, with the approved Arabic names", () => {
    // Navbar is free in full: it is on the Free blocks page, not in the Pro list.
    expect(GALLERY_FAMILIES.map(({ path, ar }) => [familyKey(path), ar])).toEqual([
      ["hero", "القسم الرئيسي"],
      ["pricing", "الأسعار"],
      ["footer", "التذييل"],
      ["authentications", "تسجيل الدخول"],
      ["blog-cards", "بطاقات المدونة"],
      ["careers", "الوظائف"],
      ["contact-us", "تواصل معنا"],
      ["features", "المميزات"],
      ["how-it-works", "كيف يعمل"],
      ["social-proof", "آراء العملاء"],
      ["team", "الفريق"],
      ["video-call", "مكالمات الفيديو"],
      ["faq", "الأسئلة الشائعة"],
      ["error-state", "صفحات الأخطاء"],
      ["gallery", "معرض الصور"],
      ["logo-cloud", "شعارات الشركاء"],
      ["about", "من نحن"],
    ])
    for (const family of GALLERY_FAMILIES) expect(family.path).toBe(`/docs/blocks/${familyKey(family.path)}/`)
  })

  test("one Coming soon page for each of the 18 Figma-only families in the status file", () => {
    const launchSet = [
      "portfolio", "billing-payments", "marquee", "compare", "event", "download", "cookies", "banners",
      "product-category", "product-list", "product-overview", "product-reviews", "shopping-cart",
      "order-summary", "offers", "checkout", "marketing-banners", "gift-cards",
    ]
    expect(FIGMA_FAMILIES.map(({ path }) => familyKey(path))).toEqual(launchSet)
    for (const family of FIGMA_FAMILIES) {
      expect(family.path).toBe(`/docs/blocks/${familyKey(family.path)}/`)
      expect(family.ar).not.toMatch(/[A-Za-z]/)
    }
  })

  test("one page for each template, with the names the home page's template rail shows", () => {
    const en = JSON.parse(read("messages/en.json")).landing.templates.items
    const ar = JSON.parse(read("messages/ar.json")).landing.templates.items
    expect(GALLERY_TEMPLATES.map(({ path }) => familyKey(path))).toEqual(["mahaam", "rihla", "qahwahouse", "sanad", "dar", "majalla"])
    expect(Object.keys(en).sort()).toEqual(GALLERY_TEMPLATES.map(({ path }) => familyKey(path)).sort())
    for (const template of GALLERY_TEMPLATES) {
      const key = familyKey(template.path)
      expect(template.path).toBe(`/docs/templates/${key}/`)
      expect(template.name, key).toBe(en[key].name)
      expect(template.ar, key).toBe(ar[key].name)
      expect(template.code, key).toBe(key === "mahaam")
    }
  })

  test("a family is never written as a bare key in the code the browser gets", () => {
    // Four keys are registry item names; the private free-only check allows them
    // only as a page address. The list holds addresses, and keys are derived.
    expect(read("lib/pro-gallery.ts")).not.toMatch(/key: "/)
    expect(read("lib/seo-routes.ts")).not.toMatch(/"(social-proof|contact-us|video-call|how-it-works)"/)
  })
})

describe("Pro gallery: the Blocks sidebar shows live families only", () => {
  const base = "https://fasla-preview.smicolon.com"
  const manifest = { families: { pricing: { status: "live", types: [{ n: 1, name: { en: "A", ar: "ب" } }] }, faq: { status: "soon" } } }

  test("Install blocks always; a Figma-only family never", () => {
    for (const b of [base, null]) for (const m of [manifest, null]) {
      expect(sidebarShowsBlocksPath("/docs/install-pro-blocks/", b, m)).toBe(true)
      expect(sidebarShowsBlocksPath("/docs/blocks/shopping-cart/", b, m)).toBe(false)
    }
  })

  test("a family with code: only if the manifest calls it live; none without a preview host", () => {
    expect(sidebarShowsBlocksPath("/docs/blocks/pricing/", base, manifest)).toBe(true)
    expect(sidebarShowsBlocksPath("/docs/blocks/faq/", base, manifest)).toBe(false)
    expect(sidebarShowsBlocksPath("/docs/blocks/hero/", base, manifest)).toBe(false)
    expect(sidebarShowsBlocksPath("/docs/blocks/faq/", base, null)).toBe(true)
    expect(sidebarShowsBlocksPath("/docs/blocks/pricing/", null, manifest)).toBe(false)
  })

  test("a template: the free one (Mahaam) always; a Pro one only if the manifest calls it live, and never with no code", () => {
    const live = { families: {}, templates: { mahaam: { status: "live", desktop: 1440 }, rihla: { status: "live" } } }
    const soon = { families: {}, templates: { mahaam: { status: "soon" } } }
    for (const [b, m] of [[base, live], [base, soon], [base, null], [null, live], [null, null]]) {
      expect(sidebarShowsTemplatePath("/docs/templates/mahaam/", b, m)).toBe(true)
    }
    expect(sidebarShowsTemplatePath("/docs/templates/rihla/", base, live)).toBe(false)
  })

  test("the sidebar filters its Pro Blocks links with it", () => {
    const sidebar = read("components/docs-sidebar.tsx")
    expect(sidebar).toContain("return blocksRoutes.filter((route) => sidebarShowsBlocksPath(route.path, base, manifest))")
    expect(sidebar).toContain("withNavbar(proBlocks)")
  })
})

// Her decision of 2026-11-30 (round 4): the sidebar shows only the section of
// the page's address, one per header link: Docs, Components, Blocks, Templates.
describe("Sidebar by section", () => {
  const sidebar = read("components/docs-sidebar.tsx")

  test("the section comes from the address, with or without the locale", async () => {
    const { docsSection } = await import("../lib/docs-sections.ts")
    expect(docsSection("/en/docs/")).toBe("docs")
    expect(docsSection("/ar/docs/installation/")).toBe("docs")
    expect(docsSection("/en/docs/components/button/")).toBe("components")
    expect(docsSection("/ar/docs/blocks/hero/")).toBe("blocks")
    expect(docsSection("/en/docs/blocks/navbar")).toBe("blocks")
    expect(docsSection("/en/docs/install-pro-blocks/")).toBe("docs")
    expect(docsSection("/en/docs/free-blocks/")).toBe("blocks")
    expect(docsSection("/ar/docs/templates/")).toBe("templates")
    expect(docsSection("/en/docs/templates/mahaam/")).toBe("templates")
    expect(docsSection("/docs/components/tabs/")).toBe("components")
  })

  test("the sidebar draws one section: Docs, Components, Blocks or Templates", () => {
    expect(sidebar).toContain("const section = docsSection(pathname)")
    expect(sidebar).toContain('section === "components"')
    expect(sidebar).toContain('section === "blocks"')
    expect(sidebar).toContain('section === "templates"')
    expect(sidebar).toContain('{ title: t("introduction"), path: "/docs/" }')
    expect(sidebar).toContain('{ title: t("installation"), path: "/docs/installation/" }')
  })

  // Round 7: the Templates list is the templates page and Mahaam only.
  test("Templates: All templates, then Mahaam with its Free badge; the five on their way are not listed", () => {
    expect(sidebar).toContain('{ path: TEMPLATES_INDEX_PATH, title: t("allTemplates") },')
    expect(sidebar).toContain("...GALLERY_TEMPLATES.filter((template) => template.free).map(")
    expect(sidebar).not.toContain("!template.free")
    expect(sidebar).not.toContain('badge: "soon"')
    for (const [file, all, free] of [["messages/en.json", "All templates", "Free"], ["messages/ar.json", "كل القوالب", "مجاني"]]) {
      const sidebarMessages = JSON.parse(read(file)).docs.sidebar
      expect(sidebarMessages.allTemplates).toBe(all)
      expect(sidebarMessages.free).toBe(free)
    }
  })

  test("Blocks: no Free blocks item in any state (the page is linked from nowhere until the Pro blocks are out)", () => {
    expect(sidebar).not.toContain("freeRoutes")
    expect(sidebar).toContain("return [...navbar, ...links]")
  })

  test("the phone's menu shows the same list (one DocsNav for both)", () => {
    expect(sidebar.match(/<DocsNav \/>/g)).toHaveLength(2)
  })
})

describe("Sidebar with the Free blocks switch alone", () => {
  test("lists the 17 family pages, Navbar first, and no Free blocks page", () => {
    const env = { ...process.env, NODE_ENV: "production", NEXT_PUBLIC_FREE_BLOCKS: "1" }
    delete env.NEXT_PUBLIC_PRO_INSTALL_PAGE
    const result = spawnSync("bun", ["-e", `
      const { freeFamilyPageRoutes, blocksRoutes } = await import("./lib/seo-routes.ts")
      console.log(JSON.stringify({ families: freeFamilyPageRoutes.map((r) => r.path), blocks: blocksRoutes.length }))
    `], { cwd: docsRoot, env, encoding: "utf8" })
    const out = JSON.parse(result.stdout.trim().split("\n").at(-1))
    expect(out.blocks).toBe(0)
    expect(out.families).toHaveLength(17)
    expect(out.families[0]).toBe("/docs/blocks/navbar/")
    expect(out.families).not.toContain("/docs/free-blocks/")
    expect(out.families).not.toContain("/docs/blocks/video-call/")
  })
})

describe("Pro gallery: the frame's size", () => {
  test("a desktop frame always fits the column, with no floor", () => {
    expect(frameScale(1440, 1440, "desktop")).toBe(1)
    expect(frameScale(2000, 1024, "desktop")).toBe(1)
    expect(frameScale(554, 1024, "desktop")).toBeCloseTo(554 / 1024)
    expect(frameScale(554, 1440, "desktop")).toBeCloseTo(554 / 1440)
    expect(frameScale(0, 1440, "desktop")).toBe(1)
  })

  test("tablet and phone frames keep the 75 percent floor", () => {
    expect(MIN_SCALE).toBe(0.75)
    expect(frameScale(554, 768, "tablet")).toBe(0.75)
    expect(frameScale(700, 768, "tablet")).toBeCloseTo(700 / 768)
    expect(frameScale(330, 360, "phone")).toBeCloseTo(330 / 360)
  })

  test("the desktop canvas is the family's; tablet and phone are Figma's", () => {
    expect(frameWidth("desktop", 1184)).toBe(1184)
    expect(frameWidth("desktop")).toBe(1440)
    expect(frameWidth("tablet", 1184)).toBe(768)
    expect(frameWidth("phone", 1184)).toBe(360)
  })

  test("a tablet frame wider than the column scrolls inside its own box", () => {
    expect(read(COMPONENT)).toContain('className="max-w-full overflow-x-auto"')
    expect(read(COMPONENT)).toContain("frameScale(available, width, viewport)")
    expect(read(COMPONENT)).toContain("frameWidth(viewport, desktop)")
  })
})

describe("Pro gallery: the manifest", () => {
  const live = { status: "live", desktop: 1024, types: [{ n: 1, name: { en: "Default", ar: "الافتراضي" } }] }

  test("a live family lists its Types; a soon one, a missing one or a broken one does not", () => {
    expect(manifestFamily({ families: { navbar: live } }, "navbar")).toEqual(live)
    expect(manifestFamily({ families: { navbar: { status: "soon" } } }, "navbar")).toEqual({ status: "soon" })
    expect(manifestFamily({ families: {} }, "navbar")).toBe(null)
    expect(manifestFamily(null, "navbar")).toBe(null)
    expect(manifestFamily({ families: { navbar: { status: "live", types: "x" } } }, "navbar")).toBe(null)
    expect(manifestFamily({ families: { navbar: { status: "live", types: [{ n: "1" }] } } }, "navbar")).toEqual({ status: "soon" })
  })

  test("a template is live with its canvas, or soon; missing or broken is null", () => {
    expect(manifestTemplate({ templates: { mahaam: { status: "live", desktop: 1440 } } }, "mahaam")).toEqual({ status: "live", desktop: 1440 })
    expect(manifestTemplate({ templates: { mahaam: { status: "live" } } }, "mahaam")).toEqual({ status: "live", desktop: 1440 })
    expect(manifestTemplate({ templates: { mahaam: { status: "soon" } } }, "mahaam")).toEqual({ status: "soon" })
    expect(manifestTemplate({ families: {} }, "mahaam")).toBe(null)
    expect(manifestTemplate({ templates: { mahaam: { status: "maybe" } } }, "mahaam")).toBe(null)
  })

  test("a missing or out-of-range desktop width falls back to 1440", () => {
    for (const desktop of [undefined, 800, 2000, 1100.5, "1024"]) {
      expect(manifestFamily({ families: { navbar: { ...live, desktop } } }, "navbar")?.desktop, String(desktop)).toBe(1440)
    }
  })
})

describe("Pro gallery: preview only", () => {
  test("the template page is built only with the Pro switch (page.pro.tsx); the family page with either switch (page.gallery.tsx)", () => {
    expect(read(PAGE)).toContain("generateStaticParams")
    expect(read(TEMPLATE_PAGE)).toContain("generateStaticParams")
    expect(read("next.config.mjs")).toContain('"pro.tsx"')
    expect(read("next.config.mjs")).toContain('...(familyPagesEnabled(phase) ? ["gallery.tsx"] : []),')
  })

  test("with the Free blocks switch alone a family page lists only the families with free Types, and shows only those", () => {
    expect(read(PAGE)).toContain('process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? [...GALLERY_FAMILIES, ...FIGMA_FAMILIES] : [...FREE_GALLERY_FAMILIES, ...FIGMA_FAMILIES]')
    expect(read(PAGE)).toContain("<BlockFamilyPage locale={locale} family={family} />")
    const body = read(FAMILY_PAGE)
    // Free in full (Navbar), or the Free blocks switch alone: the free Types only.
    expect(body).toContain('if (free && (!withCode || process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE !== "1")) {')
    expect(body).toContain("<FreeFamilyGallery base={base} family={free}")
  })

  test("no code, no copy button, no registry, no install command", () => {
    // The family page's free branch shows code and install through FreeFamilyGallery (pro-gallery.tsx), as the Free blocks page does.
    for (const file of [PAGE, FAMILY_PAGE, TEMPLATE_PAGE, "components/pro-gallery-page.tsx", "lib/pro-gallery.ts"]) {
      const source = read(file)
      expect(source, file).not.toContain("CodeBlock")
      expect(source, file).not.toContain("clipboard")
      expect(source, file).not.toContain("CopyCommand")
      expect(source, file).not.toMatch(/\/r\/|registry\.json|npx |shadcn@/)
    }
  })

  test("the card shows code and an install command only for a free block, never for a Pro one", () => {
    const source = read(COMPONENT)
    expect(source).toContain("{free ? <InstallCommand name={free} /> : null}")
    expect(source).toContain('{free && view === "code" ? <RegistrySource slug={free} labels={labels} /> : null}')
    // A Pro template's card is never free.
    expect(source).toContain("return <TypeCard base={base} address={`templates/${template}`} desktop={live.desktop} name={name} locale={locale} labels={labels} />")
    // The registry is read only for a free block's own code, on this site.
    expect(source.match(/\/r\//g)).toHaveLength(2)
    expect(source).not.toMatch(/registry\.json|shadcn@|clipboard|CopyCommand/)
  })

  test("every card has the Pro label, Get Code with a lock, and the three switchers", () => {
    const source = read(COMPONENT)
    expect(source).toContain("{labels.proBadge}")
    expect(source).toContain("<Lock")
    expect(source).toContain("{labels.getCode}")
    expect(source).toContain('target="_blank" rel="noopener noreferrer"')
    expect(source).toContain("{labels.newTab}")
    for (const label of ["labels.viewport", "labels.theme", "labels.language"]) expect(source).toContain(`label={${label}}`)
  })

  test("a page title has no Free or Pro badge (Pro template pages aside); each card keeps its own Free or Pro label", () => {
    const page = read(FAMILY_PAGE)
    expect(page).not.toMatch(/proBadge|freeBadge/)
    // Both branches (Free only, and the Pro gallery) use the bare heading: no Free badge on Navbar either.
    expect(page.match(/<GalleryHeading name=\{name\} \/>/g)).toHaveLength(2)
    expect(read("app/[locale]/docs/templates/mahaam/page.free.tsx")).toContain("<GalleryHeading name={name} />")
    // Only a Pro template page keeps its label.
    expect(read("app/[locale]/docs/templates/[template]/page.pro.tsx")).toContain('<GalleryHeading name={name} proBadge={g("proBadge")} />')
    const heading = read("components/pro-gallery-page.tsx")
    expect(heading).toContain("proBadge ? (")
    expect(heading).toContain("export function GalleryHeading({ name, proBadge }: { name: string; proBadge?: string })")
    expect(read(COMPONENT)).toContain("{labels.proBadge}")
  })

  test("the labels in both languages", () => {
    const en = JSON.parse(read("messages/en.json")).docs.blocksGallery
    const ar = JSON.parse(read("messages/ar.json")).docs.blocksGallery
    expect(en.getCode).toBe("Get Code")
    expect(ar.getCode).toBe("احصل على الكود")
    expect(en.proBadge).toBe("Pro")
    expect(ar.proBadge).toBe("Pro")
    expect(ar.soon.body).toContain("المجموعة")
    expect(ar.soon.figma).toContain("المجموعة")
    expect(typeof en.soon.figma).toBe("string")
    expect(typeof en.soon.template).toBe("string")
    expect(ar.tryTemplate).toStartWith("جرّبه")
    expect(read(TEMPLATE_PAGE)).toContain('g("tryTemplate")')
    expect(typeof ar.soon.template).toBe("string")
    expect(en.newTab).toBe("Open in a new tab")
    expect(ar.newTab).toBe("افتح في علامة تبويب جديدة")
    for (const family of GALLERY_FAMILIES) {
      expect(typeof en.lead[family.messages], family.path).toBe("string")
      expect(typeof ar.lead[family.messages], family.path).toBe("string")
    }
  })

  test("frames trust messages only from the preview host and their own window", () => {
    const source = read(COMPONENT)
    expect(source).toContain("event.origin !== base || event.source !== frameRef.current?.contentWindow")
    expect(source).toContain("postMessage({ type: PREVIEW_MESSAGE.theme, theme: value }, base)")
  })
})

// Round 7: the families that exist only in Figma have no docs page: each
// address sends the reader to its own Coming soon page, in every state where
// family pages are built, and at the edge (public/_redirects). None is in the
// sitemap.
describe("Figma-only family addresses", () => {
  test("the family page is a redirect to /coming-soon/<key>/ for them, never indexed", () => {
    const page = read(PAGE)
    expect(page).toContain("const comingSoonPath = (locale: string, family: string) => `/${locale}/coming-soon/${family}/`")
    expect(page).toContain("<meta httpEquiv=\"refresh\" content={`0;url=${comingSoonPath(locale, family)}`} />")
    expect(page).toContain("robots: { index: false, follow: true },")
  })

  test("public/_redirects sends every one of the 18 to its Coming soon page, with and without the slash", () => {
    const rules = read("public/_redirects").split("\n").filter((line) => line.startsWith("/:locale/docs/blocks/") && !line.includes("/docs/blocks/install"))
    const expected = FIGMA_FAMILIES.flatMap((family) => {
      const key = family.path.split("/").at(-2)
      return [`/:locale/docs/blocks/${key} /:locale/coming-soon/${key}/ 301`, `/:locale/docs/blocks/${key}/ /:locale/coming-soon/${key}/ 301`]
    })
    expect(FIGMA_FAMILIES).toHaveLength(18)
    expect(rules).toEqual(expected)
  })

  test("each has its own Coming soon page, and none is in the sitemap", () => {
    const env = { ...process.env, NODE_ENV: "production", NEXT_PUBLIC_FREE_BLOCKS: "1", NEXT_PUBLIC_PRO_INSTALL_PAGE: "1" }
    const result = spawnSync("bun", ["-e", `
      const { default: sitemap } = await import("./app/sitemap.ts")
      console.log(JSON.stringify(sitemap().map((e) => e.url)))
    `], { cwd: docsRoot, env, encoding: "utf8" })
    const urls = JSON.parse(result.stdout.trim().split("\n").at(-1))
    for (const family of FIGMA_FAMILIES) expect(urls.filter((url) => url.includes(family.path)), family.path).toEqual([])
    expect(read("app/[locale]/(home)/coming-soon/[item]/page.tsx")).toContain("const FIGMA_ITEMS = FIGMA_FAMILIES.filter(")
  })
})
