import { describe, expect, test } from "bun:test"
import { mkdirSync, mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import path from "node:path"
import { PRIVATE_FOLDER, PRIVATE_SKIP_MESSAGE, privateCheckout } from "./private-checkout.mjs"

describe("the skip condition of the free-only blocks-pages test", () => {
  test("a folder without the private folder is a public checkout: nothing is skipped", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "public-checkout-"))
    try {
      expect(privateCheckout(dir)).toBe(false)
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test("a folder with the private folder is the private checkout: skipped", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "private-checkout-"))
    try {
      mkdirSync(path.join(dir, PRIVATE_FOLDER))
      expect(privateCheckout(dir)).toBe(true)
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  test("the skip message says why it skips and where the check still runs", () => {
    expect(PRIVATE_SKIP_MESSAGE).toContain("skipped")
    expect(PRIVATE_SKIP_MESSAGE).toContain("public repository")
  })
})
