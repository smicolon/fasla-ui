import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { act, cleanup, render, screen } from "@testing-library/react"
import { HowItWorksCenterSpineTimeline, howItWorksCenterSpineTimelineCopy } from "./how-it-works-center-spine-timeline"

/*
 * The five Timelines and phases Types. jsdom has no media queries, observers or
 * Web Animations, so each is stubbed: the tests check what the blocks do with
 * them (the finished state under reduced motion, one play when the block enters
 * the view, no motion that never ends), and what a press changes.
 */

let started: number

let optionsSeen: KeyframeAnimationOptions[]

let observers: { callback: IntersectionObserverCallback; observer: IntersectionObserver; active: boolean }[]

function setReducedMotion(reduced: boolean) {
  window.matchMedia = vi.fn((query: string) => ({
    matches: reduced && query.includes("prefers-reduced-motion: reduce"),
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })) as unknown as typeof window.matchMedia
}

/** Brings every observed block into view, as scrolling to it would. */
function scrollIntoView() {
  act(() => {
    for (const { callback, observer, active } of [...observers]) if (active) callback([{ isIntersecting: true } as IntersectionObserverEntry], observer)
  })
}

beforeEach(() => {
  started = 0
  optionsSeen = []
  observers = []
  setReducedMotion(false)
  globalThis.IntersectionObserver = class {
    private record: (typeof observers)[number]
    constructor(callback: IntersectionObserverCallback) {
      this.record = { callback, observer: this as unknown as IntersectionObserver, active: true }
      observers.push(this.record)
    }
    observe() {}
    unobserve() {}
    disconnect() {
      this.record.active = false
    }
    takeRecords() {
      return []
    }
  } as unknown as typeof IntersectionObserver
  Element.prototype.animate = vi.fn((_keyframes: unknown, options?: KeyframeAnimationOptions) => {
    started += 1
    optionsSeen.push(options ?? {})
    return { cancel: vi.fn(), finished: Promise.resolve() } as unknown as Animation
  }) as unknown as typeof Element.prototype.animate
})

afterEach(() => {
  cleanup()
})

const PHOTOS = [
  { src: "/a.webp", alt: "First photo" },
  { src: "/b.webp", alt: "Second photo" },
  { src: "/c.webp", alt: "Third photo" },
  { src: "/d.webp", alt: "Fourth photo" },
]

const TYPES = [
  { name: "Center Spine Timeline", Block: HowItWorksCenterSpineTimeline, copy: howItWorksCenterSpineTimelineCopy },
] as const

describe.each(TYPES)("$name", ({ Block, copy }) => {
  it.each(["en", "ar"] as const)("renders in %s under an h2 that names the section", (locale) => {
    const { container } = render(<Block locale={locale} />)
    const section = container.querySelector("section")
    expect(section).toBeTruthy()
    const heading = screen.getAllByRole("heading", { level: 2 })[0]
    expect(heading).toBeTruthy()
    expect(section?.getAttribute("aria-labelledby")).toBe(heading?.id)
    expect(Object.keys(copy)).toEqual(["en", "ar"])
  })

  it("draws every colour from the theme: no hex, rgb or palette colours in its classes", () => {
    const { container } = render(<Block />)
    const classes = [...container.querySelectorAll("[class]")].map((node) => node.getAttribute("class") ?? "").join(" ")
    expect(classes).not.toMatch(/\[#|\brgb\(|\bhsl\(/)
    expect(classes).not.toMatch(/\b(?:bg|text|border|ring|fill|stroke|from|to)-(?:red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|black|white)(?:-\d+)?\b/)
    expect(container.innerHTML).not.toMatch(/style="[^"]*(?:#[0-9a-f]{3,8}|rgb\()/i)
  })

  it("plays its motion once, when it comes into view, and not under reduced motion", () => {
    const { unmount } = render(<Block />)
    expect(started).toBe(0)
    scrollIntoView()
    expect(started).toBeGreaterThan(0)
    const after = started
    scrollIntoView()
    expect(started).toBe(after)
    unmount()

    cleanup()
    started = 0
    observers = []
    setReducedMotion(true)
    render(<Block />)
    scrollIntoView()
    expect(started).toBe(0)
  })

  it("has no motion that never ends: nothing repeats for ever, nothing repeats more than twice", () => {
    render(<Block />)
    scrollIntoView()
    for (const options of optionsSeen) expect(options.iterations ?? 1).toBeLessThanOrEqual(2)
  })
})

describe("Center Spine Timeline", () => {
  it("has four weeks in an ordered list, a photo each when given, and a spine that draws", () => {
    const { container } = render(<HowItWorksCenterSpineTimeline photos={PHOTOS} />)
    expect(container.querySelectorAll("ol > li")).toHaveLength(4)
    expect(container.querySelectorAll("img")).toHaveLength(4)
    expect(screen.getByAltText("Third photo")).toBeTruthy()
    expect(container.querySelector('[data-reveal="spine"]')).toBeTruthy()
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(4)
  })

  it("alternates the copy and the photo from one week to the next, and keeps a muted box where a photo is missing", () => {
    const { container } = render(<HowItWorksCenterSpineTimeline photos={PHOTOS.slice(0, 2)} />)
    const rows = [...container.querySelectorAll("ol > li")]
    const copyColumn = (row: Element) => (row.querySelector('[data-reveal="copy"]')?.parentElement?.className.includes("col-start-1") ? 1 : 3)
    expect(rows.map(copyColumn)).toEqual([1, 3, 1, 3])
    expect(container.querySelectorAll("img")).toHaveLength(4)
  })
})
