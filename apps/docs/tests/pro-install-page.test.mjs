import { describe, expect, test } from "bun:test"
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { spawnSync } from "node:child_process"
import path from "node:path"

const docsRoot = path.resolve(import.meta.dir, "..")
const read = (file) => readFileSync(path.join(docsRoot, file), "utf8")
const PAGE_DIR = "app/[locale]/docs/blocks/install"
const PAGE = `${PAGE_DIR}/page.pro.tsx`
const PATH = "/docs/blocks/install/"

function keys(value, prefix = "") {
  if (typeof value === "string") return [prefix]
  return Object.entries(value).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k))
}

/** Runs a snippet in a fresh Bun process, so the switch is read at import time. */
function withSwitch(value, code) {
  const env = { ...process.env, NODE_ENV: "production" }
  if (value === undefined) delete env.NEXT_PUBLIC_PRO_INSTALL_PAGE
  else env.NEXT_PUBLIC_PRO_INSTALL_PAGE = value
  const result = spawnSync("bun", ["-e", code], { cwd: docsRoot, env, encoding: "utf8" })
  if (result.status !== 0) throw new Error(result.stderr)
  return JSON.parse(result.stdout.trim().split("\n").at(-1))
}

const ROUTES_SNIPPET = `
  const { routes, blocksRoutes } = await import("./lib/seo-routes.ts")
  const { default: sitemap } = await import("./app/sitemap.ts")
  console.log(JSON.stringify({
    routes: routes.map((r) => r.path),
    blocks: blocksRoutes.map((r) => ({ path: r.path, h1: r.h1, ar: r.ar.h1 })),
    sitemap: sitemap().map((e) => e.url),
  }))
`

