import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MahaamNavbar } from "./mahaam-navbar"
import { MahaamTemplate } from "./mahaam-template"

/*
 * The language switch: a globe Icon Button in the Navbar that flips the copy and
 * the direction with no reload.
 */

beforeEach(() => {
  window.matchMedia = vi.fn((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })) as unknown as typeof window.matchMedia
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
})

afterEach(cleanup)

const root = (container: HTMLElement) => container.firstElementChild as HTMLElement

describe("The Navbar's language switch", () => {
  it("is named for the language it switches to, in that language's own script", () => {
    const { rerender } = render(<MahaamNavbar />)
    const button = screen.getByRole("button", { name: "العربية" })
    expect(button.getAttribute("lang")).toBe("ar")
    rerender(<MahaamNavbar locale="ar" />)
    const back = screen.getByRole("button", { name: "English" })
    expect(back.getAttribute("lang")).toBe("en")
  })

  it("flips the template's copy and direction, and its name, with no reload", () => {
    const { container } = render(<MahaamTemplate />)
    expect(root(container).getAttribute("dir")).toBe("ltr")
    expect(root(container).getAttribute("lang")).toBe("en")
    expect(screen.getAllByText((content) => content.includes("Speak your day.")).length).toBeGreaterThan(0)

    fireEvent.click(screen.getByRole("button", { name: "العربية" }))
    expect(root(container).getAttribute("dir")).toBe("rtl")
    expect(root(container).getAttribute("lang")).toBe("ar")
    expect(screen.getAllByText((content) => content.includes("تحدّث عن يومك، ومهام يرتّب الباقي.")).length).toBeGreaterThan(0)
    expect(screen.queryAllByText((content) => content.includes("Speak your day.")).length).toBe(0)
    expect(screen.getByRole("button", { name: "English" })).toBeTruthy()
    expect(screen.queryByRole("button", { name: "العربية" })).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: "English" }))
    expect(root(container).getAttribute("dir")).toBe("ltr")
    expect(screen.getAllByText((content) => content.includes("Speak your day.")).length).toBeGreaterThan(0)
  })

  it("works with the keyboard", async () => {
    const user = userEvent.setup()
    const { container } = render(<MahaamTemplate />)
    const button = screen.getByRole("button", { name: "العربية" })
    button.focus()
    await user.keyboard("{Enter}")
    expect(root(container).getAttribute("dir")).toBe("rtl")
    screen.getByRole("button", { name: "English" }).focus()
    await user.keyboard(" ")
    expect(root(container).getAttribute("dir")).toBe("ltr")
  })

  it("starts in `defaultLocale`, and keeps its own state without `locale`", () => {
    const { container } = render(<MahaamTemplate defaultLocale="ar" />)
    expect(root(container).getAttribute("dir")).toBe("rtl")
    expect(screen.getByRole("button", { name: "English" })).toBeTruthy()
  })

  it("asks onLocaleChange, and when `locale` controls it waits for the new prop", () => {
    const onLocaleChange = vi.fn()
    const { container, rerender } = render(<MahaamTemplate locale="en" onLocaleChange={onLocaleChange} />)
    fireEvent.click(screen.getByRole("button", { name: "العربية" }))
    expect(onLocaleChange).toHaveBeenCalledWith("ar")
    // Controlled: nothing changes until the site sets `locale`.
    expect(root(container).getAttribute("dir")).toBe("ltr")
    rerender(<MahaamTemplate locale="ar" onLocaleChange={onLocaleChange} />)
    expect(root(container).getAttribute("dir")).toBe("rtl")
    fireEvent.click(screen.getByRole("button", { name: "English" }))
    expect(onLocaleChange).toHaveBeenLastCalledWith("en")
  })

  it("is hidden with `languageSwitch={false}`", () => {
    render(<MahaamTemplate languageSwitch={false} />)
    expect(screen.queryByRole("button", { name: "العربية" })).toBeNull()
    expect(screen.queryByRole("button", { name: "English" })).toBeNull()
  })

  it("keeps the Navbar alone working: it sets lang and dir on itself", () => {
    const { container } = render(<MahaamNavbar />)
    const header = container.querySelector("header") as HTMLElement
    expect(header.getAttribute("dir")).toBe("ltr")
    fireEvent.click(screen.getByRole("button", { name: "العربية" }))
    expect(header.getAttribute("dir")).toBe("rtl")
    expect(header.getAttribute("lang")).toBe("ar")
    expect(screen.getByText("تسجيل الدخول")).toBeTruthy()
  })

  it("has three links, no Changelog (that stays in the Footer), in both languages", () => {
    const { container } = render(<MahaamNavbar />)
    const nav = container.querySelector("nav") as HTMLElement
    expect(Array.from(nav.querySelectorAll("a")).map((a) => a.textContent)).toEqual(["Product", "For teams", "Pricing"])
    fireEvent.click(screen.getByRole("button", { name: "العربية" }))
    expect(Array.from(nav.querySelectorAll("a")).map((a) => a.textContent)).toEqual(["المنتج", "للفرق", "الأسعار"])
    expect(container.innerHTML).not.toMatch(/Changelog|سجل التحديثات/)
  })
})

describe("MahaamNavbar motion toggle slot", () => {
  it("draws the control it is given in the actions, and again at the top of the menu", () => {
    render(<MahaamNavbar motionToggle={<button type="button">Pause</button>} />)
    expect(screen.getAllByRole("button", { name: "Pause" })).toHaveLength(1)
    expect(screen.getByRole("banner").contains(screen.getByRole("button", { name: "Pause" }))).toBe(true)
  })

  it("draws nothing extra without it", () => {
    render(<MahaamNavbar />)
    expect(screen.queryByRole("button", { name: "Pause" })).toBeNull()
  })
})
