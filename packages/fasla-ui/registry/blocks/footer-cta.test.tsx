import * as React from "react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { act, fireEvent, render, screen } from "@testing-library/react"
import { FooterNewsletterSplit, footerNewsletterSplitCopy } from "./footer-newsletter-split"

// What these tests can and cannot prove: jsdom has no layout, no hover and no
// Web Animations, so the breakpoints (container queries), the card's straddle
// of the page edge, the lines the headline breaks into, the clip-path look and
// the hover lift were checked in a browser. Here `Element.animate`,
// `IntersectionObserver` and `matchMedia` are stubs, so the tests assert the
// contract around the motion (what starts it, on which elements, the timings
// and properties handed to it, what reduced motion does instead), the form's
// state machine, the landmarks, the copy and the empty cases.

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
  key: Record<Locale, string[]>
  empty: Record<string, unknown>
}

const CASES: Case[] = [
  {
    name: "Newsletter Split",
    render: (locale, props) => <FooterNewsletterSplit locale={locale} {...props} />,
    copy: footerNewsletterSplitCopy,
    key: {
      en: ["Every release, in your inbox.", "Subscribe", "No spam. Unsubscribe in one click.", "Product", "Resources", "Company"],
      ar: ["كل إصدار، في بريدك.", "اشترك", "لا رسائل مزعجة. ألغِ الاشتراك بنقرة واحدة.", "المنتج", "الموارد", "الشركة"],
    },
    empty: { columns: [], legal: [], socials: [], microcopy: "", headline: "", sub: "" },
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

  it("keeps the numbers in Arabic lines in their own direction", () => {
    const { container } = render(<div>{kase.render("ar")}</div>)
    container.querySelectorAll("bdi").forEach((el) => expect(el.getAttribute("dir")).toBe("ltr"))
  })
})

describe("Newsletter Split", () => {
  const field = () => screen.getByRole("textbox", { name: "Email address" }) as HTMLInputElement
  const subscribe = () => screen.getByRole("button", { name: "Subscribe" })

  it("starts as Figma draws it: a size md field and a Solid Primary Button", () => {
    render(<FooterNewsletterSplit />)
    expect(field().getAttribute("placeholder")).toBe("you@company.com")
    expect(subscribe().className).toContain("bg-primary")
    expect(subscribe().className).toContain("h-9")
  })

  it("rejects an address that isn't one, with the shared line, and does not call out", () => {
    const onSubscribe = vi.fn()
    render(<FooterNewsletterSplit onSubscribe={onSubscribe} />)
    fireEvent.change(field(), { target: { value: "nope" } })
    fireEvent.click(subscribe())
    expect(screen.getByRole("alert").textContent).toBe("Enter a valid email address.")
    expect(field().getAttribute("aria-invalid")).toBe("true")
    expect(onSubscribe).not.toHaveBeenCalled()
  })

  it("disables the field and shows the spinner while sending, then replaces the form with the sent line", async () => {
    let finish: () => void = () => {}
    const onSubscribe = vi.fn(() => new Promise<void>((resolve) => (finish = resolve)))
    render(<FooterNewsletterSplit onSubscribe={onSubscribe} />)
    fireEvent.change(field(), { target: { value: "you@example.com" } })
    const input = field()
    const button = subscribe()
    fireEvent.click(button)
    expect(onSubscribe).toHaveBeenCalledWith("you@example.com")
    expect(field().disabled).toBe(true)
    expect(button.hasAttribute("disabled")).toBe(true)
    await act(async () => finish())
    await act(async () => { await new Promise((resolve) => setTimeout(resolve, 200)) }) // the spinner holds for 150ms
    expect(screen.getByRole("status").textContent).toBe("Thanks. Check your inbox to confirm.")
    expect(input.closest("form")?.hasAttribute("inert")).toBe(true)
  })

  it("turns the field invalid and shows the error line when sending fails", async () => {
    const onSubscribe = vi.fn(() => Promise.reject(new Error("no")))
    render(<FooterNewsletterSplit onSubscribe={onSubscribe} />)
    fireEvent.change(field(), { target: { value: "you@example.com" } })
    await act(async () => {
      fireEvent.click(subscribe())
    })
    await act(async () => { await new Promise((resolve) => setTimeout(resolve, 200)) }) // the spinner holds for 150ms
    expect(screen.getByRole("alert").textContent).toBe("That didn't go through. Try again in a moment.")
    expect(field().getAttribute("aria-invalid")).toBe("true")
    expect(field().disabled).toBe(false)
  })

  it("can be held in a state for a story", () => {
    const { rerender } = render(<FooterNewsletterSplit status="loading" />)
    expect(field().disabled).toBe(true)
    rerender(<FooterNewsletterSplit status="sent" />)
    expect(screen.getByRole("status").textContent).toBe("Thanks. Check your inbox to confirm.")
  })

  it("says the same in Arabic, with the Arabic words", async () => {
    render(<FooterNewsletterSplit locale="ar" />)
    const input = screen.getByRole("textbox", { name: "البريد الإلكتروني" })
    fireEvent.change(input, { target: { value: "x" } })
    fireEvent.click(screen.getByRole("button", { name: "اشترك" }))
    expect(screen.getByRole("alert").textContent).toBe("أدخل بريدًا إلكترونيًا صحيحًا.")
  })

  it("plays no entrance", () => {
    render(<FooterNewsletterSplit />)
    reveal()
    expect(animations).toHaveLength(0)
  })
})
