import { describe, expect, test } from "bun:test"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { spawnSync } from "node:child_process"
import path from "node:path"

const docsRoot = path.resolve(import.meta.dir, "..")
const read = (file) => readFileSync(path.join(docsRoot, file), "utf8")
const en = JSON.parse(read("messages/en.json"))
const ar = JSON.parse(read("messages/ar.json"))

/** Runs a snippet in a fresh Bun process, so the switches are read at import time. */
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

function keys(value, prefix = "") {
  if (typeof value === "string") return [prefix]
  return Object.entries(value).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k))
}

const DOCS = `
  const { docsPageRoutes, routes } = await import("./lib/seo-routes.ts")
  const { default: sitemap } = await import("./app/sitemap.ts")
  console.log(JSON.stringify({
    en: docsPageRoutes.map((r) => r.h1),
    ar: docsPageRoutes.map((r) => r.ar.h1),
    paths: docsPageRoutes.map((r) => r.path),
    routes: routes.map((r) => r.path),
    sitemap: sitemap().map((e) => e.url),
  }))
`

// Her decision of 2026-12-08: the Docs sidebar is Introduction, Install free
// components, Install free blocks, Install Pro blocks, Agent guide (Free), Agent guide (Pro) and,
// last (2026-12-10), Get the Figma file, which is always built; the pages behind a switch are hidden while it is off.
describe("Docs section: the sidebar's pages and their switches", () => {
  test("both switches off: only the free agent guide follows Install free components", () => {
    const out = withSwitches(undefined, undefined, DOCS)
    expect(out.en).toEqual(["Agent guide (Free)", "Get the Figma file"])
    expect(out.routes).not.toContain("/docs/install-blocks/")
    expect(out.routes).not.toContain("/docs/install-pro-blocks/")
    expect(out.routes).toContain("/docs/get-the-figma-file/")
    expect(out.routes).not.toContain("/docs/agent-guide-pro/")
  })

  test("Free blocks switch alone: Install free blocks comes first, no Pro page", () => {
    const out = withSwitches("1", undefined, DOCS)
    expect(out.en).toEqual(["Install free blocks", "Agent guide (Free)", "Get the Figma file"])
    expect(out.ar).toEqual(["تثبيت الكتل المجانية", "دليل الوكيل (المجاني)", "الحصول على ملف Figma"])
  })

  test("Pro switch alone: no Install free blocks page", () => {
    const out = withSwitches(undefined, "1", DOCS)
    expect(out.en).toEqual(["Install Pro blocks", "Agent guide (Free)", "Agent guide (Pro)", "Get the Figma file"])
  })

  test("both on: the seven items in her order, in both languages, with the same paths", () => {
    const out = withSwitches("1", "1", DOCS)
    expect(out.en).toEqual(["Install free blocks", "Install Pro blocks", "Agent guide (Free)", "Agent guide (Pro)", "Get the Figma file"])
    expect(out.ar).toEqual(["تثبيت الكتل المجانية", "تثبيت كتل Pro", "دليل الوكيل (المجاني)", "دليل الوكيل (Pro)", "الحصول على ملف Figma"])
    expect(out.paths).toEqual(["/docs/install-blocks/", "/docs/install-pro-blocks/", "/docs/agent-guide/", "/docs/agent-guide-pro/", "/docs/get-the-figma-file/"])
    for (const route of out.paths) {
      expect(out.sitemap).toContain(`https://fasla.smicolon.com/en${route}`)
      expect(out.sitemap).toContain(`https://fasla.smicolon.com/ar${route}`)
    }
  })

  test("the first two items are Introduction and Install free components, named in both languages", () => {
    expect(en.docs.sidebar.introduction).toBe("Introduction")
    expect(en.docs.sidebar.installation).toBe("Install free components")
    expect(ar.docs.sidebar.introduction).toBe("مقدّمة")
    expect(ar.docs.sidebar.installation).toBe("تثبيت المكوّنات المجانية")
    expect(en.docs.installation.title).toBe(en.docs.sidebar.installation)
    expect(ar.docs.installation.title).toBe(ar.docs.sidebar.installation)
    const sidebar = read("components/docs-sidebar.tsx")
    expect(sidebar.indexOf('t("introduction")')).toBeLessThan(sidebar.indexOf('t("installation")'))
    expect(sidebar.indexOf('t("installation")')).toBeLessThan(sidebar.indexOf("...docsPageRoutes.map"))
  })

  test("the switched pages' names are not in the sidebar messages (the browser payload)", () => {
    // (docs.sidebar also holds the Sidebar component's own demo text, so only the navigation labels are read.)
    for (const messages of [en, ar]) {
      const labels = ["gettingStarted", "blocks", "templates", "allTemplates", "primitives", "effects", "introduction", "installation", "playground", "menu", "free"].map((key) => messages.docs.sidebar[key])
      expect(labels.join(" ")).not.toMatch(/Pro|تثبيت الكتل|Install free blocks|دليل الوكيل|Agent guide/)
    }
  })

  test("each page's heading is its sidebar name, read from the route", () => {
    expect(en.docs.blocksInstall.title).toBe("Install Pro blocks")
    expect(ar.docs.blocksInstall.title).toBe("تثبيت كتل Pro")
    expect(en.docs.agentGuide.title).toBe("Agent guide (Free)")
    expect(ar.docs.agentGuide.title).toBe("دليل الوكيل (المجاني)")
    expect(en.docs.figmaFile.title).toBe("Get the Figma file")
    expect(ar.docs.figmaFile.title).toBe("الحصول على ملف Figma")
    expect(en.docs.agentGuidePro.title).toBe("Agent guide (Pro)")
    expect(ar.docs.agentGuidePro.title).toBe("دليل الوكيل (Pro)")
    expect(en.docs.installFreeBlocks.title).toBe("Install free blocks")
    expect(ar.docs.installFreeBlocks.title).toBe("تثبيت الكتل المجانية")
  })

  test("the Blocks section no longer holds an install page, and the old directory is gone", () => {
    expect(existsSync(path.join(docsRoot, "app/[locale]/docs/blocks/install"))).toBe(false)
    expect(readdirSync(path.join(docsRoot, "app/[locale]/docs")).sort()).toEqual(
      expect.arrayContaining(["agent-guide", "agent-guide-pro", "get-the-figma-file", "install-blocks", "install-pro-blocks", "installation"]),
    )
    expect(read("lib/pro-install-page.ts")).toContain('PRO_INSTALL_PATH = "/docs/install-pro-blocks/"')
  })
})

