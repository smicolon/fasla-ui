#!/usr/bin/env node
/**
 * The free-only check: this repository is the open-source part of Fasla, the
 * 35 UI primitives, 7 effects, the free blocks and the Mahaam template
 * (packages/fasla-ui/free-blocks.json), the CLI, the docs and the tokens.
 * Fasla Pro's blocks and templates live elsewhere. The check fails when any of
 * them comes back:
 *
 *   1. registry.json lists exactly the free items, each with files that exist
 *      under registry/ui, registry/effects or, for the free blocks, registry/blocks;
 *   2. no tracked path is one of the folders the blocks and templates used,
 *      except the free blocks' own folders and their stories, and no script or
 *      stylesheet comes from a Pro path or imports a block that is not free;
 *   2c. no free block file, block test or block story names a block that is
 *      not free: no `<family>-…` registry name outside free-blocks.json, and no
 *      `<Family>…` component that no free file declares;
 *   3. no tracked text file carries the premium marker or a Figma link
 *      other than the public Free file's;
 *   4. with --built, the built registry in apps/docs/public/r and the npm
 *      tarball hold only free items (run it after `bun run build`);
 *   5. the free agent guide (packages/fasla-ui/agent-guide) names no private side:
 *      no private path, no Pro registry and no token, and every relative link
 *      in it resolves inside it (--guide runs this section alone).
 *
 *   node scripts/check-free-only.mjs [--built | --guide]
 */
import { execFileSync } from "node:child_process"
import { existsSync, readFileSync, readdirSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { brokenLinks } from "./check-guide-links.mjs"
import { guideItemProblems, guideNeedles, isGuideItem, GUIDE_ITEM } from "./free-guide-item.mjs"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const PKG = path.join(ROOT, "packages/fasla-ui")
const FREE = { primitives: 35, effects: 7 }

const failures = []
const fail = (message) => failures.push(message)
const ok = (message) => console.log(`ok    ${message}`)

// ── 5. The free agent guide ─────────────────────────────────────────────────
// Always searched: the strings that name the private side. They are written in parts, so this file does not name what it
// forbids. The names of the Pro blocks cannot be listed here without naming them; the build that writes the guide
// searches for them before it writes a file.
const GUIDE = path.join(PKG, "agent-guide")
function* guideFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) yield* guideFiles(full)
    else yield full
  }
}
if (existsSync(GUIDE)) {
  const FIXED = guideNeedles()
  const hits = []
  let files = 0
  for (const file of guideFiles(GUIDE)) {
    files += 1
    const text = readFileSync(file, "utf8")
    const rel = path.relative(GUIDE, file)
    text.split("\n").forEach((line, i) => {
      for (const needle of FIXED) if (line.includes(needle)) hits.push(`${rel}:${i + 1}: ${needle}`)
    })
  }
  if (hits.length) fail(`the free guide names the private side (${hits.length}): ${hits.slice(0, 8).join("; ")}`)
  else ok(`the free guide's ${files} files name no private path, Pro registry or token`)
  const broken = brokenLinks(GUIDE)
  if (broken.length) fail(`the free guide has ${broken.length} link(s) that do not resolve inside it: ${broken.slice(0, 5).map((b) => `${b.file}:${b.line} ${b.target}`).join("; ")}`)
  else ok("every relative link in the free guide resolves inside it")
} else fail("packages/fasla-ui/agent-guide is missing: the free guide is part of the package")

if (process.argv.includes("--guide")) {
  if (failures.length) {
    for (const message of failures) console.error(`FAIL  ${message}`)
    process.exit(1)
  }
  console.log("The free guide check passed.")
  process.exit(0)
}

