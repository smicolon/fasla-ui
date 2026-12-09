import { describe, expect, test } from "bun:test"
import { existsSync, readFileSync } from "node:fs"
import path from "node:path"

const docsRoot = path.resolve(import.meta.dir, "..")
const rules = readFileSync(path.join(docsRoot, "public/_redirects"), "utf8")
  .split("\n")
  .filter((line) => line.trim() && !line.startsWith("#"))
  .map((line) => line.trim().split(/\s+/))

describe("/docs without a language", () => {
  test("/docs and /docs/* open the English docs", () => {
    expect(rules).toContainEqual(["/docs", "/en/docs/", "301"])
    expect(rules).toContainEqual(["/docs/*", "/en/docs/:splat", "301"])
  })

  test("no rule's source can match a path under /en/ or /ar/", () => {
    for (const [from] of rules) {
      if (from.startsWith("/en") || from.startsWith("/ar")) continue
      // A source that starts with a placeholder matches any first segment, so it must name more after it.
      if (from.startsWith("/:")) expect(from).toMatch(/^\/:[a-z]+\/[a-z]/)
    }
    const sources = rules.map(([from]) => from).filter((from) => from.startsWith("/docs"))
    expect(sources).toEqual(["/docs", "/docs/*"])
  })

  test("the site serves nothing under a top-level /docs, so the redirect shadows no page", () => {
    // Pages live in app/[locale]/…; the only top-level folders are public/ assets.
    expect(existsSync(path.join(docsRoot, "public/docs"))).toBe(false)
    expect(existsSync(path.join(docsRoot, "app/docs"))).toBe(false)
    const out = path.join(docsRoot, "out")
    if (existsSync(out)) expect(existsSync(path.join(out, "docs"))).toBe(false)
  })
})
