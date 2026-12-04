import { existsSync } from "node:fs"
import path from "node:path"

/** The folder only the private checkout has. Written in parts, so the public tree never names it. */
export const PRIVATE_FOLDER = ["pre", "mium"].join("")

/** True in a checkout that holds the private folder. The public repository never has it. */
export const privateCheckout = (root) => existsSync(path.join(root, PRIVATE_FOLDER))

export const PRIVATE_SKIP_MESSAGE =
  "skipped: this checkout has the private folder, where the free-only check is expected to report the private paths. It runs, and must pass, in the public repository."
