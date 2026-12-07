#!/usr/bin/env node
/**
 * Puts the repository's NOTICE and LICENSE into the package for `npm pack` and
 * `npm publish`, and takes the copies away again afterwards, so the root files
 * are the only ones and the copies cannot drift apart.
 *
 *   node scripts/pack-notice.mjs copy     (the prepack script)
 *   node scripts/pack-notice.mjs remove   (the postpack script)
 */
import { copyFileSync, rmSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const FILES = ["NOTICE", "LICENSE"]
const pkg = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

const mode = process.argv[2]
if (mode !== "copy" && mode !== "remove") {
  console.error("usage: pack-notice.mjs copy|remove")
  process.exit(1)
}
for (const name of FILES) {
  const copy = path.join(pkg, name)
  if (mode === "copy") copyFileSync(path.resolve(pkg, "../..", name), copy)
  else rmSync(copy, { force: true })
}
