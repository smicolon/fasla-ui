import { describe, expect, test } from "bun:test"
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { spawnSync } from "node:child_process"
import path from "node:path"

const docsRoot = path.resolve(import.meta.dir, "..")
const read = (file) => readFileSync(path.join(docsRoot, file), "utf8")
const PAGE_DIR = "app/[locale]/docs/install-pro-blocks"
const PAGE = `${PAGE_DIR}/page.pro.tsx`
const PATH = "/docs/install-pro-blocks/"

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
  const { routes, blocksRoutes, docsPageRoutes } = await import("./lib/seo-routes.ts")
  const { default: sitemap } = await import("./app/sitemap.ts")
  console.log(JSON.stringify({
    routes: routes.map((r) => r.path),
    blocks: blocksRoutes.map((r) => ({ path: r.path, h1: r.h1, ar: r.ar.h1 })),
    docs: docsPageRoutes.map((r) => ({ path: r.path, h1: r.h1, ar: r.ar.h1 })),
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
      // Only the free agent guide is left of the Docs section's extra pages.
      expect(out.docs.map((route) => route.path)).toEqual(["/docs/agent-guide/", "/docs/get-the-figma-file/"])
      expect(out.routes).not.toContain("/docs/agent-guide-pro/")
      expect(out.sitemap.filter((url) => url.includes("/docs/blocks/"))).toEqual([])
    }
  })

  test("with the switch at 1, the page is a normal route in both languages", () => {
    const out = withSwitch("1", ROUTES_SNIPPET)
    expect(out.routes).toContain(PATH)
    // The page is in the Docs section now (kind "docs"), not in the Blocks list: the family galleries come first.
    expect(out.docs).toEqual([
      { path: PATH, h1: "Install Pro blocks", ar: "تثبيت كتل Pro" },
      { path: "/docs/agent-guide/", h1: "Agent guide (Free)", ar: "دليل الوكيل (المجاني)" },
      { path: "/docs/agent-guide-pro/", h1: "Agent guide (Pro)", ar: "دليل الوكيل (Pro)" },
      { path: "/docs/get-the-figma-file/", h1: "Get the Figma file", ar: "الحصول على ملف Figma" },
    ])
    expect(out.blocks.map((route) => route.path)).not.toContain(PATH)
    // Navbar is free in full: it is on the Free blocks page, not in this list.
    expect(out.blocks.map((route) => route.path)).toEqual([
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
    expect(out.sitemap).toContain("https://fasla.smicolon.com/en/docs/install-pro-blocks/")
    expect(out.sitemap).toContain("https://fasla.smicolon.com/ar/docs/install-pro-blocks/")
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

  test("the sidebar's Blocks section is drawn only from the switched routes", () => {
    const sidebar = read("components/docs-sidebar.tsx")
    expect(sidebar).toContain('title: t("blocks"),')
    // Install blocks comes only with the Pro routes; with the Free blocks switch alone, the family pages.
    expect(sidebar).toContain("items: (blocksRoutes.length === 0 ? freeFamilyPageRoutes : withNavbar(proBlocks)).map((route) => ({")
  })

  test("the page's text never ships to the browser: the layout drops it from the client messages", async () => {
    const { clientMessages } = await import("../lib/pro-install-page.ts")
    const en = JSON.parse(read("messages/en.json"))
    const client = clientMessages(en)
    expect(client.docs).not.toHaveProperty("blocksInstall")
    // The gallery pages hand their client part only the labels it shows.
    expect(client.docs).not.toHaveProperty("blocksGallery")
    expect(client.docs).not.toHaveProperty("freeBlocks")
    expect(client.docs).not.toHaveProperty("templates")
    // The two Pro pages' and the free blocks page's text stay on the server too.
    expect(client.docs).not.toHaveProperty("agentGuidePro")
    expect(client.docs).not.toHaveProperty("installFreeBlocks")
    // The free agent guide's text is ordinary page text and does go to the browser.
    expect(client.docs).toHaveProperty("agentGuide")
    expect(client.docs.sidebar).toEqual(en.docs.sidebar)
    expect(Object.keys(client.docs)).toHaveLength(Object.keys(en.docs).length - 6)
    expect(en.docs).toHaveProperty("blocksInstall")
    expect(en.docs).toHaveProperty("blocksGallery")
    expect(read("app/[locale]/layout.tsx")).toContain("clientMessages(await getMessages())")
  })

  test("the route and the header read the documented variable where they use it", () => {
    const routes = read("lib/seo-routes.ts")
    expect(routes).toContain('...(process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1"')
    expect(routes).toContain('...(process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? [proInstallRoute] : []),')
    expect(routes).toContain('...(process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? [agentGuideProRoute] : []),')
    expect(routes).toContain('...(process.env.NEXT_PUBLIC_FREE_BLOCKS === "1" ? [installFreeBlocksRoute] : []),')
    expect(routes).toContain("...galleryRoutes,\n        ...figmaRoutes,\n        ...templateRoutes,")
    expect(routes).toContain(': process.env.NEXT_PUBLIC_FREE_BLOCKS === "1"\n      ? freeFamilyRoutes\n      : []),')
    expect(read("components/site-header.tsx")).toContain('process.env.NEXT_PUBLIC_FREE_BLOCKS === "1"')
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

  test("uses the tested commands and a real Pro example block", () => {
    for (const line of [
      'const EXAMPLE_BLOCK = "hero-editorial-arch"',
      '"npx @smicolon/fasla-ui@latest init"',
      "https://fasla-pro.smicolon.com/r/{name}.json",
      '"Authorization": "Bearer \\${FASLA_PRO_TOKEN}"',
      '"FASLA_PRO_TOKEN=fpro_…"',
      "npx shadcn@latest add @fasla-pro/${EXAMPLE_BLOCK}",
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
    expect(page.match(/<CodeBlock language=/g)).toHaveLength(10)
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

  test("init is described as asking questions in a terminal, with the non-interactive command shown", () => {
    for (const messages of [en, ar]) {
      const { body, initCi } = messages.docs.blocksInstall.new
      expect(body).not.toMatch(/no questions|ولا تظهر أسئلة/)
      expect(body).toContain("<code>init</code>")
      for (const flag of ["--yes", "--path", "--style", "--theme"]) expect(initCi).toContain(`<code>${flag}</code>`)
    }
    expect(page).toContain('const INIT_CI = "npx @smicolon/fasla-ui@latest init --yes --theme fasla"')
    expect(page).toContain('i.rich("new.initCi", code)')
    expect(page.indexOf("{INIT_CI}")).toBeGreaterThan(page.indexOf("{INIT}</CodeBlock>"))
    expect(page.indexOf("{INIT_CI}")).toBeLessThan(page.indexOf("{REGISTRY_ENTRY}"))
  })

  // The registry Worker's codes and statuses (apps/pro-registry/src/messages.ts in the private repo).
  test("the error table lists every error a buyer can meet, with the Worker's codes and statuses", () => {
    const rows = [
      ["noEnv", "requires the following environment variables: FASLA_PRO_TOKEN"],
      ["missing", "missing_token (401)"],
      ["invalid", "invalid_token (401)"],
      ["https", "https_required (400)"],
      ["inactive", "inactive (403)"],
      ["notFound", "not_found (404)"],
      ["rateLimited", "rate_limited (429)"],
      ["unavailable", "unavailable (503)"],
    ]
    for (const [key, message] of rows) {
      expect(page).toContain(`{ key: "${key}", message: "${message}" }`)
      for (const messages of [en, ar]) {
        expect(messages.docs.blocksInstall.trouble[key].meaning.length).toBeGreaterThan(0)
        expect(messages.docs.blocksInstall.trouble[key].action.length).toBeGreaterThan(0)
      }
    }
    expect(page.match(/\{ key: "\w+", message: /g)).toHaveLength(rows.length)
  })

  test("Arabic error rows keep error codes out of the sentences and have no bracketed English word", () => {
    const rows = Object.values(JSON.parse(read("messages/ar.json")).docs.blocksInstall.trouble).filter((row) => typeof row === "object")
    const trouble = rows.map((row) => `${row.meaning} ${row.action}`).join(" ")
    expect(trouble).not.toMatch(/\([A-Za-z]/)
    expect(trouble).not.toMatch(/inactive|not_found|rate_limited|unavailable/)
  })

  test("has no template step until a Pro template has code (Mahaam is free), and the example is no free block", async () => {
    const { FREE_TYPES } = await import("../lib/free-blocks.ts")
    expect(en.docs.blocksInstall).not.toHaveProperty("template")
    expect(ar.docs.blocksInstall).not.toHaveProperty("template")
    expect(page).not.toMatch(/EXAMPLE_TEMPLATE|ADD_TEMPLATE|"template\./)
    expect(page).not.toContain("@fasla-pro/mahaam")
    expect(FREE_TYPES.map((type) => type.slug)).not.toContain("hero-editorial-arch")
    expect(Object.keys(en.docs.blocksInstall.limits)).toEqual(["title", "monorepo"])
    const all = JSON.stringify([en.docs.blocksInstall, ar.docs.blocksInstall])
    expect(all).not.toMatch(/not available through the registry|غير متاحة عبر السجل|ship no images|من دون صور/)
  })
})

// Her decision of 2026-11-30: "Blocks" (the docs header, the home page's header
// and footer, "Browse all blocks") opens the Free blocks page, and "Templates"
// (the same places, "See all templates") the templates page, once the Free
// blocks switch is on; with it off, Coming soon. The Pro switch plays no part.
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

const LINKS_SNIPPET = `
  const { landingLinks } = await import("./app/[locale]/(home)/_components/links.ts")
  console.log(JSON.stringify(["en", "ar"].map((l) => ({ blocks: landingLinks.blocks(l), templates: landingLinks.templates(l), pro: landingLinks.pro(l), team: landingLinks.team(l) }))))
`

describe("Blocks and Templates links: the Free blocks switch", () => {
  test("blocksLink and templatesLink take the state as an argument", async () => {
    const { blocksLink, templatesLink } = await import("../lib/pro-install-page.ts")
    // Round 7: the first block page, Navbar's family page, as Components opens the first component page.
    expect(blocksLink("en", true)).toBe("/en/docs/blocks/navbar/")
    expect(blocksLink("ar", false)).toBe("/ar/coming-soon/")
    expect(templatesLink("ar", true)).toBe("/ar/docs/templates/")
    expect(templatesLink("en", false)).toBe("/en/coming-soon/")
  })

  test("switch off: Blocks and Templates open Coming soon; Pro and Team open it too unless the Pro switch is 1 (launch day)", () => {
    for (const [free, pro] of [[undefined, undefined], ["0", "0"], ["true", "true"], [undefined, ""]]) {
      expect(withSwitches(free, pro, LINKS_SNIPPET), `${free} ${pro}`).toEqual(
        ["en", "ar"].map((l) => ({ blocks: `/${l}/coming-soon/`, templates: `/${l}/coming-soon/`, pro: `/${l}/coming-soon/`, team: `/${l}/coming-soon/` })),
      )
    }
    // The Pro switch alone changes Pro and Team, not Blocks and Templates.
    expect(withSwitches("0", "1", LINKS_SNIPPET)).toEqual(
      ["en", "ar"].map((l) => ({
        blocks: `/${l}/coming-soon/`,
        templates: `/${l}/coming-soon/`,
        pro: `https://fasla-app.smicolon.com/${l}/buy?plan=pro`,
        team: `https://fasla-app.smicolon.com/${l}/buy?plan=team`,
      })),
    )
  })

  test("Free blocks switch on: Navbar's family page and the templates page; Pro and Team on Coming soon until the Pro switch is 1", () => {
    expect(withSwitches("1", undefined, LINKS_SNIPPET)).toEqual(
      ["en", "ar"].map((l) => ({ blocks: `/${l}/docs/blocks/navbar/`, templates: `/${l}/docs/templates/`, pro: `/${l}/coming-soon/`, team: `/${l}/coming-soon/` })),
    )
    expect(withSwitches("1", "1", LINKS_SNIPPET)).toEqual(
      ["en", "ar"].map((l) => ({
        blocks: `/${l}/docs/blocks/navbar/`,
        templates: `/${l}/docs/templates/`,
        pro: `https://fasla-app.smicolon.com/${l}/buy?plan=pro`,
        team: `https://fasla-app.smicolon.com/${l}/buy?plan=team`,
      })),
    )
  })

  test("the docs header uses both, in the bar and the phone menu, written inline", () => {
    const header = read("components/site-header.tsx")
    expect(header).toContain('const blocksHref = blocksLink(locale, process.env.NEXT_PUBLIC_FREE_BLOCKS === "1")')
    expect(header).toContain('const templatesHref = templatesLink(locale, process.env.NEXT_PUBLIC_FREE_BLOCKS === "1")')
    expect(header.match(/href=\{blocksHref\}/g)).toHaveLength(1)
    expect(header.match(/href=\{templatesHref\}/g)).toHaveLength(1)
    expect(header).toContain('{ href: blocksHref, label: t("blocks") }')
    expect(header).toContain('{ href: templatesHref, label: t("templates") }')
    expect(header).not.toContain('p("/coming-soon/")')
  })

  test("the home page's header and footer use blocksLink inline, and landingLinks.templates", () => {
    for (const file of ["app/[locale]/(home)/_components/landing-nav.tsx", "app/[locale]/(home)/_components/landing-footer.tsx"]) {
      const source = read(file)
      expect(source, file).toContain('const blocksHref = blocksLink(locale, process.env.NEXT_PUBLIC_FREE_BLOCKS === "1")')
      expect(source, file).toMatch(/href=\{blocksHref\}/)
      expect(source, file).toMatch(/landingLinks\.templates\(locale\)/)
    }
    const links = read("app/[locale]/(home)/_components/links.ts")
    expect(links).toContain('blocks: (locale: string) => blocksLink(locale, process.env.NEXT_PUBLIC_FREE_BLOCKS === "1")')
    expect(links).toContain('templates: (locale: string) => templatesLink(locale, process.env.NEXT_PUBLIC_FREE_BLOCKS === "1")')
  })

  test('"Browse all blocks" goes through landingLinks.blocks; the rail\'s "See all templates" through landingLinks.templates', () => {
    const showcase = read("app/[locale]/(home)/_components/pro-showcase.tsx")
    expect(showcase).toMatch(/<Link href=\{landingLinks\.blocks\(locale\)\}>\s*\{t\("all"\)\}/)
    expect(showcase.match(/landingLinks\.blocks\(/g)).toHaveLength(1)
    const rail = read("app/[locale]/(home)/_components/pro-template-rail.tsx")
    expect(rail).toContain('<Link href={landingLinks.templates(locale)}>{t("all")}</Link>')
    expect(rail).not.toContain("landingLinks.blocks")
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

  test("no «المميزة», and Mahaam is named nowhere on the page now that it is free", () => {
    expect(text).not.toContain("المميزة")
    expect(text).not.toMatch(/mahaam|Mahaam/)
    const enText = JSON.stringify(JSON.parse(read("messages/en.json")).docs.blocksInstall)
    expect(enText).not.toMatch(/mahaam|Mahaam/)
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

// The page renders its messages through i() or i.rich(). A message with <code>,
// <bdi> or a {placeholder} sent through plain i() prints the tag as visible text.
// This renders the real page component, in a fresh Bun process with the switch
// on, for both languages; only the request-scoped next-intl server calls (backed
// by real translators over the real messages) and the client CodeBlock are stood in.
const RENDER_PAGE = `
  const { mock } = await import("bun:test")
  const { readFileSync } = await import("node:fs")
  const { createElement } = await import("react")
  const { renderToStaticMarkup } = await import("react-dom/server")
  const { createTranslator } = await import("next-intl")
  let current = "en"
  mock.module("next-intl/server", () => ({
    setRequestLocale: () => {},
    getTranslations: async (namespace) =>
      createTranslator({ locale: current, messages: JSON.parse(readFileSync("./messages/" + current + ".json", "utf8")), namespace }),
  }))
  mock.module("@/components/component-preview", () => ({ CodeBlock: ({ children }) => createElement("pre", null, children) }))
  const { default: Page } = await import("./app/[locale]/docs/install-pro-blocks/page.pro.tsx")
  const out = {}
  for (const locale of ["en", "ar"]) {
    current = locale
    out[locale] = renderToStaticMarkup(await Page({ params: Promise.resolve({ locale }) }))
  }
  console.log(JSON.stringify(out))
`

describe("Install blocks page: rendered text", () => {
  const html = withSwitch("1", RENDER_PAGE)

  for (const locale of ["en", "ar"]) {
    test(`${locale}: no escaped tag or unfilled placeholder shows as visible text`, () => {
      const page = html[locale]
      expect(page.length).toBeGreaterThan(5000)
      // Escaped markup: a message tag printed instead of rendered.
      expect(page).not.toMatch(/&lt;\/?(code|bdi)\b/i)
      expect(page).not.toMatch(/&lt;\/?[a-z][a-z0-9-]*[\s/&]/i)
      // Visible text only: the command blocks (<pre>) legitimately hold braces such as {name}.
      const visible = page.replace(/<pre[\s\S]*?<\/pre>/g, " ").replace(/<[^>]+>/g, " ")
      expect(visible).not.toMatch(/[<>]/)
      expect(visible).not.toMatch(/\{\w+\}/)
    })

    test(`${locale}: the messages' tags render as elements`, () => {
      const page = html[locale]
      expect(page).toContain("<code")
      // new.body names init and components.json in code pills.
      expect(page).toMatch(/<code[^>]*>init<\/code>/)
      expect(page).toMatch(/<code[^>]*>components\.json<\/code>/)
      // The support address is filled into the inactive row.
      expect(page).toContain("support@smicolon.com")
    })
  }

  test("ar: the Latin names in new.body sit in isolated left-to-right elements", () => {
    expect(html.ar).toMatch(/<bdi dir="ltr">shadcn<\/bdi>/)
  })
})

// The section on Fasla's own command (CLI 0.11.0).
describe("Install Pro blocks page: the Fasla command section", () => {
  const page = read(PAGE)
  const en = JSON.parse(read("messages/en.json")).docs.blocksInstall.fasla
  const ar = JSON.parse(read("messages/ar.json")).docs.blocksInstall.fasla

  test("shows the command with @latest and a Pro item, after the existing-project steps and before CI", () => {
    expect(page).toContain("const ADD_FASLA = `npx @smicolon/fasla-ui@latest add @fasla-pro/${EXAMPLE_BLOCK}`")
    expect(page.indexOf('i("fasla.title")')).toBeGreaterThan(page.indexOf('i("existing.title")'))
    expect(page.indexOf('i("fasla.title")')).toBeLessThan(page.indexOf('i("ci.title")'))
  })

  test("five keys in both languages; the token follows the standard sentence", () => {
    expect(Object.keys(en)).toEqual(["title", "body", "token", "same", "safe"])
    expect(Object.keys(ar)).toEqual(Object.keys(en))
    for (const text of [JSON.stringify(en), JSON.stringify(ar)]) {
      expect(text).toContain("FASLA_PRO_TOKEN")
      expect(text).toContain("<code>.env.local</code>")
      expect(text).not.toMatch(/components\.json/)
      expect(text).not.toMatch(/fpro_[A-Za-z0-9]/)
    }
  })

  test("the text lives in docs.blocksInstall, which the browser payload drops", async () => {
    const { clientMessages } = await import("../lib/pro-install-page.ts")
    const messages = JSON.parse(read("messages/en.json"))
    expect(clientMessages(messages).docs).not.toHaveProperty("blocksInstall")
  })
})

describe("the token sentence is the same everywhere", () => {
  const en = JSON.parse(read("messages/en.json")).docs.blocksInstall
  const ar = JSON.parse(read("messages/ar.json")).docs.blocksInstall
  const EN = "Set <code>FASLA_PRO_TOKEN</code> as an environment variable (or in <code>.env.local</code>; never commit it)."
  const AR = "اضبط <code>FASLA_PRO_TOKEN</code> بوصفه متغيّر بيئة (أو في الملف <code>.env.local</code>؛ ولا تضفه إلى git أبدًا)."
  test("new project, existing project, Fasla command and the error table use it, in both languages", () => {
    for (const [messages, sentence] of [[en, EN], [ar, AR]]) {
      expect(messages.new.token).toContain(sentence)
      expect(messages.existing.registry).toContain(sentence)
      expect(messages.fasla.token).toContain(sentence)
      expect(messages.trouble.noEnv.action).toContain(sentence)
    }
  })
})
