// @vitest-environment node
import { readFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import ts from "typescript"
import { describe, expect, it } from "vitest"

/**
 * The Mahaam guide file lists the template's props in two tables. This fails
 * when a table names a prop the interface does not have, or leaves one out.
 */

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..")
const SOURCE = resolve(ROOT, "registry/blocks/mahaam/mahaam-template.tsx")
const GUIDE = resolve(ROOT, "agent-guide/templates/mahaam.md")

// `MahaamTemplateProps` extends `React.HTMLAttributes<HTMLDivElement>`; the guide names `className` from it.
// Every other inherited prop is covered by the sentence "also takes every prop of ...".
const INHERITED: Record<string, string[]> = { MahaamTemplateProps: ["className"], MahaamTemplatePhotos: [] }

/** The names an interface declares itself, read from the source without type-checking it. */
function declaredProps(name: string): string[] {
  const text = readFileSync(SOURCE, "utf8")
  const file = ts.createSourceFile(SOURCE, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const found: string[] = []
  file.forEachChild((node) => {
    if (!ts.isInterfaceDeclaration(node) || node.name.text !== name) return
    for (const member of node.members) if (ts.isPropertySignature(member) && ts.isIdentifier(member.name)) found.push(member.name.text)
  })
  return found
}

/** The first-column names of the table under the `### \`name\`` heading of the guide. */
function documentedProps(name: string): string[] {
  const lines = readFileSync(GUIDE, "utf8").split("\n")
  const start = lines.findIndex((line) => line.trim() === `### \`${name}\``)
  if (start === -1) return []
  const names: string[] = []
  for (const line of lines.slice(start + 1)) {
    if (/^#{1,3} /.test(line)) break
    const cell = /^\|\s*`([A-Za-z_$][\w$]*)`\s*\|/.exec(line)
    if (cell) names.push(cell[1]!)
  }
  return names
}

describe("the Mahaam guide file", () => {
  for (const name of ["MahaamTemplateProps", "MahaamTemplatePhotos"]) {
    it(`names exactly the props of ${name}`, () => {
      const declared = declaredProps(name)
      const documented = documentedProps(name)
      expect(declared.length, `${name} not found in the source`).toBeGreaterThan(0)
      expect(documented.length, `no table under "### \`${name}\`" in the guide`).toBeGreaterThan(0)
      const known = new Set([...declared, ...INHERITED[name]!])
      expect(documented.filter((prop) => !known.has(prop)), "named in the guide, not in the interface").toEqual([])
      expect(declared.filter((prop) => !documented.includes(prop)), "in the interface, missing from the guide").toEqual([])
      expect(new Set(documented).size, "a prop is listed twice").toBe(documented.length)
    })
  }
})
