import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { ContactUsClassicCentered, contactUsClassicCenteredCopy } from "./contact-us-classic-centered"
import { ContactUsRuledSplitForm, contactUsRuledSplitFormCopy } from "./contact-us-ruled-split-form"

// What these tests can and cannot prove: jsdom has no layout, so the Figma
// sizes and the container-query layouts were measured in a browser. These
// assert the contract around them: the copy in both languages, the checks a
// form makes, what it sends, and the Arabic rules.

type Block = React.ComponentType<{ locale?: "en" | "ar"; onSubmit?: (values: Record<string, unknown>) => void | Promise<void> } & Record<string, unknown>>

interface Case {
  name: string
  Block: Block
  copy: { en: object; ar: object }
  /** The labels (or accessible names) of the required fields, as English writes them. */
  required: string[]
  /** What to type: label -> value. */
  typed: Record<string, string>
  /** Checkboxes to tick, by label. */
  ticked: string[]
  /** What `onSubmit` is called with, besides the defaults every field gets. */
  sent: Record<string, unknown>
  /** Every key `onSubmit` receives. */
  keys: string[]
  /** True when no field has a label row, so the word "Required" shows nowhere. */
  labelless?: boolean
}

const CASES: Case[] = [
  {
    name: "Classic Centered",
    Block: ContactUsClassicCentered as Block,
    copy: contactUsClassicCenteredCopy,
    required: ["Work email", "Message"],
    typed: { "Work email": "sara@company.com", "Message": "  A new site  " },
    ticked: ["I agree to the Fasla privacy policy."],
    sent: { email: "sara@company.com", message: "A new site", consent: true },
    keys: ["firstName", "lastName", "email", "topic", "message", "consent"],
  },
  {
    name: "Ruled Split Form",
    Block: ContactUsRuledSplitForm as Block,
    copy: contactUsRuledSplitFormCopy,
    required: ["Name", "Email", "Message"],
    typed: { "Name": "Sara", "Email": "sara@company.com", "Message": "Hello" },
    ticked: [],
    sent: { name: "Sara", subject: "General", email: "sara@company.com", message: "Hello" },
    keys: ["name", "subject", "email", "message"],
  },
]

const field = (label: string) => screen.getByLabelText(label)

const submit = (container: HTMLElement) => fireEvent.submit(container.querySelector("form")!)

const strings = (value: unknown): string[] =>
  typeof value === "string" ? [value] : value && typeof value === "object" ? Object.values(value).flatMap(strings) : []

