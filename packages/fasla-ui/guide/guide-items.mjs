/**
 * The free agent guide as one shadcn registry item, `agent-guide`, built from the committed free guide
 * (packages/fasla-ui/agent-guide, written by the guide generator in the private repository).
 *
 *   npx shadcn@latest add @fasla/agent-guide
 *
 * A `registry:file` item: every file of the guide is one entry whose target is `~/agent-guide/<path>`, so the folder
 * lands at the project root, whatever the project's folder layout. Like the theme items it is published beside the
 * free components and kept out of the registry index: it installs by name, it is not a component.
 *
 * Plain JavaScript, so build-registry.mjs runs it with Node and the tests import it as is.
 */
import { readdirSync, readFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

export const GUIDE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../agent-guide")
/** The folder the guide installs into, at the project root. A folder under it that has its own AGENTS.md extends the guide. */
export const GUIDE_TARGET = "~/agent-guide"

function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(full)
    else yield full
  }
}

/** The `agent-guide` item: one `registry:file` entry per guide file, in path order. */
export function buildGuideItem({ dir = GUIDE_DIR } = {}) {
  const files = [...walk(dir)].map((full) => {
    const rel = path.relative(dir, full).split(path.sep).join("/")
    return {
      path: `agent-guide/${rel}`,
      type: "registry:file",
      target: `${GUIDE_TARGET}/${rel}`,
      content: readFileSync(full, "utf8"),
    }
  })
  if (!files.some((file) => file.target === `${GUIDE_TARGET}/AGENTS.md`)) throw new Error(`agent-guide: ${dir} has no AGENTS.md`)
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "agent-guide",
    type: "registry:file",
    title: "Fasla agent guide",
    description: "The guide your coding agent reads before it adds, changes or fills a Fasla component: rules, the free blocks and atoms, content limits and a count script. Installs into agent-guide/ at the project root.",
    files,
  }
}
