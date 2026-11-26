import * as React from "react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { FooterFourColumnDirectory, footerFourColumnDirectoryCopy } from "./footer-four-column-directory"
import { FooterWideSitemapMega, footerWideSitemapMegaCopy } from "./footer-wide-sitemap-mega"

// What these tests can and cannot prove: jsdom has no layout, no hover and no
// Web Animations, so the breakpoints (container queries), the Select menu's
// placement, the Accordion's height animation and the hairline draw were
// checked in a browser. Here `Element.animate`, `IntersectionObserver` and
// `matchMedia` are stubs, so the tests assert the contract: the landmarks, the
// labelled link groups, Figma's copy in both languages and the empty cases.

type Animation = { el: Element; keyframes: Keyframe[]; options: KeyframeAnimationOptions }

let animations: Animation[] = []

let observers: { callback: IntersectionObserverCallback; target?: Element }[] = []

const setMotion = (reduced: boolean) => {
  window.matchMedia = ((query: string) => ({
    matches: reduced && query.includes("reduce"),
    media: query,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    onchange: null,
    dispatchEvent: () => false,
  })) as typeof window.matchMedia
}

/** Tells every observer its target is on screen. */
const reveal = () => {
  observers.forEach(({ callback, target }) => {
    callback([{ isIntersecting: true, target } as unknown as IntersectionObserverEntry], {} as IntersectionObserver)
  })
}

beforeEach(() => {
  animations = []
  observers = []
  setMotion(false)
  Element.prototype.animate = function (this: Element, keyframes: Keyframe[], options: KeyframeAnimationOptions) {
    animations.push({ el: this, keyframes, options })
    return {} as globalThis.Animation
  } as typeof Element.prototype.animate
  class FakeObserver {
    entry: { callback: IntersectionObserverCallback; target?: Element }
    constructor(callback: IntersectionObserverCallback) {
      this.entry = { callback }
      observers.push(this.entry)
    }
    observe(target: Element) {
      this.entry.target = target
    }
    disconnect() {
      observers = observers.filter((o) => o !== this.entry)
    }
    unobserve() {}
  }
  vi.stubGlobal("IntersectionObserver", FakeObserver)
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
  // @ts-expect-error the stubs are removed again
  delete window.matchMedia
  // @ts-expect-error the stubs are removed again
  delete Element.prototype.animate
})

const strings = (value: unknown): string[] =>
  typeof value === "string" ? [value] : value && typeof value === "object" ? Object.values(value).flatMap(strings) : []

type Locale = "en" | "ar"

interface Case {
  name: string
  render: (locale: Locale, props?: Record<string, unknown>) => React.ReactElement
  copy: { en: unknown; ar: unknown }
  /** Strings Figma shows, per language. */
  key: Record<Locale, string[]>
  /** Props that empty every collection the Type has. */
  empty: Record<string, unknown>
}

const CASES: Case[] = [
  {
    name: "Four-Column Directory",
    render: (locale, props) => <FooterFourColumnDirectory locale={locale} {...props} />,
    copy: footerFourColumnDirectoryCopy,
    key: { en: ["Product", "Resources", "Company", "Legal", "Privacy Policy"], ar: ["المنتج", "الموارد", "الشركة", "قانوني", "سياسة الخصوصية"] },
    empty: { columns: [], legal: [], socials: [] },
  },
  {
    name: "Wide Sitemap Mega",
    render: (locale, props) => <FooterWideSitemapMega locale={locale} {...props} />,
    copy: footerWideSitemapMegaCopy,
    key: {
      en: ["Design system for bilingual products", "Components", "Foundations", "Request a feature", "System status", "Sitemap"],
      ar: ["نظام تصميم للمنتجات ثنائية اللغة", "المكوّنات", "الأساسيات", "اطلب ميزة", "حالة النظام", "خريطة الموقع"],
    },
    empty: { columns: [], legal: [], languages: [], regions: [], tagline: "" },
  },
]

describe.each(CASES)("$name", (kase) => {
  describe.each(["en", "ar"] as const)("in %s", (locale) => {
    it("renders one footer landmark", () => {
      const { container } = render(<div>{kase.render(locale)}</div>)
      expect(container.querySelectorAll("footer")).toHaveLength(1)
      expect(screen.getAllByRole("contentinfo")).toHaveLength(1)
    })

    it("names every link group", () => {
      const { container } = render(<div>{kase.render(locale)}</div>)
      const navs = Array.from(container.querySelectorAll("nav"))
      expect(navs.length).toBeGreaterThan(0)
      navs.forEach((nav) => {
        const labelledBy = nav.getAttribute("aria-labelledby")
        const name = nav.getAttribute("aria-label") ?? (labelledBy ? container.querySelector(`[id="${labelledBy}"]`)?.textContent : "")
        expect(name?.trim()).toBeTruthy()
      })
    })

    it("shows Figma's copy", () => {
      const { container } = render(<div>{kase.render(locale)}</div>)
      kase.key[locale].forEach((text) => expect(container.textContent).toContain(text))
    })

    it("draws no mirrored rotation and sets no direction of its own", () => {
      const { container } = render(<div>{kase.render(locale)}</div>)
      expect(container.innerHTML).not.toContain("rtl:rotate-180")
      expect(container.querySelector("footer")?.getAttribute("dir")).toBeNull()
    })

    it("accepts empty collections and draws no empty heading", () => {
      const { container } = render(<div>{kase.render(locale, kase.empty)}</div>)
      expect(container.querySelectorAll("footer")).toHaveLength(1)
      container.querySelectorAll("h2, h3, h4").forEach((heading) => expect(heading.textContent?.trim()).toBeTruthy())
      container.querySelectorAll("ul").forEach((list) => expect(list.children.length).toBeGreaterThan(0))
    })
  })

  it("writes the Arabic with no em dash and no middle dot", () => {
    strings(kase.copy.ar).forEach((text) => {
      expect(text).not.toMatch(/[—·]/)
      expect(text).not.toMatch(/\*/)
    })
  })
})

describe("Wide Sitemap Mega", () => {
  it("has two Selects named by language and region, the first set to the page's language", () => {
    render(<FooterWideSitemapMega />)
    const language = screen.getByRole("combobox", { name: "Language" })
    const region = screen.getByRole("combobox", { name: "Region" })
    expect(language.textContent).toContain("English (US)")
    expect(region.textContent).toContain("Europe")
  })

  it("starts the Arabic page on Arabic and the Arabic region", () => {
    render(<FooterWideSitemapMega locale="ar" />)
    expect(screen.getByRole("combobox", { name: "اللغة" }).textContent).toContain("العربية")
    expect(screen.getByRole("combobox", { name: "المنطقة" }).textContent).toContain("أوروبا")
  })

  it("shows the online Status Indicator beside its words, named once", () => {
    const { container } = render(<FooterWideSitemapMega />)
    const dot = container.querySelector("span.bg-success")
    expect(dot).toBeTruthy()
    expect(dot?.textContent).toBe("")
    expect(container.textContent).toContain("System status")
  })

  it("draws six columns of seven links", () => {
    const { container } = render(<FooterWideSitemapMega />)
    const columns = Array.from(container.querySelectorAll("nav")).filter((nav) => nav.hasAttribute("aria-labelledby"))
    expect(columns).toHaveLength(6)
    columns.forEach((nav) => expect(nav.querySelectorAll("li")).toHaveLength(7))
  })

  it("plays no motion", () => {
    render(<FooterWideSitemapMega />)
    reveal()
    expect(animations).toHaveLength(0)
  })
})
