import { describe, expect, it } from "vitest"
import { FASLA_MARKER, isFaslaFile } from "./marker.js"

const free = "// From Fasla UI (@fasla/button)\nexport const a = 1\n"
const pro = "// From Fasla UI (@fasla-pro/some-item)\nexport const b = 2\n"

describe("the Fasla file marker", () => {
  it("matches a file from the @fasla registry and one from @fasla-pro", () => {
    expect(FASLA_MARKER.test(free)).toBe(true)
    expect(FASLA_MARKER.test(pro)).toBe(true)
  })

  it("does not match another library's file or a look-alike registry", () => {
    expect(FASLA_MARKER.test("// From shadcn/ui\n")).toBe(false)
    expect(FASLA_MARKER.test("// From Fasla UI (@faslax/button)\n")).toBe(false)
    expect(FASLA_MARKER.test("// From Fasla UI (@fasla-other/button)\n")).toBe(false)
  })

  it("re-adding an installed item from either registry is a Fasla file, so add does not ask to overwrite", () => {
    expect(isFaslaFile(free, free)).toBe(true)
    expect(isFaslaFile(pro, pro)).toBe(true)
    // An edited file that still has the marker is still Fasla's.
    expect(isFaslaFile(pro.replace("2", "3"), pro)).toBe(true)
  })

  it("a file from another library with the same name still asks", () => {
    expect(isFaslaFile("export const other = true\n", pro)).toBe(false)
  })
})