describe("Docs section: the old addresses still work", () => {
  const redirects = read("public/_redirects").split("\n").filter((line) => line && !line.startsWith("#"))

  test("/docs/blocks/install/ is a 301 to Install Pro blocks, for both locales, with and without the slash", () => {
    expect(redirects).toContain("/:locale/docs/blocks/install /:locale/docs/install-pro-blocks/ 301")
    expect(redirects).toContain("/:locale/docs/blocks/install/ /:locale/docs/install-pro-blocks/ 301")
  })

  test("every old address has a destination: a redirect to a built page, or the page itself", () => {
    // The old addresses of this change: the Blocks section's install page and the Installation page.
    const old = ["/docs/blocks/install/", "/docs/installation/"]
    const out = withSwitches("1", "1", DOCS)
    for (const address of old) {
      const rule = redirects.find((line) => line.split(" ")[0] === `/:locale${address}`)
      if (rule) {
        const [, target, status] = rule.split(" ")
        expect(status).toBe("301")
        expect(out.routes).toContain(target.replace("/:locale", ""))
      } else {
        // No redirect: the address is still a page.
        expect(out.routes).toContain(address)
      }
    }
    // Installation keeps its address and is not redirected.
    expect(redirects.some((line) => line.startsWith("/:locale/docs/installation"))).toBe(false)
  })

  test("with the switches on, every redirect target is a route in the catalogue", () => {
    const out = withSwitches("1", "1", DOCS)
    for (const line of redirects) {
      const [from, to] = line.split(" ")
      if (!from.startsWith("/:locale/docs/") || !to.startsWith("/:locale/docs/")) continue
      expect(out.routes, line).toContain(to.replace("/:locale", ""))
    }
  })
})