// The page stays hidden until launch day: one build-time switch,
// NEXT_PUBLIC_PRO_INSTALL_PAGE, hides the page and the whole Blocks section.
describe("Install blocks page: the launch-day switch", () => {
  test("with the switch off, the route, the Blocks section and the sitemap entries are gone", () => {
    for (const value of [undefined, "", "0", "true"]) {
      const out = withSwitch(value, ROUTES_SNIPPET)
      expect(out.routes).not.toContain(PATH)
      expect(out.blocks).toEqual([])
      expect(out.sitemap.filter((url) => url.includes("/docs/blocks/"))).toEqual([])
    }
  })

  test("with the switch at 1, the page is a normal route in both languages", () => {
    const out = withSwitch("1", ROUTES_SNIPPET)
    expect(out.routes).toContain(PATH)
    // Install blocks stays the section's first page; the family galleries follow.
    expect(out.blocks[0]).toEqual({ path: PATH, h1: "Install blocks", ar: "تثبيت الكتل" })
    // Navbar is free in full: it is on the Free blocks page, not in this list.
    expect(out.blocks.slice(1).map((route) => route.path)).toEqual([
      "/docs/blocks/hero/",
      "/docs/blocks/pricing/",
      "/docs/blocks/footer/",
      "/docs/blocks/authentications/",
      "/docs/blocks/blog-cards/",
      "/docs/blocks/careers/",
      "/docs/blocks/contact-us/",
      "/docs/blocks/features/",
      "/docs/blocks/how-it-works/",
      "/docs/blocks/social-proof/",
      "/docs/blocks/team/",
      "/docs/blocks/video-call/",
      "/docs/blocks/faq/",
      "/docs/blocks/error-state/",
      "/docs/blocks/gallery/",
      "/docs/blocks/logo-cloud/",
      "/docs/blocks/about/",
      ...[
        "portfolio", "billing-payments", "marquee", "compare", "event", "download", "cookies", "banners",
        "product-category", "product-list", "product-overview", "product-reviews", "shopping-cart",
        "order-summary", "offers", "checkout", "marketing-banners", "gift-cards",
      ].map((key) => `/docs/blocks/${key}/`),
    ])
    expect(out.sitemap).toContain("https://fasla.smicolon.com/en/docs/blocks/install/")
    expect(out.sitemap).toContain("https://fasla.smicolon.com/ar/docs/blocks/install/")
  })

  test("next.config builds the page file only in dev or with the switch at 1", async () => {
    const { proInstallPageEnabled, default: config } = await import("../next.config.mjs")
    const { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } = await import("next/constants.js")

    expect(proInstallPageEnabled(PHASE_PRODUCTION_BUILD, {})).toBe(false)
    expect(proInstallPageEnabled(PHASE_PRODUCTION_BUILD, { NEXT_PUBLIC_PRO_INSTALL_PAGE: "0" })).toBe(false)
    expect(proInstallPageEnabled(PHASE_PRODUCTION_BUILD, { NEXT_PUBLIC_PRO_INSTALL_PAGE: "true" })).toBe(false)
    expect(proInstallPageEnabled(PHASE_PRODUCTION_BUILD, { NEXT_PUBLIC_PRO_INSTALL_PAGE: "1" })).toBe(true)
    expect(proInstallPageEnabled(PHASE_DEVELOPMENT_SERVER, {})).toBe(true)

    // The dev server always lists the extension, so the page can be reviewed,
    // and inlines the switch as a constant for the sidebar and the sitemap.
    expect(config(PHASE_DEVELOPMENT_SERVER).pageExtensions).toContain("pro.tsx")
    expect(config(PHASE_DEVELOPMENT_SERVER).env.NEXT_PUBLIC_PRO_INSTALL_PAGE).toBe("1")
    // The other extensions never change.
    expect(config(PHASE_PRODUCTION_BUILD).pageExtensions).toEqual(
      expect.arrayContaining(["js", "jsx", "mdx", "ts", "tsx"]),
    )
  })

  test("the page is the one file under the Blocks route, and it is not a plain page.tsx", () => {
    expect(statSync(path.join(docsRoot, PAGE)).isFile()).toBe(true)
    expect(readdirSync(path.join(docsRoot, PAGE_DIR))).toEqual(["page.pro.tsx"])
    expect(existsSync(path.join(docsRoot, PAGE_DIR, "page.tsx"))).toBe(false)
  })

  test("the sidebar draws the Blocks section only from the switched routes", () => {
    const sidebar = read("components/docs-sidebar.tsx")
    expect(sidebar).toContain("(blocksRoutes.length > 0 || freeRoutes.length > 0) &&")
    expect(sidebar).toContain('t("blocks")')
    // Blocks comes right after Getting started.
    expect(sidebar.indexOf("blocksRoutes.length > 0")).toBeGreaterThan(sidebar.indexOf('t("gettingStarted")'))
    expect(sidebar.indexOf("blocksRoutes.length > 0")).toBeLessThan(sidebar.indexOf("groups.map("))
  })

  test("the page's text never ships to the browser: the layout drops it from the client messages", async () => {
    const { clientMessages } = await import("../lib/pro-install-page.ts")
    const en = JSON.parse(read("messages/en.json"))
    const client = clientMessages(en)
    expect(client.docs).not.toHaveProperty("blocksInstall")
    // The gallery pages hand their client part only the labels it shows.
    expect(client.docs).not.toHaveProperty("blocksGallery")
    expect(client.docs).not.toHaveProperty("freeBlocks")
    expect(client.docs.sidebar).toEqual(en.docs.sidebar)
    expect(Object.keys(client.docs)).toHaveLength(Object.keys(en.docs).length - 3)
    expect(en.docs).toHaveProperty("blocksInstall")
    expect(en.docs).toHaveProperty("blocksGallery")
    expect(read("app/[locale]/layout.tsx")).toContain("clientMessages(await getMessages())")
  })

  test("the route and the header read the documented variable where they use it", () => {
    expect(read("lib/seo-routes.ts")).toContain(
      '...(process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? [proInstallRoute, ...galleryRoutes, ...figmaRoutes, ...templateRoutes] : []),'
    )
    expect(read("components/site-header.tsx")).toContain('process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1"')
    expect(read("lib/pro-install-page.ts")).toContain(`"${PATH}"`)
  })
})

