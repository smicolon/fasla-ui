import { describe, expect, test } from "bun:test"
import { readFileSync } from "node:fs"
import { spawnSync } from "node:child_process"
import path from "node:path"

const docsRoot = path.resolve(import.meta.dir, "..")
const read = (file) => readFileSync(path.join(docsRoot, file), "utf8")
const landingNav = read("app/[locale]/(home)/_components/landing-nav.tsx")
const siteHeader = read("components/site-header.tsx")
const SWITCH = 'process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1"'

/** Runs a snippet in a fresh Bun process so the switch is read at import time. */
function run(value, code) {
  const env = { ...process.env, NODE_ENV: "production" }
  delete env.NEXT_PUBLIC_PRO_INSTALL_PAGE
  if (value !== undefined) env.NEXT_PUBLIC_PRO_INSTALL_PAGE = value
  const result = spawnSync("bun", ["-e", code], { cwd: docsRoot, env, encoding: "utf8" })
  if (result.status !== 0) throw new Error(result.stderr)
  return JSON.parse(result.stdout.trim().split("\n").at(-1))
}

const LINKS = `
  const { landingLinks } = await import("./app/[locale]/(home)/_components/links.ts")
  const out = {}
  for (const l of ["en", "ar"]) out[l] = { pro: landingLinks.pro(l), team: landingLinks.team(l), video: landingLinks.card(l, "video"), hero: landingLinks.card(l, "hero"), dash: landingLinks.card(l, "dash") }
  console.log(JSON.stringify(out))
`

// Launch day: nothing changes for visitors until NEXT_PUBLIC_PRO_INSTALL_PAGE=1 is set at build time.
describe("launch-day site links: the switch off keeps today's site", () => {
  test("Pro, Team and Video Call stay on Coming soon for unset, empty, 0 and any value but 1", () => {
    for (const value of [undefined, "", "0", "true", "yes"]) {
      const out = run(value, LINKS)
      for (const l of ["en", "ar"]) {
        expect(out[l].pro, String(value)).toBe(`/${l}/coming-soon/`)
        expect(out[l].team, String(value)).toBe(`/${l}/coming-soon/`)
        expect(out[l].video, String(value)).toBe(`/${l}/coming-soon/video-call/`)
        expect(out[l].dash, String(value)).toBe(`/${l}/coming-soon/dashboard/`)
      }
    }
  })

  test("with it at 1: the buy page in each language, Video Call's family page, the other cards as before", () => {
    const out = run("1", LINKS)
    for (const l of ["en", "ar"]) {
      expect(out[l].pro).toBe(`https://fasla-app.smicolon.com/${l}/buy?plan=pro`)
      expect(out[l].team).toBe(`https://fasla-app.smicolon.com/${l}/buy?plan=team`)
      expect(out[l].video).toBe(`/${l}/docs/blocks/video-call/`)
      expect(out[l].dash).toBe(`/${l}/coming-soon/dashboard/`)
      expect(out[l].hero).toBe(`/${l}/docs/blocks/hero/`)
    }
  })

  test("the Video Call family page exists when the switch is on, and not when it is off", () => {
    const snippet = `
      const { routes, blocksRoutes } = await import("./lib/seo-routes.ts")
      console.log(JSON.stringify(blocksRoutes.map((r) => r.path).includes("/docs/blocks/video-call/")))
    `
    expect(run("1", snippet)).toBe(true)
    expect(run(undefined, snippet)).toBe(false)
  })

  test("the sign-in and buy addresses", async () => {
    const { buyLink, signInLink } = await import("../lib/pro-install-page.ts")
    expect(signInLink("en")).toBe("https://fasla-app.smicolon.com/en/sign-in")
    expect(signInLink("ar")).toBe("https://fasla-app.smicolon.com/ar/sign-in")
    expect(buyLink("ar", "team")).toBe("https://fasla-app.smicolon.com/ar/buy?plan=team")
  })
})