// ── 1. The registry ─────────────────────────────────────────────────────────
const registry = JSON.parse(readFileSync(path.join(PKG, "registry.json"), "utf8"))
// The free agent guide may be listed beside the components: it is held to its own rule (free-guide-item.mjs) and left out of the counts below.
const guideListed = registry.items.filter(isGuideItem)
for (const item of guideListed) for (const problem of guideItemProblems(item, { fileExists: (file) => existsSync(path.join(PKG, file)) })) fail(problem)
const items = registry.items.filter((item) => !isGuideItem(item))
// The free blocks: the list is the decision, registry.json must match it exactly.
const FREE_BLOCKS = JSON.parse(readFileSync(path.join(PKG, "free-blocks.json"), "utf8")).items
const freeBlockNames = new Set(FREE_BLOCKS)
const blocks = items.filter((item) => item.type === "registry:block")
const components = items.filter((item) => item.type !== "registry:block")
const effects = components.filter((item) => item.categories?.includes("effects"))
const primitives = components.filter((item) => !item.categories?.includes("effects"))
const expected = FREE.primitives + FREE.effects + FREE_BLOCKS.length
if (items.length !== expected) fail(`registry.json lists ${items.length} items, not ${expected}`)
if (primitives.length !== FREE.primitives) fail(`registry.json lists ${primitives.length} UI primitives, not ${FREE.primitives}`)
if (effects.length !== FREE.effects) fail(`registry.json lists ${effects.length} effects, not ${FREE.effects}`)
if (JSON.stringify(blocks.map((item) => item.name)) !== JSON.stringify(FREE_BLOCKS)) {
  const extra = blocks.map((item) => item.name).filter((name) => !freeBlockNames.has(name))
  const missing = FREE_BLOCKS.filter((name) => !blocks.some((item) => item.name === name))
  fail(`registry.json's blocks are not free-blocks.json's list, in order: not free ${extra.join(", ") || "none"}; missing ${missing.join(", ") || "none"}`)
}
for (const item of components) {
  if (item.type !== "registry:ui") fail(`${item.name} is ${item.type}, not registry:ui`)
  for (const file of item.files ?? []) {
    if (!/^registry\/(ui|effects)\//.test(file.path)) fail(`${item.name}: ${file.path} is outside registry/ui and registry/effects`)
    else if (!existsSync(path.join(PKG, file.path))) fail(`${item.name}: ${file.path} does not exist`)
  }
}
for (const item of blocks) {
  for (const file of item.files ?? []) {
    if (!/^registry\/blocks\/[a-z0-9-]+\//.test(file.path)) fail(`${item.name}: ${file.path} is outside registry/blocks/<folder>`)
    else if (!existsSync(path.join(PKG, file.path))) fail(`${item.name}: ${file.path} does not exist`)
  }
}
ok(`registry.json: ${primitives.length} UI primitives, ${effects.length} effects and the ${blocks.length} free blocks, every file present`)

// The folders the free blocks live in, as tracked paths (`packages/fasla-ui/registry/blocks/<folder>/`).
const FREE_BLOCK_FOLDERS = new Set(blocks.flatMap((item) => (item.files ?? []).map((file) => file.path.split("/")[2])))
const isFreeBlockFile = (file) => {
  const match = /^packages\/fasla-ui\/registry\/blocks\/([a-z0-9-]+)(\/|\.test\.tsx?$)/.exec(file)
  // A folder of a free block, or a test file beside the folders (it is held to rule 2c).
  return !!match && (match[2] !== "/" || FREE_BLOCK_FOLDERS.has(match[1]))
}
// The free blocks' stories, held to rule 2c and to the import rule below.
const isFreeStory = (file) => /^apps\/storybook\/stories\/(blocks\/([a-z0-9-]+\/)?|templates\/mahaam\/)[^/]+$/.test(file)

// ── 2. Tracked paths ────────────────────────────────────────────────────────
const tracked = execFileSync("git", ["ls-files", "-z"], { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 })
  .split("\0")
  .filter(Boolean)
const PRO_PATHS =
  /^(packages\/fasla-ui\/registry\/(blocks|templates)\/|apps\/storybook\/stories\/(blocks|templates)\/|apps\/docs\/app\/\[locale\]\/(docs\/(blocks|templates)|blocks-preview|templates-preview)\/|apps\/docs\/components\/blocks\/|apps\/docs\/public\/(blocks|images)\/|apps\/docs\/public\/landing\/img\/blocks\/|design\/)/
// The docs' Blocks and Templates sections have page files of their own: the
// Pro template page (Pro switch), the family page
// (either switch; with the Free blocks switch alone it shows only free Types),
// and the free template's page (Free blocks switch). The family and template
// pages frame a separate host and hold no block or template code. Exactly
// these files; anything else under docs/blocks or docs/templates still fails.
const PRO_SECTION_PAGES = new Set([
  "apps/docs/app/[locale]/docs/blocks/[family]/page.gallery.tsx",
  "apps/docs/app/[locale]/docs/templates/[template]/page.pro.tsx",
  // The free template's page (Mahaam): its preview frame, and its code from the free registry.
  "apps/docs/app/[locale]/docs/templates/mahaam/page.free.tsx",
  // The templates page: names, pictures and links, no template code.
  "apps/docs/app/[locale]/docs/templates/page.free.tsx",
  // Navbar's family page (all its Types free): the shared family page, no code of its own.
  "apps/docs/app/[locale]/docs/blocks/navbar/page.tsx",
])
const isProPath = (file) => PRO_PATHS.test(file) && !PRO_SECTION_PAGES.has(file) && !isFreeBlockFile(file) && !isFreeStory(file)
const proPaths = tracked.filter(isProPath)
if (proPaths.length) fail(`${proPaths.length} tracked paths belong to Fasla Pro, first: ${proPaths.slice(0, 5).join(", ")}`)
else ok(`${tracked.length} tracked paths, none in a Pro folder`)

// ── 2b. Code files from a premium path ──────────────────────────────────────
// The home page shows Fasla Pro as pictures (public/landing/pro/), drawn by
// its own section files. No script or stylesheet may come back from where the
// blocks and templates lived: not by path, and not by importing their code.
const CODE = /\.(c?[jt]sx?|mjs|mts|css)$/
const PRO_CODE_PATHS = [
  /^premium\//,
  /(^|\/)landing-premium\.css$/,
  /^apps\/docs\/lib\/(blocks|templates)\.ts$/,
  /^apps\/docs\/app\/\[locale\]\/\(home\)\/_components\/(block-library|blocks-grid|blocks-data|templates-section|templates-carousel)\.tsx?$/,
]
const PRO_IMPORT = /from\s+["'][^"']*(registry\/templates\/|\/block-library|\/blocks-data|\/templates-carousel|\/templates-section|\/blocks-grid|@free\/)[^"']*["']/
// A block import is allowed only into a free block's folder.
const BLOCK_IMPORT = /from\s+["'][^"']*(?:@fasla-ui\/blocks\/|registry\/blocks\/)([a-z0-9-]+)[^"']*["']/g
const importsProBlock = (text) => [...text.matchAll(BLOCK_IMPORT)].some((match) => !FREE_BLOCK_FOLDERS.has(match[1]))
const codeFiles = tracked.filter((file) => CODE.test(file) && existsSync(path.join(ROOT, file)))
const proCode = codeFiles.filter((file) => isProPath(file) || PRO_CODE_PATHS.some((rx) => rx.test(file)))
const proImports = codeFiles.filter((file) => {
  const text = readFileSync(path.join(ROOT, file), "utf8")
  return PRO_IMPORT.test(text) || importsProBlock(text)
})
if (proCode.length) fail(`${proCode.length} script or style files come from a Pro path: ${proCode.slice(0, 5).join(", ")}`)
if (proImports.length) fail(`${proImports.length} files import block or template code: ${proImports.slice(0, 5).join(", ")}`)
if (!proCode.length && !proImports.length) ok(`${codeFiles.length} script and style files, none from a Pro path or importing Pro code`)

// ── 2c. Free block files name only free blocks ──────────────────────────────
// A free block, its tests and its stories may name a block only if it is free:
// a registry name `<family>-…` must be in free-blocks.json, and a `<Family>…`
// component must be one that a free file declares. A `data-slot` value and a
// free folder's own file names are not block names.
const FAMILIES = ["about", "auth", "blog-cards", "careers", "contact-us", "error-state", "faq", "features", "footer", "gallery", "hero", "how-it-works", "logo-cloud", "mahaam", "navbar", "pricing", "social-proof", "team", "video-call"]
const pascalOf = (name) => name.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join("")
const KEBAB = new RegExp(`(?<![\\w$-])(?:${FAMILIES.join("|")})-[a-z0-9]+(?:-[a-z0-9]+)*(?![\\w-])`, "g")
const PASCAL = new RegExp(`\\b(?:${FAMILIES.map(pascalOf).join("|")})[A-Z][A-Za-z0-9]*\\b`, "g")
const blockFiles = tracked.filter((file) => (isFreeBlockFile(file) || isFreeStory(file)) && CODE.test(file) && existsSync(path.join(ROOT, file)))
const blockTexts = blockFiles.map((file) => [file, readFileSync(path.join(ROOT, file), "utf8")])
const fileStems = new Set(blockFiles.map((file) => path.basename(file).replace(/\.(test|stories)?\.?[a-z]+$/, "").replace(/\.[a-z]+$/, "")))
// Declared in a free file, or imported under a name of its own (`X as Y`): imports reach only free blocks (rule 2b).
const declared = new Set(
  blockTexts.flatMap(([, text]) => [
    ...[...text.matchAll(/\b(?:function|const|let|class|interface|type|enum)\s+([A-Z][A-Za-z0-9]*)/g)].map((match) => match[1]),
    ...[...text.matchAll(/\bas\s+([A-Z][A-Za-z0-9]*)/g)].map((match) => match[1]),
  ])
)
const nameHits = []
for (const [file, text] of blockTexts) {
  const plain = text.replace(/data-slot=["'][^"']*["']|\[data-slot=["'][^"']*["']\]/g, "")
  for (const match of plain.matchAll(KEBAB)) {
    // A file name in a path (`/images/hero/team-laptops-table.webp`) is not a block name.
    const inPath = plain[match.index - 1] === "/" || /^\.(webp|jpe?g|png|svg|mp4|webm)\b/.test(plain.slice(match.index + match[0].length))
    if (!inPath && !freeBlockNames.has(match[0]) && !fileStems.has(match[0])) nameHits.push(`${file}: ${match[0]}`)
  }
  for (const match of plain.matchAll(PASCAL)) if (!declared.has(match[0])) nameHits.push(`${file}: ${match[0]}`)
}
if (nameHits.length) fail(`${nameHits.length} names in free block files are not free blocks: ${nameHits.slice(0, 8).join("; ")}`)
else ok(`${blockFiles.length} free block, test and story files name only free blocks`)

// ── 3. Tracked text ─────────────────────────────────────────────────────────
// Spelled in parts, so this file does not carry what it looks for.
const MARKER = ["@fasla", "premium"].join("-")
const FIGMA_LINK = ["figma", "com/"].join(".")
// The one Figma address allowed: the public Free file (FIGMA_FREE_FILE_URL in
// apps/docs/lib/pro-install-page.ts, which a test keeps equal to this). Any
// other Figma address, the Pro file's included, still fails.
const FIGMA_FREE_FILE = ["https://www.", FIGMA_LINK, "design/aSuvZnw85cR9tYYylSezk8/Fasla-Free"].join("")
const TEXT = /\.(c?[jt]sx?|mjs|mts|json|md|mdx|css|html|ya?ml|sh|txt)$/
const textHits = []
for (const file of tracked) {
  if (!TEXT.test(file) || file === "bun.lock") continue
  const full = path.join(ROOT, file)
  if (!existsSync(full)) continue
  const text = readFileSync(full, "utf8")
  if (text.includes(MARKER)) textHits.push(`${file} (premium marker)`)
  if (text.replaceAll(FIGMA_FREE_FILE, "").includes(FIGMA_LINK)) textHits.push(`${file} (Figma link)`)
}
if (textHits.length) fail(`text files carry Pro or Figma traces: ${textHits.slice(0, 5).join("; ")}`)
else ok("no tracked text file carries the premium marker or a Figma link")

// ── 4. Built output (--built) ───────────────────────────────────────────────
if (process.argv.includes("--built")) {
  const out = path.join(ROOT, "apps/docs/public/r")
  if (!existsSync(path.join(out, "index.json"))) {
    fail("apps/docs/public/r/index.json is missing: run the registry build first")
  } else {
    const index = JSON.parse(readFileSync(path.join(out, "index.json"), "utf8"))
    const names = new Set(items.map((item) => item.name))
    const extra = index.items.filter((item) => !names.has(item.name)).map((item) => item.name)
    if (index.items.length !== items.length || extra.length) fail(`the built index lists ${index.items.length} items; not free: ${extra.join(", ")}`)
    else ok(`the built index lists the ${index.items.length} free items`)
    const builtBlocks = readdirSync(out).filter((file) => file.endsWith(".json")).filter((file) => {
      const item = JSON.parse(readFileSync(path.join(out, file), "utf8"))
      return item.type === "registry:block"
    })
    const notFree = builtBlocks.filter((file) => !freeBlockNames.has(file.replace(/\.json$/, "")))
    if (notFree.length || builtBlocks.length !== FREE_BLOCKS.length) fail(`the built registry has ${builtBlocks.length} block items, not the ${FREE_BLOCKS.length} free ones; not free: ${notFree.slice(0, 5).join(", ")}`)
    else ok(`the built registry has exactly the ${builtBlocks.length} free blocks`)
  }
  const builtGuide = path.join(out, `${GUIDE_ITEM}.json`)
  if (!existsSync(builtGuide)) fail(`the built registry has no ${GUIDE_ITEM}.json`)
  else {
    const problems = guideItemProblems(JSON.parse(readFileSync(builtGuide, "utf8")))
    for (const problem of problems) fail(problem)
    if (!problems.length) ok(`the built ${GUIDE_ITEM} item: every target is under ~/agent-guide/, no text of the private side`)
    const indexed = JSON.parse(readFileSync(path.join(out, "index.json"), "utf8")).items.some((item) => item.name === GUIDE_ITEM)
    if (indexed) fail(`${GUIDE_ITEM} is in the built index: it is published beside the components, not listed`)
  }
  const packed = JSON.parse(execFileSync("npm", ["pack", "--dry-run", "--json", "--silent"], { cwd: PKG, encoding: "utf8" }))[0].files.map((file) => file.path)
  const proFiles = packed.filter((file) => /registry\/templates\//.test(file) || (/registry\/blocks\//.test(file) && !isFreeBlockFile(`packages/fasla-ui/${file}`)))
  if (proFiles.length) fail(`the npm tarball has Pro files: ${proFiles.slice(0, 5).join(", ")}`)
  else ok(`the npm tarball's ${packed.length} files hold no Pro blocks or templates`)
}

if (failures.length) {
  for (const message of failures) console.error(`FAIL  ${message}`)
  process.exit(1)
}
console.log("The free-only check passed.")
