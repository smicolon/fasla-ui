import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { MahaamTemplate } from "./mahaam-template"

/*
 * The whole page: every section is there in both languages, and the motion
 * exception holds: the Navbar carries the pause toggle, `paused` stops the
 * sections. Its default pictures are the six on the Mahaam host; a person passed
 * as an empty string draws a tinted placeholder instead.
 */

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

beforeEach(() => {
  Element.prototype.animate = vi.fn(() => ({ pause: vi.fn(), play: vi.fn(), cancel: vi.fn() })) as unknown as Element["animate"]
  globalThis.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return []
    }
  } as unknown as typeof IntersectionObserver
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver
  setReducedMotion(false)
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe("MahaamTemplate", () => {
  it("has every section, in English", () => {
    render(<MahaamTemplate />)
    for (const text of ["Speak your day.", "Loved by teams who talk more than they type", "From voice to done.", "Ask anything you’ve ever said.", "Your next meeting starts soon.", "Simple plans.", "Questions,", "Prices are placeholders for this template."]) {
      expect(screen.getAllByText((content) => content.includes(text)).length, text).toBeGreaterThan(0)
    }
  })

  it("has every section, in Arabic", () => {
    render(<MahaamTemplate locale="ar" />)
    for (const text of ["تحدّث عن يومك، ومهام يرتّب الباقي.", "من الصوت إلى الإنجاز.", "اسأل عن أي شيء قلته يومًا.", "اجتماعك القادم يبدأ قريبًا.", "الأسعار هنا للعرض فقط."]) {
      expect(screen.getAllByText((content) => content.includes(text)).length, text).toBeGreaterThan(0)
    }
  })

  it("puts one pause toggle in the Navbar, named for the language, and it pauses and plays", () => {
    render(<MahaamTemplate />)
    const toggle = screen.getAllByRole("button", { name: "Pause animation" })
    expect(toggle.length).toBeGreaterThan(0)
    expect(toggle[0]!.closest("header")).not.toBeNull()
    fireEvent.click(toggle[0]!)
    expect(screen.getAllByRole("button", { name: "Play animation" }).length).toBeGreaterThan(0)
    expect(screen.queryAllByRole("button", { name: "Pause animation" })).toHaveLength(0)
  })

  it("names the toggle in Arabic", () => {
    render(<MahaamTemplate locale="ar" />)
    expect(screen.getAllByRole("button", { name: "إيقاف الحركة مؤقتًا" }).length).toBeGreaterThan(0)
  })

  it("lets `paused` control the toggle, and asks onPausedChange", () => {
    const onPausedChange = vi.fn()
    const { rerender } = render(<MahaamTemplate paused={false} onPausedChange={onPausedChange} />)
    fireEvent.click(screen.getAllByRole("button", { name: "Pause animation" })[0]!)
    expect(onPausedChange).toHaveBeenCalledWith(true)
    expect(screen.getAllByRole("button", { name: "Pause animation" }).length).toBeGreaterThan(0)
    rerender(<MahaamTemplate paused onPausedChange={onPausedChange} />)
    expect(screen.getAllByRole("button", { name: "Play animation" }).length).toBeGreaterThan(0)
  })

  it("starts paused with `defaultPaused`", () => {
    render(<MahaamTemplate defaultPaused />)
    expect(screen.getAllByRole("button", { name: "Play animation" }).length).toBeGreaterThan(0)
  })

  it("draws no toggle with `motionToggle={false}`", () => {
    render(<MahaamTemplate motionToggle={false} />)
    expect(screen.queryAllByRole("button", { name: /animation/ })).toHaveLength(0)
  })

  it("accepts `still` without drawing anything extra", () => {
    render(<MahaamTemplate still />)
    expect(screen.getAllByRole("button", { name: /animation/ }).length).toBeGreaterThan(0)
  })

  it("draws the six default people pictures from the Mahaam host, and no other address", () => {
    const { container } = render(<MahaamTemplate />)
    const srcs = Array.from(container.querySelectorAll("img")).map((img) => img.getAttribute("src") ?? "")
    expect(srcs.length).toBeGreaterThan(0)
    for (const src of srcs) expect(src).toMatch(/^https:\/\/assets\.smicolon\.com\/fasla\/mahaam\/(avatar|portrait)-(noura|khalid|faisal)\.webp$/)
    expect(srcs.some((src) => src.includes("portrait-noura"))).toBe(true)
    expect(srcs.some((src) => src.includes("avatar-khalid"))).toBe(true)
    // The SVG namespace (xmlns) is not a fetch; any link or image address is.
    const addresses = container.innerHTML.replace(/xmlns="[^"]*"/g, "").match(/https?:\/\/[^"\s)]+/g) ?? []
    for (const address of addresses) expect(address).toMatch(/^https:\/\/assets\.smicolon\.com\/fasla\/mahaam\//)
    expect(container.innerHTML).not.toMatch(/url\(/)
    // The painting has no default: the stage stays a plain tint.
    expect(container.querySelector('[data-slot="mahaam-hero-scene"] > img')).toBeNull()
    expect(container.querySelector('[data-slot="mahaam-hero-scene"]')?.className).toContain("bg-muted")
  })

  it("draws no picture for a person passed as an empty string, and keeps the others", () => {
    const { container } = render(<MahaamTemplate photos={{ portraits: { noura: "" }, avatars: { khalid: "" } }} />)
    const srcs = Array.from(container.querySelectorAll("img")).map((img) => img.getAttribute("src") ?? "")
    expect(srcs.some((src) => src.includes("portrait-noura"))).toBe(false)
    expect(srcs.some((src) => src.includes("avatar-khalid"))).toBe(false)
    expect(srcs.some((src) => src.includes("portrait-khalid"))).toBe(true)
    expect(srcs.some((src) => src.includes("avatar-noura"))).toBe(true)
  })

  it("replaces one person and keeps the other defaults", () => {
    const { container } = render(<MahaamTemplate photos={{ portraits: { faisal: "/mine.webp" } }} />)
    const srcs = Array.from(container.querySelectorAll("img")).map((img) => img.getAttribute("src") ?? "")
    expect(srcs).toContain("/mine.webp")
    expect(srcs.some((src) => src.includes("portrait-faisal"))).toBe(false)
    expect(srcs.some((src) => src.includes("portrait-noura"))).toBe(true)
  })

  it("draws the flags itself: inline SVG, no flag file", () => {
    const { container } = render(<MahaamTemplate still />)
    expect(container.querySelectorAll('svg[viewBox="0 0 18 13"]').length).toBeGreaterThan(0)
    expect(container.innerHTML).not.toMatch(/flags\//)
  })

  it("draws no credits line by default, and the one it is given", () => {
    const { rerender } = render(<MahaamTemplate />)
    expect(screen.queryByText(/Freepik|Unsplash|Signac/)).toBeNull()
    rerender(<MahaamTemplate credits="Photos: Example." />)
    expect(screen.getByText("Photos: Example.")).toBeTruthy()
  })
})
