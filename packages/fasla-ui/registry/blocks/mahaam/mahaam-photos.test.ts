import { describe, expect, it } from "vitest"
import { MAHAAM_AVATARS, MAHAAM_PORTRAITS, mergePeople } from "./mahaam-photos"

describe("mergePeople", () => {
  it("keeps the default for a person left out", () => {
    expect(mergePeople(MAHAAM_AVATARS)).toEqual(MAHAAM_AVATARS)
    expect(mergePeople(MAHAAM_PORTRAITS, {})).toEqual(MAHAAM_PORTRAITS)
  })

  it("replaces only the person given", () => {
    expect(mergePeople(MAHAAM_PORTRAITS, { khalid: "/k.webp" })).toEqual({ ...MAHAAM_PORTRAITS, khalid: "/k.webp" })
  })

  it("turns an empty string into no picture, and leaves an explicit undefined at the default", () => {
    expect(mergePeople(MAHAAM_AVATARS, { noura: "" }).noura).toBeUndefined()
    expect(mergePeople(MAHAAM_AVATARS, { noura: undefined }).noura).toBe(MAHAAM_AVATARS.noura)
  })

  it("points the six defaults at the Mahaam host", () => {
    for (const url of [...Object.values(MAHAAM_AVATARS), ...Object.values(MAHAAM_PORTRAITS)]) {
      expect(url).toMatch(/^https:\/\/assets\.smicolon\.com\/fasla\/mahaam\/(avatar|portrait)-(noura|khalid|faisal)\.webp$/)
    }
  })
})
