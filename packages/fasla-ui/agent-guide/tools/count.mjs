#!/usr/bin/env node
/*
 * Fasla UI agent guide: the count script.
 *
 * It counts every text you wrote for the blocks of a page (characters with Array.from, so an Arabic
 * letter with a mark and an emoji count once) and the number of items of each list, checks them against
 * the content limits of the block's family (limits/<family>.json, next to this folder), and prints the
 * FULL table: one row per slot. Paste that table into your closing message. Exit code 1 when anything
 * is over its maximum or under its minimum; 0 when everything is inside; 2 when the input is wrong.
 * It runs with plain node (version 18 or newer), with no packages.
 *
 *   node agent-guide/tools/count.mjs texts.json [--lang ar|en]
 *   node agent-guide/tools/count.mjs --template <registry-name> [--lang ar|en]
 *
 * texts.json: the language, and for each block you placed (its registry name, the one in its install
 * command) the props you filled, named as in the "Limits" table of the Type's file:
 *
 *   {
 *     "language": "ar",
 *     "blocks": {
 *       "careers-open-roles-hairline-list": {
 *         "heading": "الوظائف المفتوحة",
 *         "roles[].title": ["مهندس واجهات أمامية", "مصمم منتجات"],
 *         "roles": 2
 *       }
 *     }
 *   }
 *
 * A value is a text, a list of texts (one per item: the longest is checked), or, for a list slot
 * (roles, items, logos, posts), a number or any list (its length is the item count); for a list inside
 * a list (links per column) give one number per parent, [4, 3], and the largest is checked. A list of texts is also counted as items when the Type limits the lines per list: for a list inside a list give one list per parent, [["a", "b"], ["c"]]. Write the texts
 * exactly as they appear on the page. An empty text and null are skipped, so a template can be left
 * partly empty. "--template" prints a texts.json for one Type with every prop the limits file knows
 * for its family (delete the ones this Type does not have), ready to fill. "--lang" overrides "language"; Arabic pages use "ar".
 */
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const HERE = path.dirname(fileURLToPath(import.meta.url))
const args = process.argv.slice(2)
const take = (name) => {
  const at = args.indexOf(`--${name}`)
  if (at < 0) return undefined
  const [, value] = args.splice(at, 2)
  return value
}
const limitsGiven = args.includes("--limits")
const limitsDir = path.resolve(take("limits") ?? path.join(HERE, "..", "limits"))
const guideDir = path.join(HERE, "..")
const extraLimitsDirs = limitsGiven
  ? []
  : fs.readdirSync(guideDir, { withFileTypes: true })
      .filter((e) => e.isDirectory() && fs.existsSync(path.join(guideDir, e.name, "limits")))
      .map((e) => path.join(guideDir, e.name, "limits"))
      .sort()
const langFlag = take("lang")
const template = take("template")
const fail = (message) => {
  console.error(`count.mjs: ${message}`)
  process.exit(2)
}

const limitFiles = (dir) => (dir && fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)) : [])
const families = [...new Set([limitsDir, ...extraLimitsDirs].flatMap(limitFiles))].sort()
if (families.length === 0) fail(`no limits files in ${limitsDir}`)
// A registry name starts with its family's file name; the authentication blocks start with "auth-".
const ALIASES = { auth: "authentications" }
const familyOf = (type) => {
  const first = type.split("-")[0]
  if (ALIASES[first] && families.includes(ALIASES[first])) return ALIASES[first]
  return [...families].sort((a, b) => b.length - a.length).find((f) => type === f || type.startsWith(`${f}-`))
}
const limitsCache = new Map()
const limitsOf = (family) => {
  if (!limitsCache.has(family)) {
    const own = [...extraLimitsDirs, limitsDir].map((d) => path.join(d, `${family}.json`)).find((f) => fs.existsSync(f))
    limitsCache.set(family, JSON.parse(fs.readFileSync(own, "utf8")))
  }
  return limitsCache.get(family)
}

const normalise = (name) => name.replace(/\[\d+\]/g, "[]")
const lower1 = (s) => s.replace(/^[A-Za-z]/, (c) => c.toLowerCase())

/** For one Type: the props that carry a limit, as { direct: Map(prop -> slot), patterns: [{ suffix, slot }] }. */
function slotMap(limits, type) {
  const direct = new Map()
  // A list of texts is also an item count (plans[].features: texts and "lines per plan"). The text slot answers
  // for the prop; the count slot is kept apart, by the same name.
  const countDirect = new Map()
  const patterns = []
  for (const slot of limits.slots) {
    if (slot.exceptTypes?.includes(type)) continue
    const joined = [slot.appliedByName ?? {}, slot.alsoApplied ?? {}]
    const own = slot.propsByType ? (slot.propsByType[type] ?? []) : (slot.props ?? [])
    const more = joined.flatMap((j) => [...(j.props ?? []), ...(j.propsByType?.[type] ?? [])])
    for (const name of [...own, ...more]) {
      const key = normalise(name)
      const held = direct.get(key)
      if (!isText(slot)) {
        if (held && isText(held)) countDirect.set(key, slot)
        else direct.set(key, slot)
      } else {
        if (held && !isText(held)) countDirect.set(key, held)
        direct.set(key, slot)
      }
    }
    for (const p of joined.flatMap((j) => j.patterns ?? [])) patterns.push({ suffix: p.replace(/^\*/, ""), slot })
  }
  return { direct, patterns, countDirect }
}
const isText = (slot) => /^characters/.test(slot.unit ?? "characters")

