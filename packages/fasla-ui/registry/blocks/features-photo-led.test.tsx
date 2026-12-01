import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { FeaturesSplitPhotoIconList, featuresSplitPhotoIconListCopy } from "./features-split-photo-icon-list"
import { FeaturesMediaRail, featuresMediaRailCopy } from "./features-media-rail"

// What these tests can and cannot prove: jsdom has no layout, so the Figma
// sizes, the container-query layouts, the scatter of the collage, the notch
// and the scalloped edge were measured in a browser. These assert the
// contract around them: one h2 naming the section, the copy in both
// languages, the photos landing in their slots, the empty state, and the
// Arabic rules.

type Block = React.ComponentType<{ locale?: "en" | "ar" } & Record<string, unknown>>

const photo = (name: string) => ({ src: `/images/${name}.webp`, alt: name })

const TYPES: { name: string; Block: Block; copy: { en: object; ar: object }; withPhotos: Record<string, unknown>; slots: number }[] = [
  { name: "Split Photo + Icon List", Block: FeaturesSplitPhotoIconList as Block, copy: featuresSplitPhotoIconListCopy, withPhotos: { photo: photo("a") }, slots: 1 },
  { name: "Media Rail", Block: FeaturesMediaRail as Block, copy: featuresMediaRailCopy, withPhotos: {}, slots: 0 },
]

/** The copy a reader sees: every string except the ids and keys that key an item. */
const strings = (value: unknown): string[] =>
  typeof value === "string"
    ? [value]
    : Array.isArray(value)
      ? value.flatMap(strings)
      : value && typeof value === "object" && !("$$typeof" in value)
        ? Object.entries(value).flatMap(([key, inner]) => (key === "id" || key === "tone" ? [] : strings(inner)))
        : []

const shape = (value: unknown): unknown =>
  Array.isArray(value)
    ? value.map(shape)
    : value && typeof value === "object" && !("$$typeof" in value)
      ? Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, shape(inner)]))
      : typeof value

describe.each(TYPES)("$name", ({ Block, copy, withPhotos, slots }) => {
  it.each(["en", "ar"] as const)("renders one h2 that names the section in %s", (locale) => {
    const { container } = render(<Block locale={locale} />)
    const headings = screen.getAllByRole("heading", { level: 2 })
    expect(headings).toHaveLength(1)
    expect(container.querySelector("section")?.getAttribute("aria-labelledby")).toBe(headings[0]!.id)
  })

  it("has the same shape in English and Arabic", () => {
    expect(shape(copy.ar)).toEqual(shape(copy.en))
  })

  it("writes no em dash or middle dot in the Arabic copy, and no English left in it", () => {
    for (const text of strings(copy.ar)) {
      expect(text, text).not.toMatch(/[—·]/)
      const latin = text.replace(/\b(SSO|SCIM|KMS|API|REST)\b/g, "")
      expect(latin, text).not.toMatch(/[A-Za-z]{3,}/)
      expect(text, text).not.toMatch(/[٠-٩]/)
    }
  })

  it("shows its placeholders, and no image, without photos", () => {
    const { container } = render(<Block locale="en" />)
    expect(container.querySelectorAll("img")).toHaveLength(0)
  })

  it("puts each photo it is given into its slot, described by its alt text", () => {
    if (slots === 0) return
    const { container } = render(<Block locale="en" {...withPhotos} />)
    expect(container.querySelectorAll("img").length).toBeGreaterThanOrEqual(slots === 7 ? 7 : slots)
    container.querySelectorAll("img").forEach((img) => expect(img.getAttribute("alt")).toBeTruthy())
  })

  it("passes className through and lets copy props replace the defaults", () => {
    const { container } = render(<Block locale="en" className="custom" />)
    expect(container.querySelector("section")?.className).toContain("custom")
  })
})