describe("Install blocks page: content", () => {
  const page = read(PAGE)
  const en = JSON.parse(read("messages/en.json"))
  const ar = JSON.parse(read("messages/ar.json"))

  test("every message exists in English and Arabic", () => {
    expect(keys(ar.docs.blocksInstall).sort()).toEqual(keys(en.docs.blocksInstall).sort())
    expect(en.docs.sidebar.blocks).toBe("Blocks")
    expect(ar.docs.sidebar.blocks).toBe("الكتل")
  })

  test("uses the tested commands and the real example block and template", () => {
    for (const line of [
      'const EXAMPLE_BLOCK = "navbar-default"',
      'const EXAMPLE_TEMPLATE = "mahaam"',
      '"npx @smicolon/fasla-ui@latest init"',
      "https://fasla-pro.smicolon.com/r/{name}.json",
      '"Authorization": "Bearer \\${FASLA_PRO_TOKEN}"',
      '"FASLA_PRO_TOKEN=fpro_…"',
      "npx shadcn@latest add @fasla-pro/${EXAMPLE_BLOCK}",
      "npx shadcn@latest add @fasla-pro/${EXAMPLE_TEMPLATE}",
      "${ADD_BLOCK} --yes --overwrite",
      '"npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json"',
      `'git add -A && git commit -m "Before Fasla Pro"'`,
    ]) {
      expect(page).toContain(line)
    }
  })

  test("shows every command in the shared code block with its copy button", () => {
    expect(page).toContain('import { CodeBlock } from "@/components/component-preview"')
    expect(page).not.toContain("<pre")
    expect(page.match(/<CodeBlock language=/g)).toHaveLength(9)
  })

  test("the Next.js 16 font note sits after the theme step, with the tested line", () => {
    for (const messages of [en, ar]) {
      const note = messages.docs.blocksInstall.existing.font
      expect(note).toContain("<code>shadcn init</code>")
      expect(note).toContain("<code>--font-sans: var(--font-sans);</code>")
      expect(note).toContain("<code>--font-sans: var(--font-geist-sans);</code>")
      expect(note).toContain("<code>app/globals.css</code>")
      expect(note).toContain("Next.js 16")
    }
    expect(en.docs.blocksInstall.new).not.toHaveProperty("font")
    expect(page.indexOf('"existing.font"')).toBeGreaterThan(page.indexOf('"existing.theme"'))
    expect(page.indexOf('"existing.font"')).toBeLessThan(page.indexOf('"existing.registry"'))
  })

  test("templates are installable: the template section is there, the old limit is gone", () => {
    expect(en.docs.blocksInstall.template.title).toBe("Install a template")
    expect(ar.docs.blocksInstall.template.title).toBe("تثبيت قالب")
    expect(en.docs.blocksInstall.template.photos).toBe(
      "The template’s sample photos are loaded from Fasla’s server (assets.smicolon.com). Before you go live, replace them with your own photos or host them yourself.",
    )
    expect(ar.docs.blocksInstall.template.photos).toBe(
      "تُحمَّل الصور التجريبية للقالب من خادم فاصلة (assets.smicolon.com). قبل النشر، استبدلها بصورك أو استضفها بنفسك.",
    )
    expect(Object.keys(en.docs.blocksInstall.limits)).toEqual(["title", "monorepo"])
    const all = JSON.stringify([en.docs.blocksInstall, ar.docs.blocksInstall])
    expect(all).not.toMatch(/not available through the registry|غير متاحة عبر السجل|ship no images|من دون صور/)
  })
})

// "Blocks" in the docs header opens the Install blocks page once its switch is
// on; with the switch off the header is as it was, on Coming soon. "Templates"
// is never changed.
describe("Install blocks page: the docs header's Blocks link", () => {
  const LINK_SNIPPET = `
    const { blocksLink } = await import("./lib/pro-install-page.ts")
    const on = process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1"
    console.log(JSON.stringify({ en: blocksLink("en", on), ar: blocksLink("ar", on) }))
  `

  test("switch off: both languages still open Coming soon", () => {
    for (const value of [undefined, "", "0", "true"]) {
      expect(withSwitch(value, LINK_SNIPPET)).toEqual({ en: "/en/coming-soon/", ar: "/ar/coming-soon/" })
    }
  })

  test("switch on: both languages open the Install blocks page", () => {
    expect(withSwitch("1", LINK_SNIPPET)).toEqual({ en: "/en/docs/blocks/install/", ar: "/ar/docs/blocks/install/" })
  })

  test("blocksLink takes the state as an argument, too", async () => {
    const { blocksLink } = await import("../lib/pro-install-page.ts")
    expect(blocksLink("en", true)).toBe("/en/docs/blocks/install/")
    expect(blocksLink("ar", false)).toBe("/ar/coming-soon/")
    const { proSectionLink } = await import("../lib/pro-install-page.ts")
    expect(proSectionLink("ar", "/docs/templates/mahaam/", true)).toBe("/ar/docs/templates/mahaam/")
    expect(proSectionLink("en", "/docs/blocks/hero/", false)).toBe("/en/coming-soon/")
  })

  test("the header uses it for the bar and the phone menu, and leaves Templates on Coming soon", () => {
    const header = read("components/site-header.tsx")
    expect(header).toContain('const blocksHref = blocksLink(locale, process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1")')
    expect(header.match(/href=\{blocksHref\}/g)).toHaveLength(1)
    expect(header).toContain("{ href: blocksHref, label: t(\"blocks\") }")
    expect(header).toContain('{ href: p("/coming-soon/"), label: t("templates") }')
    expect(header).toMatch(/href=\{p\("\/coming-soon\/"\)\}\s+className="[^"]*"\s*>\s*\{t\("templates"\)\}/)
  })
})

