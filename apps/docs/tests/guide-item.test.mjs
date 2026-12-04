import { describe, expect, test } from "bun:test"
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import path from "node:path"
import { buildGuideItem, GUIDE_DIR } from "../../../packages/fasla-ui/guide/guide-items.mjs"
import { PRO_STRINGS } from "../../../scripts/free-guide-item.mjs"

const files = (dir) =>
  readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => path.relative(dir, path.join(entry.parentPath, entry.name)).split(path.sep).join("/"))

describe("the agent-guide registry item", () => {
  const item = buildGuideItem()

  test("is one registry:file item named agent-guide", () => {
    expect(item.name).toBe("agent-guide")
    expect(item.type).toBe("registry:file")
    expect(item.files.every((file) => file.type === "registry:file")).toBe(true)
  })

  test("carries every file of the committed free guide, each with its content", () => {
    const onDisk = files(GUIDE_DIR).sort()
    expect(item.files.map((file) => file.path.replace(/^agent-guide\//, "")).sort()).toEqual(onDisk)
    for (const file of item.files) {
      expect(file.content, file.path).toBe(readFileSync(path.join(GUIDE_DIR, file.path.replace(/^agent-guide\//, "")), "utf8"))
    }
  })

  test("lands every file under agent-guide/ at the project root", () => {
    for (const file of item.files) expect(file.target, file.path).toBe(`~/${file.path}`)
    expect(item.files.some((file) => file.target === "~/agent-guide/AGENTS.md")).toBe(true)
  })

  test("names no private side: no Pro registry, token or private path", () => {
    const all = JSON.stringify(item)
    for (const text of PRO_STRINGS) expect(all.includes(text), text).toBe(false)
  })

  test("refuses a folder with no AGENTS.md", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "guide-item-"))
    try {
      mkdirSync(path.join(dir, "atoms"))
      writeFileSync(path.join(dir, "atoms/button.md"), "# button\n")
      expect(() => buildGuideItem({ dir })).toThrow("no AGENTS.md")
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })
})
