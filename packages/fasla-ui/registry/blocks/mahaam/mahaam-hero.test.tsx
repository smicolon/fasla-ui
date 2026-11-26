import { afterEach, beforeEach, describe, expect, it, vi, type Mock } from "vitest"
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { MahaamHero, mahaamHeroCopy } from "./mahaam-hero"

/*
 * The Hero plays and loops, which the repo's motion rules otherwise forbid
 * (see mahaam-motion.ts). jsdom has no media queries or Web Animations, so they
 * are stubbed: the tests check what the section does with them, not how the
 * browser animates.
 */

let animate: Mock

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
  animate = vi.fn(() => ({ pause: vi.fn(), play: vi.fn(), cancel: vi.fn() })) as Mock
  Element.prototype.animate = animate as unknown as Element["animate"]
  setReducedMotion(false)
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

const en = mahaamHeroCopy.en.planner

describe("Mahaam Hero: the finished state", () => {
  it("is what reduced motion shows, with nothing animating", () => {
    render(<MahaamHero reducedMotion />)
    expect(screen.getByText(en.added(3))).toBeTruthy()
    expect(screen.getByText(/☑ Pricing table/)).toBeTruthy()
    expect(screen.getByText(/☐ Delivery timeline/)).toBeTruthy()
    expect(animate).not.toHaveBeenCalled()
  })

  it("is what the visitor's own reduced-motion setting shows", () => {
    setReducedMotion(true)
    render(<MahaamHero />)
    expect(screen.getByText(en.added(3))).toBeTruthy()
    expect(animate).not.toHaveBeenCalled()
  })

  it("is Figma's Arabic copy in the Arabic locale", () => {
    render(<MahaamHero locale="ar" reducedMotion />)
    expect(screen.getByText("أُضيفت 3 مهام من ملاحظتك الصوتية")).toBeTruthy()
    expect(screen.getByText("ابدأ مع مهام مجانًا")).toBeTruthy()
  })
})

describe("Mahaam Hero: paused", () => {
  it("holds the frame it is given: two blocks have landed at frame 80", () => {
    render(<MahaamHero paused frame={80} />)
    expect(screen.getByText(en.added(2))).toBeTruthy()
    expect(screen.getByText(/☐ Pricing table/)).toBeTruthy()
  })

  it("does not advance", () => {
    vi.useFakeTimers()
    render(<MahaamHero paused frame={80} />)
    act(() => {
      vi.advanceTimersByTime(60 * 200)
    })
    expect(screen.getByText(en.added(2))).toBeTruthy()
  })
})

describe("Mahaam Hero: the pause prop", () => {
  it("draws no pause button of its own", () => {
    render(<MahaamHero />)
    expect(screen.queryByRole("button", { name: /animation/ })).toBeNull()
  })

  it("stops where it stands when `paused` turns true, and plays on when it turns false", () => {
    vi.useFakeTimers()
    const { rerender } = render(<MahaamHero paused={false} />)
    act(() => {
      vi.advanceTimersByTime(60 * 20)
    })
    rerender(<MahaamHero paused />)
    act(() => {
      vi.advanceTimersByTime(60 * 200)
    })
    // It stopped at frame 20: the voice note is still being typed.
    expect(screen.getByText(en.listening)).toBeTruthy()
    rerender(<MahaamHero paused={false} />)
    act(() => {
      vi.advanceTimersByTime(60 * 100)
    })
    expect(screen.getByText(en.added(3))).toBeTruthy()
  })

  it("holds the finished frame with `still`", () => {
    vi.useFakeTimers()
    render(<MahaamHero still />)
    act(() => {
      vi.advanceTimersByTime(60 * 400)
    })
    expect(screen.getByText(en.added(3))).toBeTruthy()
  })
})

describe("Mahaam Hero: playing", () => {
  it("starts from the first frame and plays through, then loops", () => {
    vi.useFakeTimers()
    render(<MahaamHero />)
    expect(screen.getByText(en.listening)).toBeTruthy()
    act(() => {
      vi.advanceTimersByTime(60 * 100)
    })
    expect(screen.getByText(en.added(3))).toBeTruthy()
    // The blocks fade at frame 190 and the loop begins again at frame 201.
    act(() => {
      vi.advanceTimersByTime(60 * 105)
    })
    expect(screen.getByText(en.listening)).toBeTruthy()
  })

  it("waits while the pointer is over the painting, and goes on when it leaves", () => {
    vi.useFakeTimers()
    const { container } = render(<MahaamHero />)
    const scene = container.querySelector('[data-slot="mahaam-hero-scene"]') as HTMLElement
    act(() => {
      vi.advanceTimersByTime(60 * 20)
    })
    fireEvent.pointerEnter(scene)
    act(() => {
      vi.advanceTimersByTime(60 * 200)
    })
    expect(screen.getByText(en.listening)).toBeTruthy()
    fireEvent.pointerLeave(scene)
    act(() => {
      vi.advanceTimersByTime(60 * 100)
    })
    expect(screen.getByText(en.added(3))).toBeTruthy()
  })

  it("runs its animations, and stops them when paused", () => {
    const { rerender } = render(<MahaamHero />)
    expect(animate).toHaveBeenCalled()
    const pauses = (animate.mock.results as { value: { pause: ReturnType<typeof vi.fn> } }[]).map((result) => result.value.pause)
    rerender(<MahaamHero paused />)
    expect(pauses.some((pause) => pause.mock.calls.length > 0)).toBe(true)
  })
})

describe("MahaamHero task tints", () => {
  it("gives the Lunch and Sanad tasks one opaque fill with the tint laid over it, as Figma does", () => {
    setReducedMotion(true)
    render(<MahaamHero reducedMotion still />)
    const tasks = Array.from(document.querySelectorAll("div")).filter((el) => /absolute/.test(el.className) && /rounded-\[10px\]/.test(el.className))
    const lunch = tasks.find((el) => el.textContent?.includes("Lunch with Noura"))!
    const sanad = tasks.find((el) => el.textContent?.includes("Sanad quote"))!
    const own = (el: Element) => el.className.split(/\s+/)
    // `bg-card` must be the element's only background class: tailwind-merge 3 (Tailwind 4) drops it beside a gradient class and the task turns see-through.
    expect(own(lunch).filter((name) => name.startsWith("bg-"))).toEqual(["bg-card"])
    expect(own(lunch)).toContain("before:bg-soft-warning-20")
    expect(own(sanad).filter((name) => name.startsWith("bg-"))).toEqual(["bg-card"])
    expect(own(sanad)).toContain("before:bg-soft-destructive")
    for (const task of [lunch, sanad]) {
      expect(own(task)).toEqual(expect.arrayContaining(["isolate", "before:absolute", "before:inset-0", "before:-z-10", "before:rounded-[inherit]", "overflow-hidden", "rounded-[10px]"]))
      expect(own(task).some((name) => name.startsWith("bg-gradient"))).toBe(false)
    }
  })
})

