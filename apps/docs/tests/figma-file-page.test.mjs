import { describe, expect, test } from "bun:test"
import { readFileSync } from "node:fs"
import { spawnSync } from "node:child_process"
import path from "node:path"

const docsRoot = path.resolve(import.meta.dir, "..")
const repoRoot = path.resolve(docsRoot, "../..")
const read = (file) => readFileSync(path.join(docsRoot, file), "utf8")
const en = JSON.parse(read("messages/en.json"))
const ar = JSON.parse(read("messages/ar.json"))
const PAGE = "app/[locale]/docs/get-the-figma-file/page.tsx"
// Spelled in parts, so this file does not carry a Figma address (scripts/check-free-only.mjs).
const FREE_URL = ["https://www.", "figma", ".com/design/aSuvZnw85cR9tYYylSezk8/Fasla-Free"].join("")

describe("Get the Figma file: the Free file link", () => {
  test("the address is one exported constant, with no query and no node-id", () => {
    expect(read("lib/pro-install-page.ts")).toContain(`export const FIGMA_FREE_FILE_URL = "${FREE_URL}" as const`)
    expect(FREE_URL).not.toMatch(/[?#]|node-id/)
  })

  test("the page uses the constant and opens it in a new tab, safely", () => {
    const page = read(PAGE)
    expect(page).toContain("href={FIGMA_FREE_FILE_URL}")
    expect(page).toContain('target="_blank"')
    expect(page).toContain('rel="noopener noreferrer"')
    expect(page).not.toContain("figma.com")
  })

  test("the wording, in both languages, with the same keys", () => {
    expect(en.docs.figmaFile.free.open).toBe("Open the Free Figma file")
    expect(ar.docs.figmaFile.free.open).toBe("افتح ملف Figma المجاني")
    expect(en.docs.figmaFile.free.duplicate).toContain("Duplicate to your drafts")
    // Figma's menu name stays English in both languages, in its own left-to-right unit.
    for (const messages of [en, ar]) expect(messages.docs.figmaFile.free.duplicate).toContain("<name>Duplicate to your drafts</name>")
    expect(ar.docs.figmaFile.free.duplicate).not.toContain("نسخ إلى")
    expect(read(PAGE)).toContain('<bdi dir="ltr">{chunks}</bdi>')
    expect(Object.keys(ar.docs.figmaFile.free)).toEqual(Object.keys(en.docs.figmaFile.free))
    expect(Object.keys(ar.docs.figmaFile)).toEqual(Object.keys(en.docs.figmaFile))
  })

  test("the page's text holds no Figma address of its own", () => {
    expect(JSON.stringify([en.docs.figmaFile, ar.docs.figmaFile])).not.toMatch(/figma\.com|https?:/)
  })

  test("the free-only check allows this address and no other", () => {
    expect(readFileSync(path.join(repoRoot, "scripts/check-free-only.mjs"), "utf8")).toContain('"design/aSuvZnw85cR9tYYylSezk8/Fasla-Free"')
    const tracked = spawnSync("git", ["grep", "-lE", "figma\\.com/(design|file)"], { cwd: repoRoot, encoding: "utf8" })
    const files = tracked.stdout.split("\n").filter(Boolean).sort()
    expect(files).toEqual(["apps/docs/lib/pro-install-page.ts"])
    const lines = spawnSync("git", ["grep", "-hoE", "figma\\.com/(design|file)/[A-Za-z0-9_/-]+"], { cwd: repoRoot, encoding: "utf8" }).stdout.split("\n").filter(Boolean)
    expect(new Set(lines)).toEqual(new Set([FREE_URL.replace("https://www.", "")]))
  })
})