describe.each(CASES)("$name", ({ Block, copy, required, typed, ticked, sent, keys, labelless }) => {
  it.each(["en", "ar"] as const)("is a labelled section holding a form, in %s", (locale) => {
    const { container } = render(<Block locale={locale} />)
    const section = container.querySelector("section")!
    // Its heading, an h2, or (where a block has none) its first small label.
    const label = document.getElementById(section.getAttribute("aria-labelledby")!)
    expect(label?.textContent?.trim()).toBeTruthy()
    expect(container.querySelector("form")).toBeTruthy()
  })

  it("names each required field that is empty, and sends nothing", () => {
    const onSubmit = vi.fn()
    const { container } = render(<Block onSubmit={onSubmit} />)
    submit(container)
    expect(container.querySelectorAll("[data-invalid]").length).toBeGreaterThanOrEqual(required.length)
    expect(onSubmit).not.toHaveBeenCalled()
    for (const label of required) expect(field(label).getAttribute("aria-invalid")).toBe("true")
  })

  it("sends every field by name once the required ones are filled, then thanks the reader", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    const { container } = render(<Block onSubmit={onSubmit} />)
    for (const [label, value] of Object.entries(typed)) fireEvent.change(field(label), { target: { value } })
    for (const label of ticked) fireEvent.click(field(label))
    submit(container)
    await waitFor(() => expect(screen.getByRole("status")).toBeTruthy())
    const values = onSubmit.mock.calls[0]![0] as Record<string, unknown>
    expect(Object.keys(values).sort()).toEqual([...keys].sort())
    expect(values).toEqual(expect.objectContaining(sent))
  })

  it("shows the send error in Arabic too, when onSubmit rejects", async () => {
    const onSubmit = vi.fn().mockRejectedValue(new Error("no"))
    const { container } = render(<Block locale="ar" onSubmit={onSubmit} />)
    const arabic = copy.ar as Record<string, unknown>
    const labels = Object.values(typed)
    expect(labels.length).toBeGreaterThan(0)
    // Fill by position: the Arabic labels are the copy's own strings.
    const inputs = [...container.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input:not([type=checkbox]):not([type=hidden]), textarea")]
    const email = inputs.find((input) => input.getAttribute("type") === "email")!
    fireEvent.change(email, { target: { value: "sara@company.com" } })
    for (const input of inputs.filter((item) => item.getAttribute("aria-required") === "true" && item !== email && item.tagName !== "SELECT")) fireEvent.change(input, { target: { value: "x" } })
    container.querySelectorAll<HTMLInputElement>("input[type=checkbox][aria-required=true]").forEach((box) => fireEvent.click(box))
    submit(container)
    await waitFor(() => expect(screen.getByRole("alert").textContent).toBe(arabic.error))
  })

  it.each([["en", "Required"], ["ar", "مطلوب"]] as const)("shows the word %s on each required field that has a label row, and no asterisk anywhere", (locale, word) => {
    const { container } = render(<Block locale={locale} />)
    const words = screen.queryAllByText(word)
    if (labelless) {
      // No label row, so no word; the fields are still required in behaviour.
      expect(words).toHaveLength(0)
      expect(container.querySelectorAll("[aria-required=true]").length).toBeGreaterThanOrEqual(required.length)
    } else {
      expect(words.length).toBeGreaterThanOrEqual(required.filter((label) => !ticked.includes(label)).length)
      expect(words.length).toBeGreaterThan(0)
    }
    // Each one sits in the atom's own Top Right label slot, never in a custom element.
    for (const node of words) expect(node.getAttribute("data-slot")).toMatch(/label-end$/)
    expect(container.textContent).not.toContain("*")
    expect([...container.querySelectorAll("input,textarea")].some((node) => (node.getAttribute("placeholder") ?? "").includes("*"))).toBe(false)
  })

  it("writes Arabic without a middle dot, a dash, an Arabic-Indic digit or a percent sign", () => {
    const arabic = strings(copy.ar).join("\n")
    expect(arabic).not.toMatch(/[·—]|(?<!\d)–|–(?!\d)/)
    expect(arabic).not.toMatch(/[٠-٩%٪]/)
  })

  it("has Arabic copy for every English string", () => {
    expect(Object.keys(copy.ar).sort()).toEqual(Object.keys(copy.en).sort())
  })
})

describe("Classic Centered", () => {
  it("offers the address underneath as a mail link, in one left-to-right run", () => {
    render(<ContactUsClassicCentered emailAddress="team@fasla.com" />)
    const link = screen.getByRole("link", { name: "team@fasla.com" })
    expect(link.getAttribute("href")).toBe("mailto:team@fasla.com")
    expect(link.querySelector("bdi")?.getAttribute("dir")).toBe("ltr")
  })
})

describe("Ruled Split Form", () => {
  it("starts on its first subject, and holds the message group to Figma's 104px", () => {
    render(<ContactUsRuledSplitForm />)
    expect(screen.getByRole("combobox").textContent).toContain("General")
    expect(screen.getByLabelText("Message").closest("[data-slot=textarea-field]")?.className).toContain("min-h-[104px]")
  })

  it("limits the message to 500 characters and shows the counter from 400", () => {
    render(<ContactUsRuledSplitForm />)
    expect(screen.getByLabelText("Message").getAttribute("maxlength")).toBe("500")
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "a".repeat(400) } })
    expect(screen.getByText("400/500")).toBeTruthy()
  })

  it("draws a vertical rule from Tablet up and a horizontal one on phones", () => {
    const { container } = render(<ContactUsRuledSplitForm />)
    expect(container.querySelector("[data-reveal=draw-y]")).toBeTruthy()
    expect(container.querySelector("[data-reveal=draw-x]")).toBeTruthy()
  })
})
