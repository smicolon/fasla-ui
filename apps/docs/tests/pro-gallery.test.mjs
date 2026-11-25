import { describe, expect, test } from "bun:test"
import { readFileSync } from "node:fs"
import path from "node:path"
import { GALLERY_FAMILIES, frameSrc, getCodeHref, manifestFamily, previewBase } from "../lib/pro-gallery.ts"

const docsRoot = path.resolve(import.meta.dir, "..")
const read = (file) => readFileSync(path.join(docsRoot, file), "utf8")
const PAGE = "app/[locale]/docs/blocks/[family]/page.pro.tsx"
const COMPONENT = "components/pro-gallery.tsx"

describe("Pro gallery: the preview host's address", () => {
  test("an empty or missing address means Coming soon", () => {
    for (const value of [undefined, "", "   "]) expect(previewBase(value)).toBe(null)
  })

  test("keeps only the origin of an https address, or a local one", () => {
    expect(previewBase("https://preview.fasla.smicolon.com/")).toBe("https://preview.fasla.smicolon.com")
    expect(previewBase("https://preview.fasla.smicolon.com/some/path")).toBe("https://preview.fasla.smicolon.com")
    expect(previewBase("http://localhost:4411")).toBe("http://localhost:4411")
    expect(previewBase("http://preview.example.com")).toBe(null)
    expect(previewBase("not a url")).toBe(null)
  })

  test("the page reads the variable where it uses it, so the build inlines it", () => {
    expect(read(PAGE)).toContain("previewBase(process.env.NEXT_PUBLIC_PRO_PREVIEW_URL)")
  })
})

describe("Pro gallery: addresses carry numbers, never registry names", () => {
  test("a frame is <host>/<locale>/<family>/<n>/", () => {
    expect(frameSrc("https://preview.fasla.smicolon.com", "ar", "navbar", 3, "dark")).toBe(
      "https://preview.fasla.smicolon.com/ar/navbar/3/?theme=dark"
    )
  })

  test("Get Code opens the pricing section", () => {
    expect(getCodeHref("en")).toBe("/en/#pricing")
    expect(getCodeHref("ar")).toBe("/ar/#pricing")
  })

  test("stage 1 has the Navbar family only", () => {
    expect(GALLERY_FAMILIES.map(({ key }) => key)).toEqual(["navbar"])
  })
})

describe("Pro gallery: the manifest", () => {
  const live = { status: "live", types: [{ n: 1, name: { en: "Default", ar: "الافتراضي" } }] }

  test("a live family lists its Types; a soon one, a missing one or a broken one does not", () => {
    expect(manifestFamily({ families: { navbar: live } }, "navbar")).toEqual(live)
    expect(manifestFamily({ families: { navbar: { status: "soon" } } }, "navbar")).toEqual({ status: "soon" })
    expect(manifestFamily({ families: {} }, "navbar")).toBe(null)
    expect(manifestFamily(null, "navbar")).toBe(null)
    expect(manifestFamily({ families: { navbar: { status: "live", types: "x" } } }, "navbar")).toBe(null)
    expect(manifestFamily({ families: { navbar: { status: "live", types: [{ n: "1" }] } } }, "navbar")).toEqual({ status: "soon" })
  })
})

describe("Pro gallery: preview only", () => {
  test("the page is built only with the launch-day switch (page.pro.tsx)", () => {
    expect(read(PAGE)).toContain("generateStaticParams")
    expect(read("next.config.mjs")).toContain('"pro.tsx"')
  })

  test("no code, no copy button, no registry, no install command", () => {
    for (const file of [PAGE, COMPONENT, "lib/pro-gallery.ts"]) {
      const source = read(file)
      expect(source, file).not.toContain("CodeBlock")
      expect(source, file).not.toContain("clipboard")
      expect(source, file).not.toContain("CopyCommand")
      expect(source, file).not.toMatch(/\/r\/|registry\.json|npx |shadcn@/)
    }
  })

  test("every card has the Pro label, Get Code with a lock, and the three switchers", () => {
    const source = read(COMPONENT)
    expect(source).toContain("{labels.proBadge}")
    expect(source).toContain("<Lock")
    expect(source).toContain("{labels.getCode}")
    for (const label of ["labels.viewport", "labels.theme", "labels.language"]) expect(source).toContain(`label={${label}}`)
  })

  test("the labels in both languages", () => {
    const en = JSON.parse(read("messages/en.json")).docs.blocksGallery
    const ar = JSON.parse(read("messages/ar.json")).docs.blocksGallery
    expect(en.getCode).toBe("Get Code")
    expect(ar.getCode).toBe("احصل على الكود")
    expect(en.proBadge).toBe("Pro")
    expect(ar.proBadge).toBe("Pro")
    expect(ar.soon.body).toContain("المجموعة")
  })

  test("frames trust messages only from the preview host and their own window", () => {
    const source = read(COMPONENT)
    expect(source).toContain("event.origin !== base || event.source !== frameRef.current?.contentWindow")
    expect(source).toContain("postMessage({ type: PREVIEW_MESSAGE.theme, theme: value }, base)")
  })
})
