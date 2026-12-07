/**
 * Rule 1 for the free agent guide: the one registry:file item the free registry may carry besides the registry:ui
 * components, the effects and the free blocks. Everything else stays as check-free-only.mjs holds it.
 *
 * The item is named `agent-guide`, is a `registry:file`, and every file is a `registry:file` whose target starts
 * with `~/agent-guide/` (no absolute path, no `..`) and names no private side.
 */
export const GUIDE_ITEM = "agent-guide"
export const GUIDE_TARGET = "~/agent-guide/"
// Written in parts, so that this file does not itself name what it forbids.
const join = (...parts) => parts.join("")
export const PRO_STRINGS = [join("@fasla", "-pro"), join("FASLA", "_PRO"), join("fasla", "-pro"), join("pro", ".fasla"), join("pre", "mium/")]
/** What no file of the free guide may hold: the private side's names, a design-tool link and every marker of the team copies. */
export const guideNeedles = () => [
  ...PRO_STRINGS,
  join("figma", ".com"),
  ...["internal", "pro", "free"].flatMap((marker) => [join(marker, ":start"), join(marker, ":end")]),
]

/** True for the item this rule governs, wherever it is found. */
export const isGuideItem = (item) => item?.name === GUIDE_ITEM

/** Problems with an `agent-guide` item, as strings; none when it is allowed. `fileExists(path)` is given for source items, whose files are paths only. */
export function guideItemProblems(item, { fileExists } = {}) {
  const problems = []
  if (item.type !== "registry:file") problems.push(`${GUIDE_ITEM} is ${item.type}, not registry:file`)
  if (!item.files?.length) problems.push(`${GUIDE_ITEM} has no files`)
  for (const file of item.files ?? []) {
    const target = file.target ?? ""
    if (file.type !== "registry:file") problems.push(`${GUIDE_ITEM}: ${file.path} is ${file.type}, not registry:file`)
    if (!target.startsWith(GUIDE_TARGET)) problems.push(`${GUIDE_ITEM}: the target "${target}" does not start with ${GUIDE_TARGET}`)
    else if (target.slice(GUIDE_TARGET.length).split("/").some((part) => part === ".." || part === "." || part === "")) problems.push(`${GUIDE_ITEM}: the target "${target}" is not a clean path`)
    if (fileExists && !fileExists(file.path)) problems.push(`${GUIDE_ITEM}: ${file.path} does not exist`)
    for (const text of PRO_STRINGS) if ((file.content ?? "").includes(text)) problems.push(`${GUIDE_ITEM}: ${target} names the private side (${text})`)
  }
  return problems
}
