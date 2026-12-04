#!/usr/bin/env node
/**
 * Link check for a guide folder: every relative link in every .md and .txt file (outside code fences) must point to a
 * file or folder that exists inside the folder itself. Absolute URLs and bare #anchors are not checked here.
 *
 *   node scripts/check-guide-links.mjs [folder]      (default: packages/fasla-ui/agent-guide)
 */
import { existsSync, readdirSync, readFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
export const GUIDE_FOLDER = path.join(ROOT, "packages/fasla-ui/agent-guide")

function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(full)
    else if (/\.(md|txt)$/.test(entry.name)) yield full
  }
}

/** [{ file, line, target, why }] for every link that does not resolve inside `folder`. */
export function brokenLinks(folder = GUIDE_FOLDER) {
  const root = path.resolve(folder)
  const problems = []
  for (const file of walk(root)) {
    let fenced = false
    readFileSync(file, "utf8").split("\n").forEach((line, i) => {
      if (/^\s*```/.test(line)) fenced = !fenced
      if (fenced) return
      const bare = line.replace(/`[^`]*`/g, "")
      for (const match of bare.matchAll(/\]\(([^)\s]+)\)/g)) {
        const target = match[1]
        if (/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(target)) continue
        const resolved = path.resolve(path.dirname(file), decodeURIComponent(target.split("#")[0]))
        const where = { file: path.relative(root, file), line: i + 1, target }
        if (resolved !== root && !resolved.startsWith(root + path.sep)) problems.push({ ...where, why: "points outside the folder" })
        else if (!existsSync(resolved)) problems.push({ ...where, why: "does not exist" })
      }
    })
  }
  return problems
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const folder = process.argv[2] ? path.resolve(process.argv[2]) : GUIDE_FOLDER
  const problems = brokenLinks(folder)
  for (const p of problems) console.error(`FAIL  ${p.file}:${p.line}  (${p.target})  ${p.why}`)
  if (problems.length) process.exit(1)
  console.log(`every relative link in ${path.relative(ROOT, folder) || folder} resolves inside it`)
}
