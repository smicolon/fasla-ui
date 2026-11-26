import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { cleanup, render } from "@testing-library/react"
import { MahaamFeatures } from "./mahaam-features"

beforeEach(() => {
  window.matchMedia = vi.fn((query: string) => ({
    matches: query.includes("prefers-reduced-motion: reduce"),
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })) as unknown as typeof window.matchMedia
})

afterEach(() => {
  cleanup()
})

const own = (el: Element) => el.className.split(/\s+/)
const bgClasses = (el: Element) => own(el).filter((name) => name.startsWith("bg-"))

/*
 * Every tinted surface keeps one opaque fill (`bg-card`) and lays its tint over it as a `before:` layer.
 * tailwind-merge 3 (Tailwind 4 projects) drops `bg-card` when a gradient class sits beside it, and the surface
 * turns see-through; this test pins the class shape that survives both versions.
 */
describe("MahaamFeatures surfaces", () => {
  it("gives each of the three stages one opaque fill and its Figma tint as a layer", () => {
    render(<MahaamFeatures reducedMotion still />)
    const stages = Array.from(document.querySelectorAll("div")).filter((el) => /shrink-0/.test(el.className) && /justify-center/.test(el.className) && /rounded-2xl/.test(el.className))
    expect(stages).toHaveLength(3)
    const tints = ["before:bg-soft-info", "before:bg-soft-warning", "before:bg-soft-success"]
    stages.forEach((stage, index) => {
      expect(bgClasses(stage)).toEqual(["bg-card"])
      expect(own(stage)).toEqual(expect.arrayContaining([tints[index]!, "relative", "isolate", "before:absolute", "before:inset-0", "before:-z-10", "before:rounded-[inherit]", "overflow-hidden", "rounded-2xl"]))
      expect(own(stage).some((name) => name.startsWith("bg-gradient"))).toBe(false)
    })
  })

  it("draws the language bubbles with the one solid muted fill", () => {
    render(<MahaamFeatures reducedMotion still />)
    const bubbles = Array.from(document.querySelectorAll("div")).filter((el) => /absolute/.test(el.className) && /rounded-\[14px\]/.test(el.className) && /px-3\.5/.test(el.className))
    expect(bubbles.length).toBeGreaterThan(0)
    for (const bubble of bubbles) {
      expect(bgClasses(bubble)).toEqual(["bg-muted"])
      expect(own(bubble).some((name) => name.startsWith("bg-gradient"))).toBe(false)
    }
  })

  it("draws the sent button on the opaque card with the success tint over it", () => {
    render(<MahaamFeatures reducedMotion still />)
    const sent = Array.from(document.querySelectorAll("span")).find((el) => /rounded-lg/.test(el.className) && /px-3/.test(el.className) && el.textContent === "Sent to #marketing")!
    expect(sent).toBeTruthy()
    expect(bgClasses(sent)).toEqual(["bg-card"])
    expect(own(sent)).toEqual(expect.arrayContaining(["before:bg-soft-success", "isolate", "relative", "before:absolute", "before:inset-0", "before:-z-10", "before:rounded-[inherit]"]))
  })
})