// The home page's header and the footer (shared by the home and Coming soon
// pages) follow the same switch as the docs header: Coming soon while it is
// off, the Install blocks page once it is on. "Templates" never changes.
describe("Install blocks page: the landing header and footer Blocks link", () => {
  const FILES = ["app/[locale]/(home)/_components/landing-nav.tsx", "app/[locale]/(home)/_components/landing-footer.tsx"]

  test("both are tied to the switch through blocksLink, written inline", () => {
    for (const file of FILES) {
      const source = read(file)
      expect(source, file).toContain('const blocksHref = blocksLink(locale, process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1")')
      expect(source, file).not.toMatch(/landingLinks\.blocks\(/)
      expect(source, file).toMatch(/href=\{blocksHref\}/)
    }
    expect(read(FILES[0])).toContain('{ href: blocksHref, label: t("blocks") }')
  })

  test("Templates stays on Coming soon in both", () => {
    for (const file of FILES) expect(read(file), file).toMatch(/landingLinks\.templates\(locale\)/)
    expect(read(FILES[0])).toContain('{ href: landingLinks.templates(locale), label: t("templates") }')
  })

  const LANDING_SNIPPET = `
    const { blocksLink } = await import("./lib/pro-install-page.ts")
    const { landingLinks } = await import("./app/[locale]/(home)/_components/links.ts")
    const on = process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1"
    console.log(JSON.stringify(["en", "ar"].map((l) => ({ blocks: blocksLink(l, on), templates: landingLinks.templates(l) }))))
  `

  test("switch off: Blocks and Templates both open Coming soon, as today", () => {
    for (const value of [undefined, "", "0", "true"]) {
      expect(withSwitch(value, LANDING_SNIPPET)).toEqual([
        { blocks: "/en/coming-soon/", templates: "/en/coming-soon/" },
        { blocks: "/ar/coming-soon/", templates: "/ar/coming-soon/" },
      ])
    }
  })

  test("switch on: Blocks opens the Install blocks page, Templates stays on Coming soon", () => {
    expect(withSwitch("1", LANDING_SNIPPET)).toEqual([
      { blocks: "/en/docs/blocks/install/", templates: "/en/coming-soon/" },
      { blocks: "/ar/docs/blocks/install/", templates: "/ar/coming-soon/" },
    ])
  })

  // The Pro section of the home page: the 14 block cards and "Browse all
  // blocks" all go through landingLinks.blocks, so they follow the switch too.
  // The template rail keeps landingLinks.templates.
  test("the Pro section's block links go through landingLinks.blocks, which follows the switch", () => {
    const links = read("app/[locale]/(home)/_components/links.ts")
    expect(links).toContain('blocks: (locale: string) => blocksLink(locale, process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1")')
    const showcase = read("app/[locale]/(home)/_components/pro-showcase.tsx")
    // The cards go through cardHref (the 11 with a family take landingLinks.blocks,
    // the 5 without one their own Coming soon page); "Browse all blocks" takes it directly.
    expect(showcase.match(/href=\{landingLinks\.blocks\(locale\)\}/g)).toHaveLength(1)
    expect(showcase).toContain("href={cardHref(key, locale)}")
    expect(showcase).toContain(": landingLinks.blocks(locale)")
    expect(showcase).toMatch(/<Link href=\{landingLinks\.blocks\(locale\)\}>\s*\{t\("all"\)\}/)
    expect(read("app/[locale]/(home)/_components/pro-template-rail.tsx")).not.toContain("landingLinks.blocks")
  })

  const SHOWCASE_SNIPPET = `
    const { landingLinks } = await import("./app/[locale]/(home)/_components/links.ts")
    console.log(JSON.stringify(["en", "ar"].map((l) => ({ blocks: landingLinks.blocks(l), templates: landingLinks.templates(l), pro: landingLinks.pro(l), team: landingLinks.team(l) }))))
  `

  test("switch off: landingLinks.blocks is Coming soon, as today", () => {
    for (const value of [undefined, "", "0", "true"]) {
      expect(withSwitch(value, SHOWCASE_SNIPPET)).toEqual(
        ["en", "ar"].map((l) => ({ blocks: `/${l}/coming-soon/`, templates: `/${l}/coming-soon/`, pro: `/${l}/coming-soon/`, team: `/${l}/coming-soon/` })),
      )
    }
  })

  test("switch on: landingLinks.blocks is the Install blocks page; templates, pro and team stay on Coming soon", () => {
    expect(withSwitch("1", SHOWCASE_SNIPPET)).toEqual(
      ["en", "ar"].map((l) => ({ blocks: `/${l}/docs/blocks/install/`, templates: `/${l}/coming-soon/`, pro: `/${l}/coming-soon/`, team: `/${l}/coming-soon/` })),
    )
  })
})

describe("Install blocks page: the pause button sentence", () => {
  test("says the button is in the navbar and, on a phone, in the menu", () => {
    const en = JSON.parse(read("messages/en.json")).docs.blocksInstall.template.pause
    const ar = JSON.parse(read("messages/ar.json")).docs.blocksInstall.template.pause
    expect(en).toBe("The template has its own pause button for its motion: in the navbar, and in the menu on a phone.")
    expect(ar).toBe("في القالب زر خاص لإيقاف حركته: في شريط التنقل، وفي القائمة على الهاتف.")
  })
})

describe("Install blocks page: Arabic wording", () => {
  const ar = JSON.parse(read("messages/ar.json")).docs.blocksInstall
  const text = JSON.stringify(ar)

  test("says الكتل / كتلة, never بلوك", () => {
    expect(text).not.toMatch(/بلوك/)
    expect(ar.lead).toContain("كتل فاصلة Pro")
    expect(ar.new.add).toBe("4. ثبّت كتلة.")
  })

  test("names the plans as the legal pages do", () => {
    expect(ar.requirements.plan.startsWith("الخطة الاحترافية أو خطة الفريق،")).toBe(true)
  })

  test("the template section: no «المميزة», Mahaam in prose, mahaam only in the command", () => {
    expect(ar.template.folder).toBe("تُثبَّت القوالب، مثل <bdi>Mahaam</bdi>، في المجلد <code>components/templates/</code>.")
    expect(text).not.toContain("المميزة")
    expect(text).not.toContain("mahaam")
    expect(read(PAGE)).toContain('const EXAMPLE_TEMPLATE = "mahaam"')
    const enText = JSON.stringify(JSON.parse(read("messages/en.json")).docs.blocksInstall)
    expect(enText).toContain("such as Mahaam,")
    expect(enText).not.toContain("mahaam")
  })

  // A list of Latin names in an Arabic sentence reads backwards when the names
  // and their commas form one left-to-right run, so each name is isolated.
  test("the technologies list isolates every Latin name, with Arabic commas between", () => {
    const body = ar.requirements.body
    for (const name of ["React", "TypeScript", "Tailwind CSS 4", "shadcn/ui", "Next.js 16", "Vite", "shadcn"]) {
      expect(body).toContain(`<bdi>${name}</bdi>`)
    }
    expect(body).toContain("<bdi>React</bdi>، <bdi>TypeScript</bdi>، <bdi>Tailwind CSS 4</bdi>، <bdi>shadcn/ui</bdi>")
    // No bare Latin outside a tag, and no و glued to a Latin word.
    expect(body.replace(/<bdi>.*?<\/bdi>/g, "")).not.toMatch(/[A-Za-z]/)
    expect(body).not.toMatch(/و(?=<|[A-Za-z])/)
    // The page turns <bdi> into an isolated left-to-right element.
    expect(read(PAGE)).toContain('bdi: (chunks: React.ReactNode) => <bdi dir="ltr">{chunks}</bdi>')
    expect(read(PAGE)).toContain('i.rich("requirements.body", code)')
  })
})

// The site writes the American spelling.
describe("Spelling: license", () => {
  test("no British licence in the docs messages, pages, components or tests", () => {
    const offenders = []
    const walk = (dir) => {
      for (const entry of readdirSync(path.join(docsRoot, dir), { withFileTypes: true })) {
        const rel = path.join(dir, entry.name)
        if (entry.isDirectory()) walk(rel)
        else if (/\.(json|tsx?|mjs|mdx?)$/.test(entry.name) && /licence/i.test(read(rel))) offenders.push(rel)
      }
    }
    for (const dir of ["messages", "app", "components", "lib"]) walk(dir)
    // This file names the British spelling on purpose; the other tests must not.
    for (const file of readdirSync(path.join(docsRoot, "tests"))) {
      if (file !== "pro-install-page.test.mjs" && /licence/i.test(read(`tests/${file}`))) offenders.push(`tests/${file}`)
    }
    expect(offenders).toEqual([])
  })
})
