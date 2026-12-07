import { describe, expect, test } from "bun:test"
import path from "node:path"
import { guideItemProblems, isGuideItem } from "../../../scripts/free-guide-item.mjs"
import { buildGuideItem } from "../../../packages/fasla-ui/guide/guide-items.mjs"

const file = (target, extra = {}) => ({ path: "agent-guide/x.md", type: "registry:file", target, content: "# x", ...extra })
const item = (files, extra = {}) => ({ name: "agent-guide", type: "registry:file", files, ...extra })

describe("free-only check, rule 1: the agent-guide registry:file item", () => {
  test("allows the item the build publishes", () => {
    expect(isGuideItem(buildGuideItem())).toBe(true)
    expect(guideItemProblems(buildGuideItem())).toEqual([])
  })

  test("allows a source item whose files exist", () => {
    expect(guideItemProblems(item([file("~/agent-guide/AGENTS.md")]), { fileExists: () => true })).toEqual([])
  })

  test("refuses a source file that does not exist", () => {
    expect(guideItemProblems(item([file("~/agent-guide/AGENTS.md")]), { fileExists: () => false }).join()).toContain("does not exist")
  })

  test.each([
    ["an absolute path", "/etc/agent-guide/AGENTS.md"],
    ["a path outside agent-guide", "~/components/AGENTS.md"],
    ["a target without ~/", "agent-guide/AGENTS.md"],
    ["a parent path", "~/agent-guide/../x.md"],
    ["an empty part", "~/agent-guide//x.md"],
    ["a folder", "~/agent-guide/"],
  ])("refuses %s", (_name, target) => {
    expect(guideItemProblems(item([file(target)])).length).toBeGreaterThan(0)
  })

  test("refuses another type, a file of another type, no files, and Pro text", () => {
    expect(guideItemProblems(item([file("~/agent-guide/a.md")], { type: "registry:ui" }))[0]).toContain("not registry:file")
    expect(guideItemProblems(item([file("~/agent-guide/a.md", { type: "registry:ui" })]))[0]).toContain("not registry:file")
    expect(guideItemProblems(item([]))[0]).toContain("no files")
    expect(guideItemProblems(item([file("~/agent-guide/a.md", { content: `add @fasla${"-pro"}/x` })]))[0]).toContain("private side")
  })

  test("does not make another item name special: only agent-guide is let through", () => {
    expect(isGuideItem({ name: "theme-base" })).toBe(false)
    expect(isGuideItem({ name: "button" })).toBe(false)
  })

  test("check-free-only wires the rule in, and still holds registry:ui to registry/ui", () => {
    const check = require("node:fs").readFileSync(path.resolve(import.meta.dir, "../../../scripts/check-free-only.mjs"), "utf8")
    expect(check).toContain("guideItemProblems")
    expect(check).toContain('item.type !== "registry:ui"')
    expect(check).toContain("is outside registry/ui and registry/effects")
  })
})