describe("launch-day site links: the Sign in link", () => {
  test("both headers read the switch inline, so it is absent from the build with the switch off", () => {
    for (const source of [landingNav, siteHeader]) {
      expect(source).toContain(`const signInHref = ${SWITCH} ? signInLink(locale) : null`)
      expect(source).toContain(`const startHref = ${SWITCH} ?`)
      expect(source).toContain("secondary={signInHref ? { href: signInHref")
    }
  })

  test("Get started goes to the plans on the home page on launch day, to the docs before", () => {
    expect(landingNav).toContain('`/${locale}/#pricing` : landingLinks.docs(locale)')
    expect(siteHeader).toContain('p("/#pricing") : p("/docs")')
    expect(landingNav).toContain('cta={{ href: startHref, label: tc("start") }}')
    expect(siteHeader).toContain('cta={{ href: startHref, label: t("getStarted") }}')
    expect(landingNav).toContain("<Link href={startHref}>{tc(\"start\")}</Link>")
    expect(siteHeader).toContain('<Link href={startHref}>{t("getStarted")}</Link>')
  })

  test("the hero's Get started goes to the plans on launch day, to the docs before, like the header's", () => {
    const home = read("app/[locale]/(home)/page.tsx")
    expect(home).toContain('<Link href={process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? `/${locale}/#pricing` : landingLinks.docs(locale)}>')
    expect(home).toContain('{t("cta.start")}')
  })

  test("the footer band's Get started goes to the plans on launch day, to the docs before", () => {
    const band = read("app/[locale]/(home)/_components/command-band.tsx")
    expect(band).toContain('<Link href={process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? `/${locale}/#pricing` : landingLinks.docs(locale)}>')
  })

  test("no Get started link on the home page or in a header still points to the docs without the switch guard", () => {
    for (const file of [
      "app/[locale]/(home)/page.tsx",
      "app/[locale]/(home)/_components/command-band.tsx",
      "app/[locale]/(home)/_components/landing-nav.tsx",
      "components/site-header.tsx",
    ]) {
      const source = read(file)
      // Every link whose label is the Get started text is built from the launch-aware address.
      for (const m of source.matchAll(/<Link href=\{([^}]*(?:\{[^}]*\}[^}]*)*)\}>\s*\{t[cn]?\("(?:cta\.start|start|getStarted)"\)/g)) {
        expect(m[1], file).toMatch(/startHref|NEXT_PUBLIC_PRO_INSTALL_PAGE/)
      }
    }
  })

  test("the bar has a solid primary Get started and an outline primary Sign in with a transparent fill", () => {
    expect(landingNav).toMatch(/<Button asChild variant="outline" tone="primary" size="sm" className=\{cn\("bg-transparent max-\[760px\]:hidden", bodyButtonRadius\)\}>\s*<a href=\{signInHref\}>\{tn\("signIn"\)\}<\/a>/)
    expect(landingNav.indexOf("<Link href={startHref}>")).toBeLessThan(landingNav.indexOf("<a href={signInHref}>"))
    expect(siteHeader).toMatch(/<Button asChild variant="outline" tone="primary" size="sm" className=\{cn\("hidden bg-transparent sm:inline-flex", bodyButtonRadius\)\}>\s*<a href=\{signInHref\}>/)
    expect(siteHeader).toMatch(/<Button asChild size="sm" className=\{cn\("hidden sm:inline-flex", bodyButtonRadius\)\}>/)
    // No ghost Sign in any more.
    expect(landingNav).not.toMatch(/variant="ghost" size="sm" className="font-normal/)
  })

  test("the phone menu stacks the two buttons at full width, with no icon, and keeps the arrow call to action without the switch", () => {
    const menu = read("components/mobile-menu.tsx")
    const from = menu.indexOf("{secondary ? (")
    const stacked = menu.slice(from, menu.indexOf(") : (", from))
    expect(stacked).toContain("flex flex-col gap-2")
    expect(stacked.match(/className=\{cn\("w-full/g)).toHaveLength(2)
    expect(stacked).toContain('variant="outline" tone="primary" size="lg" className={cn("w-full bg-transparent", bodyButtonRadius)}')
    expect(stacked).not.toMatch(/<svg|Icon/)
    expect(menu).toContain("rtl:-scale-x-100")
  })

  test("the headers' buttons use the body buttons' corner radius, and the docs bar is concentric with them", async () => {
    const { bodyButtonRadius } = await import("../lib/launch-buttons.ts")
    expect(bodyButtonRadius).toBe("rounded-[10px]")
    // The hero and the plan cards use the same class.
    expect(read("app/[locale]/(home)/page.tsx")).toContain("rounded-[10px]")
    expect(read("app/[locale]/(home)/_components/pricing-section.tsx")).toContain("rounded-[10px]")
    expect(landingNav).toContain("bodyButtonRadius")
    expect(read("components/mobile-menu.tsx")).toContain("bodyButtonRadius")
    expect(siteHeader).not.toContain('radius="rounded"')
    // The bar's own values live in one constant: 16px corners, 14px edge to content; the pill stays without the switch.
    expect(siteHeader).toContain('const HEADER_BAR = "rounded-[16px] px-[13px] py-[13px] sm:py-[11px]"')
    expect(siteHeader).toContain('signInHref ? HEADER_BAR : "rounded-full px-3 sm:px-4 py-2"')
    expect(siteHeader).not.toContain("rounded-[calc(")
  })

  test("the menu, language and theme buttons take the body buttons' radius on launch day only", () => {
    const inlineSwitch = 'process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" && bodyButtonRadius'
    expect(read("components/locale-switcher.tsx")).toContain(inlineSwitch)
    expect(read("components/theme-toggle.tsx")).toContain(inlineSwitch)
    expect(siteHeader).toContain("signInHref && bodyButtonRadius")
    expect(landingNav.match(/signInHref && bodyButtonRadius/g)?.length).toBeGreaterThanOrEqual(3)
  })

  test("the Storybook link in the parity playground is a solid primary button on launch day, outline before", () => {
    const parity = read("app/[locale]/(home)/_components/parity-playground.tsx")
    expect(parity).toContain('variant={process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? "default" : "outline"}')
    expect(parity).not.toContain("secondaryButton")
  })

  test("logical sides only in both headers", () => {
    expect(landingNav).toContain("max-[760px]:hidden")
    for (const source of [landingNav, siteHeader]) expect(source).not.toMatch(/\b(ml|mr|pl|pr)-[\w[]/)
  })

  test("the other secondary buttons use the same outline primary on launch day, and the neutral outline before", () => {
    const code = `
      const { secondaryButton } = await import("./lib/launch-buttons.ts")
      console.log(JSON.stringify(secondaryButton))
    `
    for (const value of [undefined, "", "0"]) expect(run(value, code)).toEqual({ className: "" })
    expect(run("1", code)).toEqual({ tone: "primary", className: "bg-transparent" })
    for (const file of [
      "app/[locale]/(home)/_components/pricing-section.tsx",
      "components/pro-gallery.tsx",
    ]) expect(read(file), file).toContain("secondaryButton")
  })

  test("the email field is the Fasla Input as it is: no direction rule of its own", () => {
    const form = read("app/[locale]/(home)/_components/waitlist-form.tsx")
    const field = form.slice(form.indexOf("<Input\n"), form.indexOf("/>", form.indexOf("<Input\n")))
    expect(field).not.toMatch(/\bdir=|direction|placeholder-shown|text-(left|right)/)
    expect(form).not.toContain("[direction:")
    // The only text field on the page, plus the hidden honeypot.
    expect((form.match(/<Input\b/g) ?? []).length).toBe(1)
  })

  test("the label is in both languages", () => {
    expect(JSON.parse(read("messages/en.json")).nav.signIn).toBe("Sign in")
    expect(JSON.parse(read("messages/ar.json")).nav.signIn).toBe("تسجيل الدخول")
  })
})

describe("launch-day site links: the waitlist wording", () => {
  const soon = (locale) => JSON.parse(read(`messages/${locale}.json`)).landing.soon

  test("the launch lines name no Fasla Pro opening, and the other lines are untouched", () => {
    const en = soon("en")
    expect(en.ledeLaunch).toBe(
      "This part of Fasla is not ready yet. Leave your email and we will write to you when it is. Everything in the docs is ready to use today.",
    )
    expect(en.itemLedeLaunch).toBe(en.ledeLaunch)
    expect(soon("ar").ledeLaunch).toBe("هذا الجزء من فاصلة لم يجهز بعد. اترك بريدك وسنراسلك حين يجهز. وكل ما في التوثيق جاهز للاستخدام اليوم.")
    expect(soon("ar").itemLedeLaunch).toBe(soon("ar").ledeLaunch)
    for (const locale of ["en", "ar"]) {
      const s = soon(locale)
      for (const key of ["ledeLaunch", "itemLedeLaunch", "notifyLaunch", "notifySubjectLaunch"]) expect(s[key], `${locale} ${key}`).not.toMatch(/Pro|Pro\b/)
      expect(s.waitlist.okLaunch, locale).not.toMatch(/Pro/)
      // Western numerals only, as the rest of the site.
      for (const text of [s.ledeLaunch, s.notifyLaunch, s.notifySubjectLaunch, s.waitlist.okLaunch]) expect(text).not.toMatch(/[٠-٩]/)
    }
    expect(soon("en").lede).toContain("when Fasla Pro opens")
    expect(soon("en").waitlist.ok).toContain("when Fasla Pro opens")
  })

  test("each place picks the Launch key from the inline switch, and falls back to today's key", () => {
    const form = read("app/[locale]/(home)/_components/waitlist-form.tsx")
    expect(form.match(new RegExp(SWITCH.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"))).toHaveLength(2)
    for (const key of ["notifySubject", "notify", "ok"]) expect(form).toContain(`launch ? "${key}Launch" : "${key}"`)
    expect(read("app/[locale]/(home)/_components/coming-soon-view.tsx")).toContain(`${SWITCH} ? "ledeLaunch" : "lede"`)
    const page = read("app/[locale]/(home)/coming-soon/page.tsx")
    expect(page).toContain(`${SWITCH} ? "ledeLaunch" : "lede"`)
    const item = read("app/[locale]/(home)/coming-soon/[item]/page.tsx")
    expect(item.match(/"soon\.itemLedeLaunch" : "soon\.itemLede"/g)).toHaveLength(2)
  })
})

// Every place that sends a Pro or Team buyer on goes through landingLinks.pro / .team, which carry the switch.
describe("launch-day site links: every Pro and Team button uses the switched link", () => {
  test("the pricing cards read landingLinks.pro and landingLinks.team, and the CLI's #pricing anchor lands on them", () => {
    const pricing = read("app/[locale]/(home)/_components/pricing-section.tsx")
    expect(pricing).toContain("href: landingLinks.pro(locale)")
    expect(pricing).toContain("href: landingLinks.team(locale)")
    expect(pricing).toContain('<section id="pricing"')
    expect(read("../../packages/fasla-ui/src/cli/pro.ts")).toContain('"https://fasla.smicolon.com/en/#pricing"')
  })

  test("no component outside links.ts links to a coming-soon page for a plan", () => {
    for (const file of ["pricing-section.tsx", "landing-footer.tsx", "landing-nav.tsx"]) {
      expect(read(`app/[locale]/(home)/_components/${file}`), file).not.toMatch(/coming-soon|comingSoon/)
    }
    expect(siteHeader).not.toMatch(/coming-soon|comingSoon/)
    expect(read("app/[locale]/docs/install-pro-blocks/page.pro.tsx")).not.toMatch(/coming-soon|comingSoon/)
  })
})