// A prop is found by its own name, then by the names of the objects around it: "plans[].price.monthly" is
// counted as "plans[].price" when only the price carries a limit.
const findSlot = (map, prop) => {
  let name = normalise(prop)
  for (;;) {
    if (map.direct.has(name)) return map.direct.get(name)
    const hit = map.patterns.find((p) => name.endsWith(p.suffix) || lower1(name) === lower1(p.suffix))
    if (hit) return hit.slot
    const cut = name.lastIndexOf(".")
    if (cut < 0) return undefined
    name = name.slice(0, cut)
  }
}
// The range of a slot for one Type. A list slot whose Type entry is a single number (min = max) says how many
// the Type is drawn with, not a limit: the family's range then applies and the drawn number is shown.
const rangeOf = (slot, type, lang) => {
  const own = slot.byType?.[type]?.[lang]
  const family = slot[lang] ?? {}
  if (own && !isText(slot) && own.min != null && own.min === own.max && family.min != null && family.max != null && family.min < family.max) return { ...family, drawn: own.max }
  return own ?? family
}

/* ── --template ── */
if (template) {
  const family = familyOf(template)
  if (!family) fail(`"${template}" is not a block of any family in ${limitsDir}`)
  const lang = langFlag ?? "ar"
  const limits = limitsOf(family)
  const blocks = {}
  blocks[template] = {}
  const seen = new Set()
  for (const slot of limits.slots) {
    if (slot.exceptTypes?.includes(template)) continue
    const joined = [slot.appliedByName ?? {}, slot.alsoApplied ?? {}]
    const own = slot.propsByType ? (slot.propsByType[template] ?? []) : (slot.props ?? [])
    const more = joined.flatMap((j) => [...(j.props ?? []), ...(j.propsByType?.[template] ?? [])])
    for (const name of [...own, ...more]) {
      if (seen.has(name)) continue
      seen.add(name)
      blocks[template][name] = isText(slot) ? [""] : null
    }
  }
  console.log(JSON.stringify({ language: lang, blocks }, null, 2))
  process.exit(0)
}

/* ── the table ── */
const file = args[0]
if (!file) fail("usage: node count.mjs texts.json [--lang ar|en]   or   node count.mjs --template <registry-name>")
let input
try {
  input = JSON.parse(fs.readFileSync(file, "utf8"))
} catch (error) {
  fail(`cannot read ${file}: ${error.message}`)
}
const lang = langFlag ?? input.language
if (!["ar", "en"].includes(lang)) fail(`the language must be "ar" or "en" (set "language" in the file, or pass --lang)`)
const blocks = input.blocks
if (!blocks || typeof blocks !== "object" || Array.isArray(blocks) || Object.keys(blocks).length === 0) fail(`"blocks" must be an object: registry name -> { prop: text | [texts] | number }`)

const len = (s) => Array.from(String(s).trim()).length
const cell = (s, n = 26) => {
  const chars = Array.from(String(s).replace(/\s+/g, " ").trim())
  return (chars.length > n ? `${chars.slice(0, n - 1).join("")}…` : chars.join("")).replace(/\|/g, "\\|")
}
const span = (r) => (r.min != null && r.max != null ? (r.min === r.max ? `${r.max}` : `${r.min}–${r.max}`) : r.max != null ? `up to ${r.max}` : r.min != null ? `from ${r.min}` : "none")

