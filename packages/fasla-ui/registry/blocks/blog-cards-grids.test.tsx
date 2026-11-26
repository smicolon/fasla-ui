import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { BlogCardsClassic3UpGrid, blogCardsClassic3UpGridCopy } from "./blog-cards-classic-3-up-grid"
import { BlogCardsFeaturedTwoUp, blogCardsFeaturedTwoUpCopy } from "./blog-cards-featured-two-up"
import { BlogCardsOverlayPhotoTrio, blogCardsOverlayPhotoTrioCopy } from "./blog-cards-overlay-photo-trio"

// What these tests can and cannot prove: jsdom has no layout, so the Figma
// sizes, the container-query layouts and the hover motion were measured in a
// browser. These assert the contract around them: the copy, the semantics of
// a card (one link, the title's), the empty state, and the Arabic rules.

type Block = React.ComponentType<{ locale?: "en" | "ar" } & Record<string, unknown>>

const GRIDS: { name: string; Block: Block; copy: { en: object; ar: object }; links: number; empty: Record<string, unknown> }[] = [
  { name: "Classic 3-Up Grid", Block: BlogCardsClassic3UpGrid as Block, copy: blogCardsClassic3UpGridCopy, links: 4, empty: { posts: [] } },
  { name: "Featured + Two-Up", Block: BlogCardsFeaturedTwoUp as Block, copy: blogCardsFeaturedTwoUpCopy, links: 3, empty: { posts: [] } },
  { name: "Overlay Photo Trio", Block: BlogCardsOverlayPhotoTrio as Block, copy: blogCardsOverlayPhotoTrioCopy, links: 4, empty: { posts: [] } },
]

const strings = (value: unknown): string[] =>
  typeof value === "string" ? [value] : value && typeof value === "object" ? Object.values(value).flatMap(strings) : []

describe.each(GRIDS)("$name", ({ Block, copy, links, empty }) => {
  it.each(["en", "ar"] as const)("renders its heading and one link per article in %s", (locale) => {
    const { container } = render(<Block locale={locale} />)
    expect(screen.getByRole("heading", { level: 2 })).toBeTruthy()
    // A card is one link, named by its title, and holds no link of its own inside: the header button
    // is the one extra link where there is one.
    const cards = container.querySelectorAll("li > a, a[aria-labelledby]")
    expect(cards.length).toBeGreaterThan(0)
    cards.forEach((card) => {
      expect(card.querySelectorAll("a").length).toBe(0)
      const name = card.getAttribute("aria-labelledby")
      expect(name && container.querySelector(`[id="${name}"]`)?.tagName).toBe("H3")
    })
    expect(container.querySelectorAll("a").length).toBeLessThanOrEqual(links)
  })

  it("shows its empty line, and no cards, when it has nothing to show", () => {
    const { container } = render(<Block locale="en" {...empty} />)
    expect(container.querySelectorAll("a[aria-labelledby]").length).toBe(0)
    expect(screen.getByText("No articles yet.", { exact: false })).toBeTruthy()
  })

  it("keeps Arabic free of em dashes and middle dots", () => {
    for (const text of strings(copy.ar)) {
      expect(text, text).not.toMatch(/[—·]/)
    }
  })
})

describe("the covers", () => {
  it("show a photo when one is passed and a placeholder when none is", () => {
    const { container, rerender } = render(<BlogCardsClassic3UpGrid />)
    expect(container.querySelectorAll("img").length).toBe(0)
    const posts = blogCardsClassic3UpGridCopy.en.posts.map((post) => ({ ...post, image: { src: "/a.webp", alt: "A photo" } }))
    rerender(<BlogCardsClassic3UpGrid posts={posts} />)
    expect(container.querySelectorAll("img").length).toBe(3)
    expect(screen.getAllByAltText("A photo")).toHaveLength(3)
  })

  it("hides the author avatars from assistive technology, since the name sits beside them", () => {
    const { container } = render(<BlogCardsClassic3UpGrid />)
    container.querySelectorAll('[data-slot="avatar"]').forEach((avatar) => expect(avatar.getAttribute("aria-hidden")).toBe("true"))
  })
})

describe("Overlay Photo Trio titles", () => {
  it("keeps the three card titles short enough for one line at the side-by-side card widths (363px, 300px)", () => {
    const titles = (locale: "en" | "ar") => blogCardsOverlayPhotoTrioCopy[locale].posts.map((post) => post.title)
    expect(titles("en")).toEqual(["Mirroring is not flipping", "Motion, with restraint", "Specimens are for arguing"])
    expect(titles("ar")[1]).toBe("رموز الحركة وضبط النفس")
    for (const locale of ["en", "ar"] as const) {
      for (const title of titles(locale)) expect(String(title).length, String(title)).toBeLessThanOrEqual(28)
    }
  })
})
