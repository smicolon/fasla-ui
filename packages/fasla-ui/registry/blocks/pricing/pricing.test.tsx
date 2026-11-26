import { describe, it, expect } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { Figures } from "./pricing"
import { PricingTiers } from "../pricing-tiers/PricingTiers"

describe("Figures", () => {
  it("isolates every figure in its own left-to-right run, and leaves a trailing % outside it", () => {
    const { container } = render(
      <p>
        <Figures>{"8 مقاعد × $29 × 12 شهرًا · وفّر 17%"}</Figures>
      </p>
    )
    const runs = [...container.querySelectorAll("bdi")].map((bdi) => [bdi.getAttribute("dir"), bdi.textContent])
    expect(runs).toEqual([
      ["ltr", "8"],
      ["ltr", "$29"],
      ["ltr", "12"],
      ["ltr", "17"],
    ])
    expect(container.textContent).toBe("8 مقاعد × $29 × 12 شهرًا · وفّر 17%")
  })

  it("keeps figures joined by a slash in one run, so 24/7 is not read back as 7/24", () => {
    const { container } = render(<Figures>{"دعم محادثة 24/7"}</Figures>)
    expect([...container.querySelectorAll("bdi")].map((bdi) => bdi.textContent)).toEqual(["24/7"])
  })
})

describe("Pricing Tiers", () => {
  it("opens on Yearly, and the toggle swaps every price and its note", () => {
    render(<PricingTiers />)
    expect(screen.getByRole("tab", { name: "Yearly" }).getAttribute("aria-selected")).toBe("true")
    expect(screen.getByText("$24")).toBeTruthy()
    fireEvent.click(screen.getByRole("tab", { name: "Monthly" }))
    expect(screen.getByText("$29")).toBeTruthy()
    expect(screen.queryByText("$24")).toBeNull()
    expect(screen.getAllByText("Billed monthly")).toHaveLength(3)
  })
})