const rows = []
for (const [type, props] of Object.entries(blocks)) {
  const family = familyOf(type)
  if (!family) fail(`"${type}" is not a block of any family (limits files: ${families.join(", ")})`)
  const limits = limitsOf(family)
  const map = slotMap(limits, type)
  const bySlot = new Map()
  for (const [prop, raw] of Object.entries(props ?? {})) {
    const value = Array.isArray(raw) ? raw.filter((t) => typeof t !== "string" || t.trim() !== "") : raw
    if (value === null || value === undefined || (typeof value === "string" && value.trim() === "")) continue
    const countSlot = map.countDirect.get(normalise(prop))
    if (countSlot) {
      // Numbers are the count itself; a list of texts per parent (a list of lists) gives one count per parent; a flat list is one parent.
      const nums = typeof value === "number" || (Array.isArray(value) && value.length > 0 && value.every((x) => typeof x === "number"))
      const counts = nums ? value : Array.isArray(value) ? (value.some(Array.isArray) ? value.map((v) => (Array.isArray(v) ? v.length : 1)) : [value.length]) : [1]
      const entry = bySlot.get(countSlot.id) ?? { slot: countSlot, props: [], values: [] }
      entry.props.push(prop)
      entry.values.push(counts)
      bySlot.set(countSlot.id, entry)
      if (nums) continue
    }
    const slot = findSlot(map, prop)
    if (!slot) {
      const texts = typeof value === "number" ? [] : [value].flat(Infinity).map(String)
      const longest = texts.reduce((a, b) => (len(b) > len(a) ? b : a), "")
      rows.push({ type, slot: `(${prop})`, props: prop, items: typeof value === "number" ? value : texts.length, longest, chars: texts.length ? len(longest) : "", limit: "no limit", range: "", flag: "no limit", out: false })
      continue
    }
    const entry = bySlot.get(slot.id) ?? { slot, props: [], values: [] }
    entry.props.push(prop)
    entry.values.push(value)
    bySlot.set(slot.id, entry)
  }
  for (const { slot, props: names, values } of bySlot.values()) {
    const r = rangeOf(slot, type, lang)
    const label = slot.id
    if (isText(slot)) {
      const texts = values.flatMap((v) => (typeof v === "number" ? [] : [v].flat(Infinity).map(String)))
      if (values.some((v) => typeof v === "number")) fail(`${type}: "${names.join(", ")}" is a text slot; give a text or a list of texts, not a number`)
      const joined = slot.unit === "characters together"
      const measured = joined ? [texts.join(" ")] : texts
      const longest = measured.reduce((a, b) => (len(b) > len(a) ? b : a), "")
      const shortest = measured.reduce((a, b) => (len(b) < len(a) ? b : a), measured[0] ?? "")
      const over = r.max != null && len(longest) > r.max
      const under = r.min != null && measured.length > 0 && len(shortest) < r.min
      rows.push({
        type, slot: label, props: names.join(", "), items: texts.length, longest: over || !under ? longest : shortest, chars: len(over || !under ? longest : shortest),
        limit: span(r), range: "", flag: over ? `OVER by ${len(longest) - r.max}` : under ? `UNDER by ${r.min - len(shortest)}` : "ok", out: over || under,
      })
    } else {
      // A number is the item count; a list of numbers is one count per parent (links per column): the largest is checked; any other list counts its entries.
      const counts = values.map((v) => (typeof v === "number" ? v : Array.isArray(v) && v.length > 0 && v.every((x) => typeof x === "number") ? Math.max(...v) : [v].flat().length))
      const n = Math.max(...counts)
      if (r.max == null && r.drawn != null) {
        // Advisory: the code has no cap; the number is what the default copy draws. A different count is a warning, never a failure
        // (only a minimum, where the code has one, can fail).
        const under = r.min != null && n < r.min
        rows.push({ type, slot: label, props: names.join(", "), items: n, longest: "", chars: "", limit: "", range: `no cap in the code, drawn as ${r.drawn} ${slot.unit}${r.min != null ? `, at least ${r.min}` : ""}`, flag: under ? `UNDER by ${r.min - n}` : n === r.drawn ? "ok (advisory)" : `WARNING: drawn as ${r.drawn}, you pass ${n}`, out: under })
        continue
      }
      const over = r.max != null && n > r.max
      const under = r.min != null && n < r.min
      rows.push({
        type, slot: label, props: names.join(", "), items: n, longest: "", chars: "", limit: "", range: `${span(r)} ${slot.unit}${r.drawn != null ? ` (drawn with ${r.drawn})` : ""}`,
        flag: over ? `OVER by ${n - r.max}` : under ? `UNDER by ${r.min - n}` : "ok", out: over || under,
      })
    }
  }
}

const header = ["Block", "Slot", "Props", "Items", "Longest text", "Chars", "Char limit", "Item range", "Flag"]
const lines = [`| ${header.join(" | ")} |`, `|${header.map(() => " --- |").join("")}`]
for (const r of rows) lines.push(`| ${[r.type, r.slot, cell(r.props, 64), r.items, cell(r.longest), r.chars, r.limit, r.range, r.flag].join(" | ")} |`)
console.log(lines.join("\n"))
const outCount = rows.filter((r) => r.out).length
const noLimit = rows.filter((r) => r.flag === "no limit").length
const warned = rows.filter((r) => r.flag.startsWith("WARNING")).length
console.log(`\nLanguage ${lang}. ${rows.length} rows, ${outCount} out of range${warned ? `, ${warned} warning${warned > 1 ? "s" : ""} (advisory counts, not failures)` : ""}${noLimit ? `, ${noLimit} with no limit in the limits file` : ""}. Counted with Array.from. Limits: limits/*.json of this guide.`)
process.exit(outCount > 0 ? 1 : 0)