describe("Docs section: content of the new pages", () => {
  test("Install free components no longer holds the Agent guide section", () => {
    const page = read("app/[locale]/docs/installation/page.tsx")
    expect(page).not.toContain("agent-guide")
    expect(page).not.toContain("guideTitle")
    for (const messages of [en, ar]) {
      expect(messages.docs.installation).not.toHaveProperty("guideTitle")
      expect(messages.docs.installation).not.toHaveProperty("guideBody")
    }
  })

  test("Install free blocks: init once with a link back, then add navbar-default, a free block", async () => {
    const page = read("app/[locale]/docs/install-blocks/page.free.tsx")
    expect(page).toContain('const INIT = "npx @smicolon/fasla-ui@latest init"')
    expect(page).toContain('const EXAMPLE_BLOCK = "navbar-default"')
    expect(page).toContain('"/docs/installation/"')
    expect(page).toContain("NAVBAR_PATH")
    const { FREE_TYPES } = await import("../lib/free-blocks.ts")
    expect(FREE_TYPES.map((type) => type.slug)).toContain("navbar-default")
    // It does not repeat Installation's explanation: no flags, no question list.
    expect(en.docs.installFreeBlocks.setup.body).not.toMatch(/--yes|components\.json/)
    expect(readdirSync(path.join(docsRoot, "app/[locale]/docs/install-blocks"))).toEqual(["page.free.tsx"])
  })

  test("Agent guide (Free): the free command from the registry URL, and nothing of the Pro side", () => {
    const page = read("app/[locale]/docs/agent-guide/page.tsx")
    expect(page).toContain('"npx shadcn@latest add https://fasla.smicolon.com/r/agent-guide.json --yes"')
    const text = JSON.stringify([en.docs.agentGuide, ar.docs.agentGuide]) + page
    expect(text).not.toMatch(/fasla-pro|@fasla-pro|FASLA_PRO|fpro_/)
  })

  test("Agent guide (Pro): the Pro command, the free guide as a dependency, no Pro block names, no real token", async () => {
    const dir = "app/[locale]/docs/agent-guide-pro"
    expect(readdirSync(path.join(docsRoot, dir))).toEqual(["page.pro.tsx"])
    const page = read(`${dir}/page.pro.tsx`)
    expect(page).toContain('"npx shadcn@latest add @fasla-pro/agent-guide"')
    const text = JSON.stringify([en.docs.agentGuidePro, ar.docs.agentGuidePro])
    expect(text).toContain("<link>Agent guide (Free)</link>")
    expect(en.docs.agentGuidePro.includes.body).toContain("free guide automatically, as a dependency")
    // It says where the token goes (the standard sentence) and links to the Install Pro blocks
    // page and its "If something goes wrong" section; it does not copy the error table.
    for (const messages of [en, ar]) {
      const body = messages.docs.agentGuidePro.before.body
      expect(body).toContain("<install>")
      expect(body).toContain("<trouble>")
      expect(body).toContain("<code>FASLA_PRO_TOKEN</code>")
      expect(body).toContain("<code>.env.local</code>")
      expect(body).not.toMatch(/components\.json|missing_token|invalid_token|inactive/)
    }
    expect(page).toContain("`${PRO_INSTALL_PATH}#trouble`")
    // In Arabic a status code is "رمز الحالة"; "الرمز" alone means the token.
    expect(ar.docs.agentGuidePro.before.body).toContain("برمز الحالة 401 أو 403")
    expect(ar.docs.agentGuidePro.before.body).not.toContain("بالرمز 401")
    expect(read("app/[locale]/docs/install-pro-blocks/page.pro.tsx")).toContain('<section id="trouble"')
    // No real token: the page shows no token line at all; the token's name appears only as a file or variable name, never with a value.
    expect(page + text).not.toMatch(/fpro_[A-Za-z0-9]/)
    // No Pro family or Type is named, by registry name or by display name.
    const { GALLERY_FAMILIES, FIGMA_FAMILIES } = await import("../lib/pro-gallery.ts")
    for (const family of [...GALLERY_FAMILIES, ...FIGMA_FAMILIES]) {
      expect(text, family.name).not.toContain(family.name)
      expect(text, family.ar).not.toContain(family.ar)
      expect(page + text, family.path).not.toMatch(new RegExp(`\\b${family.path.split("/").at(-2)}-[a-z]`))
    }
  })

  test("every new message exists in English and Arabic, and the Arabic has no bracketed English word", () => {
    for (const group of ["agentGuide", "agentGuidePro", "installFreeBlocks"]) {
      expect(keys(ar.docs[group]).sort(), group).toEqual(keys(en.docs[group]).sort())
    }
    // The one exception is the page's own name, "دليل الوكيل (Pro)", which she set.
    const { title, ...pro } = ar.docs.agentGuidePro
    const arabic = JSON.stringify([ar.docs.agentGuide, pro, ar.docs.installFreeBlocks])
    expect(arabic).not.toMatch(/\([A-Za-z]{3,}/)
  })

  test("the Pro pages' links to Install Pro blocks use the new address", () => {
    expect(read("components/block-family-page.tsx")).toContain("PRO_INSTALL_PATH")
    expect(en.docs.blocksGallery.soon.link).toBe("Install Pro blocks")
    expect(ar.docs.blocksGallery.soon.link).toBe("تثبيت كتل Pro")
  })
})
