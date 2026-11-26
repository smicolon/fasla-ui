import { afterEach, describe, expect, it } from "vitest"
import { cleanup, render, screen } from "@testing-library/react"
import { MahaamPlans } from "./mahaam-plans"

afterEach(cleanup)

describe("MahaamPlans", () => {
  it("puts the Most popular badge on the card's own inverse colours, in both languages", () => {
    for (const [locale, text] of [
      ["en", "Most popular"],
      ["ar", "الأكثر طلبًا"],
    ] as const) {
      render(<MahaamPlans locale={locale} />)
      const card = screen.getByText(text).closest("article") as HTMLElement
      expect(card.className).toContain("bg-background-inverse")
      const badge = Array.from(card.querySelectorAll("*")).find((el) => el.contains(screen.getByText(text)) && el.className.includes("bg-foreground-inverse"))
      expect(badge?.className).toContain("text-background-inverse")
      expect(badge?.className).toContain("bg-none")
      cleanup()
    }
  })
})
