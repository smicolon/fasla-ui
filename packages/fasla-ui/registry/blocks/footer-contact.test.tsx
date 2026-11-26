import * as React from "react"
import { afterEach, beforeEach, describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { FooterContactFirst, footerContactFirstCopy } from "./footer-contact-first"

/** Whether some class on `cls` has every variant in `spec`, in any order, and the same utility: `a:b:x` matches `b:a:x`. */
function hasVariants(cls: string, spec: string): boolean {
  const split = (token: string) => {
    const out: string[] = []
    let cur = ""
    let depth = 0
    for (const ch of token) {
      if (ch === "[" || ch === "(") depth++
      if (ch === "]" || ch === ")") depth--
      if (ch === ":" && depth === 0) {
        out.push(cur)
        cur = ""
      } else cur += ch
    }
    out.push(cur)
    return out
  }
  const want = split(spec)
  const util = want.pop()
  return cls.split(/\s+/).some((token) => {
    const have = split(token)
    return have.pop() === util && want.every((variant) => have.includes(variant))
  })
}


// What these tests can and cannot prove: jsdom has no layout, no Web Animations
// and no hover, so the 220ms arrow and underline, the card lift, the breakpoints
// and the photo sizes were checked in a browser. Here `Element.animate`,
// `matchMedia` and `IntersectionObserver` are stubs, so the tests assert the
// contract around the motion (what starts it, the timings handed to it, what
// reduced motion does instead) and the classes that carry the hover and focus
// rules, the copy, the landmarks and the empty cases.

type Animation = { el: Element; keyframes: Keyframe[]; options: KeyframeAnimationOptions }

let animations: Animation[] = []

let observers: { callback: IntersectionObserverCallback; live: boolean }[] = []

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

beforeEach(() => {
  animations = []
  observers = []
  setMotion(false)
  Element.prototype.animate = function (this: Element, keyframes: Keyframe[], options: KeyframeAnimationOptions) {
    animations.push({ el: this, keyframes, options })
    return {} as globalThis.Animation
  } as typeof Element.prototype.animate
  window.IntersectionObserver = class {
    entry: { callback: IntersectionObserverCallback; live: boolean }
    constructor(callback: IntersectionObserverCallback) {
      this.entry = { callback, live: true }
      observers.push(this.entry)
    }
    observe() {}
    unobserve() {}
    disconnect() {
      this.entry.live = false
    }
    takeRecords() {
      return []
    }
  } as unknown as typeof IntersectionObserver
})

afterEach(() => {
  // @ts-expect-error the stubs are removed again
  delete window.matchMedia
  // @ts-expect-error the stubs are removed again
  delete Element.prototype.animate
  // @ts-expect-error the stubs are removed again
  delete window.IntersectionObserver
})

const strings = (value: unknown): string[] =>
  typeof value === "string" ? [value] : value && typeof value === "object" ? Object.values(value).flatMap(strings) : []

const TYPES = [
  { name: "Contact-First", Component: FooterContactFirst, copy: footerContactFirstCopy, text: { en: "Start a conversation", ar: "ابدأ محادثة" }, navs: 2, empty: { offices: [], legal: [], socials: [], sub: "", email: "", label: "" } },
] as const

describe.each(TYPES)("$name", ({ Component, copy, text, navs, empty }) => {
  const C = Component as React.ComponentType<Record<string, unknown>>
  it.each(["en", "ar"] as const)("renders in %s with one footer landmark and the Figma copy", (locale) => {
    const { container } = render(<C locale={locale} />)
    expect(container.querySelectorAll("footer")).toHaveLength(1)
    expect(screen.getAllByRole("contentinfo")).toHaveLength(1)
    expect(container.textContent).toContain(text[locale])
  })

  it.each(["en", "ar"] as const)("labels every link group in %s", (locale) => {
    const { container } = render(<C locale={locale} />)
    const groups = container.querySelectorAll("nav")
    expect(groups.length).toBeGreaterThanOrEqual(navs - 1)
    groups.forEach((nav) => expect(nav.getAttribute("aria-label")?.trim()).toBeTruthy())
  })

  it("has no em dash or middle dot in the Arabic copy", () => {
    for (const value of strings((copy as Record<string, unknown>).ar)) expect(value).not.toMatch(/[—·]/)
  })

  it("accepts empty collections without crashing or drawing an empty group", () => {
    const { container } = render(<C {...empty} />)
    expect(container.querySelectorAll("footer")).toHaveLength(1)
    expect(container.querySelectorAll("ul:empty, nav ul:empty")).toHaveLength(0)
  })
})

describe("Contact-First", () => {
  it("draws the address as a mailto link with an arrow that mirrors in RTL and 220ms hover and focus rules", () => {
    const { container } = render(<FooterContactFirst />)
    const link = container.querySelector("a[href='mailto:you@company.com']") as HTMLElement
    expect(link.className).toContain("group")
    const arrow = link.querySelector("svg") as SVGElement
    expect(arrow.getAttribute("class")).toContain("rtl:-scale-x-100")
    const mover = arrow.parentElement as HTMLElement
    expect(mover.className).toContain("duration-[220ms]")
    expect(hasVariants(mover.getAttribute("class") ?? "", "group-hover:-translate-y-1.5")).toBe(true)
    expect(hasVariants(mover.getAttribute("class") ?? "", "group-hover:translate-x-1.5")).toBe(true)
    expect(hasVariants(mover.getAttribute("class") ?? "", "group-hover:rtl:[@container(min-width:40rem)]:-translate-x-1.5")).toBe(true)
    expect(hasVariants(mover.getAttribute("class") ?? "", "group-focus-visible:-translate-y-1.5")).toBe(true)
    expect(mover.className).toContain("opacity-60")
    expect(hasVariants(mover.getAttribute("class") ?? "", "motion-reduce:transition-none")).toBe(true)
    const underline = link.querySelector("span") as HTMLElement
    expect(underline.className).toContain("duration-[220ms]")
    expect(hasVariants(underline.getAttribute("class") ?? "", "rtl:bg-[position:100%_100%]")).toBe(true)
    expect(hasVariants(underline.getAttribute("class") ?? "", "group-focus-visible:bg-[length:100%_1px]")).toBe(true)
  })

  it("only moves where hover exists and motion is allowed, and tints on :active", () => {
    const { container } = render(<FooterContactFirst />)
    const link = container.querySelector("a[href='mailto:you@company.com']") as HTMLElement
    expect(hasVariants(link.getAttribute("class") ?? "", "active:text-muted-foreground")).toBe(true)
    expect(hasVariants(link.getAttribute("class") ?? "", "hover:motion-reduce:text-muted-foreground")).toBe(true)
    const mover = link.querySelectorAll("span")[1]!
    expect(mover.className.split(/\s+/).filter((c) => c.includes("group-hover")).every((c) => c.includes("[@container(min-width:40rem)]"))).toBe(true)
    expect(mover.className).toContain("motion-safe:")
  })

  it("shows a photo per office when given, the muted ground when not", () => {
    const { container, rerender } = render(<FooterContactFirst />)
    expect(container.querySelectorAll("img")).toHaveLength(0)
    expect(container.querySelectorAll("ul > li > div.bg-muted")).toHaveLength(2)
    rerender(
      <FooterContactFirst
        offices={[
          { city: "A", address: ["1 Road"], email: "a@x.com", image: { src: "/a.jpg", alt: "Office A" } },
          { city: "B", address: ["2 Road"], email: "b@x.com" },
        ]}
      />
    )
    const img = screen.getByAltText("Office A")
    expect(img.getAttribute("loading")).toBe("lazy")
    expect(img.className).not.toContain("scale-x")
    expect(container.querySelectorAll("img")).toHaveLength(1)
  })

  it("writes the Arabic digits and emails as left-to-right runs", () => {
    const { container } = render(<FooterContactFirst locale="ar" />)
    const runs = Array.from(container.querySelectorAll("bdi[dir='ltr']")).map((n) => n.textContent)
    expect(runs).toContain("123")
    expect(runs).toContain("you@company.com")
  })
})
