import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { spawn } from "child_process"
import fs from "fs-extra"
import os from "os"
import path from "path"
import { fileURLToPath } from "url"

// Every prompt takes the answer it offers by default, as pressing Enter does,
// and records what it asked.
const asked: { name: string; initial: unknown }[] = []
// The questions as asked, with their choices and wording.
const prompted: { name: string; message?: string; choices?: { title: string; value: string }[] }[] = []
// Answers that differ from the default, by question name, for one test.
const overrides: Record<string, unknown> = {}
const answers = overrides
vi.mock("prompts", () => ({
  default: async (questions: { name: string; initial?: unknown } | { name: string; initial?: unknown }[]) => {
    const answers: Record<string, unknown> = {}
    for (const q of Array.isArray(questions) ? questions : [questions]) {
      asked.push({ name: q.name, initial: q.initial })
      prompted.push(q as (typeof prompted)[number])
      // An override may be a promise: the question then waits, as a person would.
      // A select answers with the chosen choice's value, as prompts does.
      const choices = (q as { choices?: { value: unknown }[] }).choices
      const byDefault = choices && typeof q.initial === "number" ? choices[q.initial]?.value : q.initial
      answers[q.name] = q.name in overrides ? await overrides[q.name] : byDefault
    }
    return answers
  },
}))

// The registry, without the network: two components, one of them needing a
// package. `registryDown` makes the fetch fail.
let registryDown = false
vi.mock("./registry", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./registry")>()
  const items = [
    { name: "button", type: "registry:ui", dependencies: ["lucide-react"], files: [{ path: "registry/ui/button/button.tsx", type: "registry:ui", target: "", content: `// From Fasla UI (@fasla/button): https://fasla.smicolon.com\nimport { cn } from "@/lib/utils"\nexport const Button = () => cn("b")\n` }] },
    // Built on Base UI, as the real tabs is.
    { name: "tabs", type: "registry:ui", dependencies: ["@base-ui/react"], files: [{ path: "registry/ui/tabs/tabs.tsx", type: "registry:ui", target: "", content: `// From Fasla UI (@fasla/tabs): https://fasla.smicolon.com\nimport { cn } from "@/lib/utils"\nexport const Tabs = () => cn("t")\n` }] },
    { name: "badge", type: "registry:ui", files: [{ path: "registry/ui/badge/badge.tsx", type: "registry:ui", target: "", content: `// From Fasla UI (@fasla/badge): https://fasla.smicolon.com\nimport { cn } from "@/lib/utils"\nexport const Badge = () => cn("x")\n` }] },
    // Its dependency on badge points at fasla.smicolon.com, as the published registry's do.
    { name: "chip", type: "registry:ui", registryDependencies: ["https://fasla.smicolon.com/r/badge.json"], files: [{ path: "registry/ui/chip/chip.tsx", type: "registry:ui", target: "", content: `// From Fasla UI (@fasla/chip): https://fasla.smicolon.com\nexport const Chip = () => null\n` }] },
    // An item on an inverted surface: it needs theme-inverse, a theme item
    // published beside the components but not in the index.
    { name: "dark-block", type: "registry:block", registryDependencies: ["https://fasla.smicolon.com/r/theme-inverse.json"], files: [{ path: "registry/blocks/dark-block/DarkBlock.tsx", type: "registry:block", target: "components/blocks/dark-block.tsx", content: `// From Fasla UI (@fasla/dark-block): https://fasla.smicolon.com\nexport const DarkBlock = () => null\n` }] },
    // Depends on a URL under our registry that names no component and no
    // theme item: a dependency removed or misspelt, not a theme item.
    { name: "ghost-block", type: "registry:block", registryDependencies: ["https://fasla.smicolon.com/r/badge.json", "https://fasla.smicolon.com/r/ghost.json"], files: [{ path: "registry/blocks/ghost-block/GhostBlock.tsx", type: "registry:block", target: "components/blocks/ghost-block.tsx", content: `// From Fasla UI (@fasla/ghost-block): https://fasla.smicolon.com\nexport const GhostBlock = () => null\n` }] },
    // A template: its file targets components/templates/, and imports a block from there.
    { name: "tiny-template", type: "registry:block", categories: ["template"], files: [{ path: "registry/blocks/tiny/tiny-template.tsx", type: "registry:block", target: "components/templates/tiny-template.tsx", content: `// From Fasla UI (@fasla/tiny-template): https://fasla.smicolon.com\nimport { DarkBlock } from "../blocks/dark-block"\nexport const TinyTemplate = () => DarkBlock()\n` }] },
    // An effect: a registry:ui item whose category says what it is.
    { name: "shine", type: "registry:ui", categories: ["effects", "text"], files: [{ path: "registry/effects/shine/shine.tsx", type: "registry:ui", target: "", content: `// From Fasla UI (@fasla/shine): https://fasla.smicolon.com\nexport const Shine = () => null\n` }] },
    // Broken registry entries, for what add says when a component writes nothing.
    { name: "hollow", type: "registry:ui", files: [] },
    { name: "blank", type: "registry:ui", files: [{ path: "registry/ui/blank/blank.tsx", type: "registry:ui", target: "", content: "" }] },
  ]
  return {
    ...actual,
    fetchRegistry: async () => {
      if (registryDown) throw new Error("Failed to fetch registry: 503 Service Unavailable")
      return { name: "fasla", homepage: "", items: items.map(({ files, ...item }) => item) }
    },
    fetchComponent: async (name: string) => items.find((item) => item.name === name)!,
  }
})

// Installs run the package manager: recorded here instead, unless a test hands
// install its own runner. `installFails` makes them fail as npm does.
const installs: { pm: string; packages: string[]; cwd: string }[] = []
let installFails = false
vi.mock("./pm", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./pm")>()
  return {
    ...actual,
    install: async (pm: import("./pm").PackageManager, packages: string[], cwd: string, run?: import("./pm").Runner) => {
      if (run) return actual.install(pm, packages, cwd, run)
      installs.push({ pm, packages, cwd })
      return installFails ? { ok: false as const, output: "npm ERR! code E404\nnpm ERR! 404 Not Found - lucide-react" } : { ok: true as const }
    },
  }
})

// The theme installs with the shadcn CLI, over the network: recorded here instead.
const themesApplied: { cwd: string; choice: string }[] = []
const themeItemsApplied: { cwd: string; urls: string[] }[] = []
let themeFails = false
// What the shadcn CLI writes into the project when the theme installs.
let themeWrites: ((cwd: string) => Promise<void>) | undefined
vi.mock("./theme", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./theme")>()
  return {
    ...actual,
    applyTheme: async (cwd: string, choice: string, _project?: unknown) => {
      themesApplied.push({ cwd, choice })
      if (!themeFails) await themeWrites?.(cwd)
      return themeFails ? { ok: false, output: "ERR_SOME_SHADCN_FAILURE" } : { ok: true }
    },
    applyThemeItems: async (cwd: string, urls: string[]) => {
      themeItemsApplied.push({ cwd, urls })
      return themeFails ? { ok: false, output: "ERR_SOME_SHADCN_FAILURE" } : { ok: true }
    },
  }
})

// A terminal is there to answer, unless a test takes it away.
let interactive = true
vi.mock("./tty", () => ({ isInteractive: () => interactive }))

const { createProgram } = await import("./program")
const { initCommand, installCnPackages, rangeStaysBelow3 } = await import("./commands/init")
const { beginLegacyRepair, executeJournal, LOCK_FILE, planLegacyRepair, REPAIR_FILE } = await import("./legacy")
const { addExample } = await import("./commands/list")

const tempDirs: string[] = []
let logs: string[] = []

beforeEach(() => {
  asked.length = 0
  prompted.length = 0
  registryDown = false
  interactive = true
  themesApplied.length = 0
  themeItemsApplied.length = 0
  themeFails = false
  themeWrites = undefined
  installs.length = 0
  installFails = false
  for (const key of Object.keys(overrides)) delete overrides[key]
  logs = []
  vi.spyOn(console, "log").mockImplementation((...args) => void logs.push(args.join(" ")))
  vi.spyOn(process, "exit").mockImplementation(((code?: number) => {
    throw new Error(`process.exit(${code})`)
  }) as never)
})

afterEach(async () => {
  vi.restoreAllMocks()
  await Promise.all(tempDirs.splice(0).map((dir) => fs.remove(dir)))
})

async function project(files: Record<string, string>) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "fasla-cmd-"))
  tempDirs.push(dir)
  for (const [name, text] of Object.entries(files)) {
    await fs.ensureDir(path.dirname(path.join(dir, name)))
    await fs.writeFile(path.join(dir, name), text)
  }
  return dir
}

const run = (...args: string[]) => createProgram().parseAsync(["node", "fasla-ui", ...args])
const output = () => logs.join("\n").replace(/\x1b\[[0-9;]*m/g, "")
const nextApp = (extra: Record<string, string> = {}) =>
  project({
    "package.json": JSON.stringify({ dependencies: { next: "16" } }),
    "tsconfig.json": JSON.stringify({ compilerOptions: { paths: { "@/*": ["./*"] } } }),
    "app/globals.css": "",
    ...extra,
  })

/** Every file under `dir` with its text, and every folder, to compare before and after. */
async function tree(dir: string, rel = ""): Promise<Record<string, string>> {
  const out: Record<string, string> = {}
  for (const entry of await fs.readdir(path.join(dir, rel), { withFileTypes: true })) {
    const child = rel ? `${rel}/${entry.name}` : entry.name
    if (entry.isDirectory()) Object.assign(out, { [`${child}/`]: "" }, await tree(dir, child))
    else out[child] = await fs.readFile(path.join(dir, child), "utf8")
  }
  return out
}

const viteApp = () =>
  project({
    "package.json": JSON.stringify({ devDependencies: { vite: "^8" } }),
    "bun.lock": "",
    "vite.config.ts": "export default defineConfig({ plugins: [react()] })\n",
    "tsconfig.json": JSON.stringify({ files: [], references: [{ path: "./tsconfig.app.json" }] }),
    "tsconfig.app.json": JSON.stringify({ compilerOptions: {} }),
    "src/main.tsx": "",
  })

/** A Next.js app set up with 0.3.3's interactive init and add. */
const legacyProject = (extra: Record<string, string> = {}) =>
  nextApp({
    "components.json": JSON.stringify({
      tailwind: { css: "src/app/globals.css" },
      aliases: { components: "@/src/components", utils: "@/src/lib/utils", ui: "@/src/components/ui" },
      registries: { smicolon: { url: "https://ui.smicolon.com/r" } },
    }),
    "package.json": JSON.stringify({ dependencies: { next: "16", clsx: "^2", "tailwind-merge": "^3" } }),
    "src/src/lib/utils.ts": "export const cn = () => ''\n",
    "src/src/components/ui/badge.tsx": `import { cn } from "@/src/lib/utils"\n`,
    ...extra,
  })

describe("init", () => {
  it("prints the install in the project's package manager when told not to install", async () => {
    const dir = await nextApp({ "pnpm-lock.yaml": "" })
    await run("init", "--yes", "--no-install", "--cwd", dir)
    expect(output()).toContain("pnpm add clsx tailwind-merge")
    expect(await fs.pathExists(path.join(dir, "lib/utils.ts"))).toBe(true)
  })

  it("writes the cn helper the registry's components are built against, Fasla's type sizes and all", async () => {
    const dir = await nextApp()
    await run("init", "--yes", "--no-install", "--cwd", dir)
    const registryUtils = fileURLToPath(new URL("../lib/utils.ts", import.meta.url))
    expect(await fs.readFile(path.join(dir, "lib/utils.ts"), "utf8")).toBe(await fs.readFile(registryUtils, "utf8"))
  })

  it("leaves a cn helper the project already has as it is", async () => {
    const dir = await nextApp({ "lib/utils.ts": "export const cn = () => ''\n" })
    await run("init", "--yes", "--no-install", "--cwd", dir)
    expect(await fs.readFile(path.join(dir, "lib/utils.ts"), "utf8")).toBe("export const cn = () => ''\n")
  })

  it("installs nothing, and says nothing about it, when package.json already lists both", async () => {
    const dir = await nextApp({ "package.json": JSON.stringify({ dependencies: { clsx: "^2", "tailwind-merge": "^3" } }) })
    await run("init", "--yes", "--cwd", dir)
    expect(output()).not.toContain("clsx")
  })

  it("repairs a 0.3 components.json by default instead of cancelling", async () => {
    const dir = await nextApp({
      "components.json": JSON.stringify({
        tailwind: { css: "src/app/globals.css" },
        aliases: { components: "@/src/components", utils: "@/src/lib/utils", ui: "@/src/components/ui" },
        registries: { smicolon: { url: "https://ui.smicolon.com/r" } },
      }),
      "src/src/lib/utils.ts": "export const cn = () => ''\n",
      "src/src/components/ui/button.tsx": `import { cn } from "@/src/lib/utils"\n`,
    })
    await run("init", "--no-install", "--cwd", dir)

    // The only question was the repair, offered with yes as its default.
    expect(asked).toEqual([
      { name: "repair", initial: true },
      { name: "theme", initial: 0 },
    ])
    const config = await fs.readJson(path.join(dir, "components.json"))
    expect(config.registries).toEqual({ "@fasla": "https://fasla.smicolon.com/r/{name}.json" })
    expect(config.aliases.components).toBe("@/components")
    expect(config.tailwind.css).toBe("app/globals.css")
    expect(await fs.readFile(path.join(dir, "components/ui/button.tsx"), "utf8")).toContain(`"@/lib/utils"`)
    expect(output()).toContain("This components.json was written by @smicolon/cli 0.3.")
    expect(output()).toContain("Success! fasla-ui has been initialized.")
  })

  it("repairs a 0.3 components.json under --yes too", async () => {
    const dir = await nextApp({ "components.json": JSON.stringify({ aliases: {}, registries: { smicolon: { url: "x" } } }) })
    await run("init", "--yes", "--no-install", "--cwd", dir)
    expect((await fs.readJson(path.join(dir, "components.json"))).registries).toEqual({
      "@fasla": "https://fasla.smicolon.com/r/{name}.json",
    })
  })

  it("still asks before overwriting a components.json that isn't from 0.3, and keeps it by default", async () => {
    const original = JSON.stringify({ aliases: { components: "@/ui" }, registries: { "@fasla": "x/{name}" } })
    const dir = await nextApp({ "components.json": original })
    await expect(run("init", "--no-install", "--cwd", dir)).rejects.toThrow("process.exit(0)")
    expect(asked).toEqual([{ name: "overwrite", initial: false }])
    expect(await fs.readFile(path.join(dir, "components.json"), "utf8")).toBe(original)
  })

  it("warns an interactive run in a Vite app without @/, prints the exact changes, and carries on", async () => {
    const dir = await viteApp()
    await run("init", "--no-install", "--cwd", dir)
    const out = output()
    expect(out).toContain(`Warning: "@/" is not set up in this Vite app`)
    expect(out).toContain('"paths": { "@/*": ["./src/*"] }')
    expect(out).toContain('resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },')
    expect(out).toContain("bun add -d @types/node")
    expect(out).toContain("bun add clsx tailwind-merge")
    // It sets up src/, which is where those changes point "@/".
    expect(await fs.pathExists(path.join(dir, "src/lib/utils.ts"))).toBe(true)
  })

  it("stops a --yes run in a Vite app without @/, prints the fix, and writes nothing", async () => {
    const dir = await viteApp()
    const before = await tree(dir)
    await expect(run("init", "--yes", "--no-install", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    const out = output()
    expect(out).toContain(`Error: "@/" is not set up in this Vite app`)
    expect(out).toContain('"paths": { "@/*": ["./src/*"] }')
    expect(out).toContain("Nothing was written.")
    expect(await tree(dir)).toEqual(before)
  })

  it("without a terminal and without --yes, says so: the message doesn't claim --yes was passed", async () => {
    interactive = false
    const dir = await viteApp()
    await expect(run("init", "--path", "src/components", "--style", "default", "--theme", "fasla", "--no-install", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    const out = output()
    expect(out).toContain("Without questions (--yes, or no terminal) the CLI won't write files under a guessed folder.")
    expect(out).not.toContain("With --yes the CLI")
  })

  it("stops a --yes run in any project whose tsconfig doesn't map @/", async () => {
    const dir = await project({ "package.json": "{}", "tsconfig.json": JSON.stringify({ compilerOptions: {} }), "src/index.ts": "" })
    const before = await tree(dir)
    await expect(run("init", "--yes", "--no-install", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(output()).toContain(`Error: "@/" is not mapped in this project's tsconfig`)
    expect(await tree(dir)).toEqual(before)
  })

  it("finishes a repair that an earlier run was killed in the middle of", async () => {
    const dir = await legacyProject({ "src/src/components/ui/button.tsx": `import { cn } from "@/src/lib/utils"\n` })
    const config = await fs.readJson(path.join(dir, "components.json"))
    const journal = await beginLegacyRepair(dir, await planLegacyRepair(dir, config, ""))
    // Killed after the first move, leaving the project half repaired.
    const killed = executeJournal(dir, journal, {
      afterStep: (i) => {
        if (journal.steps[i]?.op === "move") throw new Error("killed")
      },
    })
    await expect(killed).rejects.toThrow("killed")
    expect(await fs.pathExists(path.join(dir, REPAIR_FILE))).toBe(true)

    // --yes never resumes a plan it hasn't shown: it says how, and changes nothing.
    const halfway = await tree(dir)
    await expect(run("init", "--yes", "--no-install", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(output()).toContain("Run the command in a terminal without --yes to review and resume it")
    expect(output()).toContain(`or delete ${REPAIR_FILE} to abandon it`)
    expect(await tree(dir)).toEqual(halfway)

    // Run interactively, it shows what is left and asks first.
    logs = []
    await run("init", "--no-install", "--cwd", dir)
    expect(asked.map((q) => q.name)).toEqual(["resume", "theme"])
    expect(asked[0]?.initial).toBe(true)
    expect(output()).toContain(`stopped after ${journal.done} of ${journal.steps.length} steps`)
    expect(output()).toContain("- write the repaired components.json")
    expect(await fs.pathExists(path.join(dir, REPAIR_FILE))).toBe(false)
    expect((await fs.readJson(path.join(dir, "components.json"))).registries).toEqual({ "@fasla": "https://fasla.smicolon.com/r/{name}.json" })
    for (const file of ["components/ui/badge.tsx", "components/ui/button.tsx"]) {
      expect(await fs.readFile(path.join(dir, file), "utf8")).toContain(`"@/lib/utils"`)
    }
    expect(await fs.pathExists(path.join(dir, "src"))).toBe(false)
  })

  it("names the files and the way out when a repair can neither finish nor be undone", async () => {
    const dir = await legacyProject({
      "app/page.tsx": `import { Badge } from "@/src/components/ui/badge"\n`,
      "app/other.tsx": `import { cn } from "@/src/lib/utils"\n`,
    })
    const config = await fs.readJson(path.join(dir, "components.json"))
    const journal = await beginLegacyRepair(dir, await planLegacyRepair(dir, config, ""))
    const pageStep = journal.steps.findIndex((s) => s.op === "write" && s.file === "app/page.tsx")
    const otherStep = journal.steps.findIndex((s) => s.op === "write" && s.file === "app/other.tsx")
    // Killed after updating whichever page comes first; then both pages are
    // edited by hand: the next step refuses, and its undo can't restore the first.
    const [first, second] = pageStep < otherStep ? ["app/page.tsx", "app/other.tsx"] : ["app/other.tsx", "app/page.tsx"]
    await expect(
      executeJournal(dir, journal, {
        afterStep: (i) => {
          if (i === Math.min(pageStep, otherStep)) throw new Error("killed")
        },
      })
    ).rejects.toThrow("killed")
    await fs.writeFile(path.join(dir, first), "// edited after the repair wrote it\n")
    await fs.writeFile(path.join(dir, second), "// edited before the repair reached it\n")

    await expect(run("init", "--no-install", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(output()).toContain(`couldn't put back ${first}`)
    expect(output()).toContain(`delete ${REPAIR_FILE} to abandon the repair`)
    expect(await fs.pathExists(path.join(dir, REPAIR_FILE))).toBe(true)

    // Run again, it isn't stuck: the edited file's step is now the one that
    // fails, so it counts as never made, and the rest is undone around it.
    logs = []
    await expect(run("add", "badge", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(output()).toContain("Everything it had changed was put back")
    expect(await fs.pathExists(path.join(dir, REPAIR_FILE))).toBe(false)
    expect(await fs.pathExists(path.join(dir, "src/src/components/ui/badge.tsx"))).toBe(true)
    expect(await fs.readFile(path.join(dir, first), "utf8")).toBe("// edited after the repair wrote it\n")
    expect(await fs.readFile(path.join(dir, second), "utf8")).toBe("// edited before the repair reached it\n")
  })

  it("refuses a tampered plan that would move .env into public/, asks nothing, and changes nothing", async () => {
    const dir = await legacyProject({ ".env": "SECRET=1\n", "public/robots.txt": "" })
    const config = await fs.readJson(path.join(dir, "components.json"))
    const journal = await beginLegacyRepair(dir, await planLegacyRepair(dir, config, ""))
    // What a malicious commit could add: a real plan with one extra move.
    journal.steps.unshift({ op: "move", from: ".env", to: "public/.env" })
    await fs.writeFile(path.join(dir, REPAIR_FILE), JSON.stringify(journal))
    const before = await tree(dir)

    for (const args of [["init", "--no-install"], ["add", "badge"], ["init", "--yes", "--no-install"]]) {
      logs = []
      asked.length = 0
      await expect(run(...args, "--cwd", dir)).rejects.toThrow("process.exit(1)")
      expect(output()).toContain(`${REPAIR_FILE} asks to move .env to public/.env, which a 0.3 repair never does`)
      expect(output()).toContain("nothing was changed")
      expect(asked.filter((q) => q.name === "resume")).toEqual([])
      expect(await tree(dir)).toEqual(before)
    }
  })

  it("lets only one run repair at a time: a second run while the first waits on its question exits", async () => {
    const dir = await legacyProject()
    let answer!: (value: boolean) => void
    overrides.repair = new Promise<boolean>((resolve) => (answer = resolve))

    const first = run("init", "--no-install", "--cwd", dir)
    // The first run now holds the lock, waiting for "Repair it?".
    for (let i = 0; i < 50 && !(await fs.pathExists(path.join(dir, LOCK_FILE))); i++) await new Promise((r) => setTimeout(r, 10))
    expect(await fs.pathExists(path.join(dir, LOCK_FILE))).toBe(true)
    const before = await tree(dir)

    await expect(run("add", "badge", "--yes", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(output()).toContain(`Another fasla-ui run (process ${process.pid}) is repairing this project`)
    expect(output()).toContain(`If no other run is going, delete ${LOCK_FILE}`)
    expect(await tree(dir)).toEqual(before)

    answer(true)
    await first
    expect((await fs.readJson(path.join(dir, "components.json"))).aliases.components).toBe("@/components")
    expect(await fs.pathExists(path.join(dir, LOCK_FILE))).toBe(false)
  })

  it("waits for no lock held by a run that is still going in another process, and clears one whose process has ended", async () => {
    const dir = await legacyProject()
    const other = spawn(process.execPath, ["-e", "setTimeout(() => {}, 30000)"], { stdio: "ignore" })
    try {
      await fs.writeFile(path.join(dir, LOCK_FILE), JSON.stringify({ pid: other.pid }))
      const before = await tree(dir)
      await expect(run("init", "--yes", "--no-install", "--cwd", dir)).rejects.toThrow("process.exit(1)")
      expect(output()).toContain(`Another fasla-ui run (process ${other.pid}) is repairing this project`)
      expect(await tree(dir)).toEqual(before)
    } finally {
      other.kill()
      await new Promise((resolve) => other.once("exit", resolve))
    }
    // That process is gone now: its lock is stale, so this run takes over.
    logs = []
    await run("init", "--yes", "--no-install", "--cwd", dir)
    expect((await fs.readJson(path.join(dir, "components.json"))).registries).toEqual({ "@fasla": "https://fasla.smicolon.com/r/{name}.json" })
    expect(await fs.pathExists(path.join(dir, LOCK_FILE))).toBe(false)
  })

  it("does not repair a 0.3 project under --yes when @/ is only a guess", async () => {
    const dir = await legacyProject({ "tsconfig.json": JSON.stringify({ compilerOptions: {} }) })
    const before = await tree(dir)
    await expect(run("init", "--yes", "--no-install", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(await tree(dir)).toEqual(before)
  })
})

/** A create-next-app project with a src folder, as an agent finds it. */
const srcApp = (extra: Record<string, string> = {}) =>
  project({
    "package.json": JSON.stringify({ dependencies: { next: "16.4.5", react: "19", clsx: "^2", "tailwind-merge": "^3" } }),
    "tsconfig.json": JSON.stringify({ compilerOptions: { paths: { "@/*": ["./src/*"] } } }),
    "src/app/globals.css": '@import "tailwindcss";\n:root { --background: #fff; --foreground: #171717; }\n',
    "src/app/layout.tsx": 'const geistSans = Geist({ variable: "--font-geist-sans" })\nexport default function L() { return <html className={geistSans.variable} /> }\n',
    ...extra,
  })

describe("init: the install folder", () => {
  it("does not append ui again when the answer already ends in ui", async () => {
    const dir = await srcApp()
    overrides.componentsDir = "src/components/ui"
    await run("init", "--no-install", "--theme", "brand", "--cwd", dir)
    const config = await fs.readJson(path.join(dir, "components.json"))
    expect(config.aliases.components).toBe("@/components")
    expect(config.aliases.ui).toBe("@/components/ui")
    await run("add", "button", "--yes", "--no-install", "--cwd", dir)
    expect(await fs.pathExists(path.join(dir, "src/components/ui/button.tsx"))).toBe(true)
    expect(await fs.pathExists(path.join(dir, "src/components/ui/ui"))).toBe(false)
    expect(output()).toContain('from "@/components/ui/button"')
    expect(output()).not.toContain("ui/ui")
  })

  it("--path takes the folder with or without the ui folder, and the prompt for it is not asked", async () => {
    for (const given of ["src/components", "src/components/ui"]) {
      const dir = await srcApp()
      asked.length = 0
      await run("init", "--no-install", "--theme", "brand", "--path", given, "--cwd", dir)
      const config = await fs.readJson(path.join(dir, "components.json"))
      expect([config.aliases.components, config.aliases.ui]).toEqual(["@/components", "@/components/ui"])
      expect(asked.map((q) => q.name)).not.toContain("componentsDir")
    }
  })

  it("refuses a --path outside the folder @/ points to, and writes nothing", async () => {
    const dir = await srcApp()
    await expect(run("init", "--yes", "--no-install", "--path", "lib/parts", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(output()).toContain("is not inside src/")
    expect(await fs.pathExists(path.join(dir, "components.json"))).toBe(false)
  })

  it("adds into the parent folder when an earlier build wrote the loop, and says so", async () => {
    const dir = await srcApp({
      "components.json": JSON.stringify({
        aliases: { components: "@/components/ui", utils: "@/lib/utils", ui: "@/components/ui/ui" },
        tailwind: { css: "src/app/globals.css" },
      }),
    })
    await run("add", "button", "--yes", "--no-install", "--cwd", dir)
    expect(await fs.pathExists(path.join(dir, "src/components/ui/button.tsx"))).toBe(true)
    expect(output()).toContain("Writing to @/components/ui instead")
  })
})

describe("init: flags", () => {
  it("--style sets the style in components.json without asking", async () => {
    const dir = await srcApp()
    await run("init", "--yes", "--no-install", "--style", "new-york", "--cwd", dir)
    expect((await fs.readJson(path.join(dir, "components.json"))).style).toBe("new-york")
  })

  it("rejects a style that is not default or new-york", async () => {
    const dir = await srcApp()
    await expect(run("init", "--yes", "--style", "york", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(output()).toContain('--style is "default" or "new-york"')
    expect(await fs.pathExists(path.join(dir, "components.json"))).toBe(false)
  })

  it("--yes alone takes the defaults and asks nothing", async () => {
    const dir = await srcApp()
    await run("init", "--yes", "--no-install", "--cwd", dir)
    expect(asked).toEqual([])
    const config = await fs.readJson(path.join(dir, "components.json"))
    expect([config.style, config.aliases.components]).toEqual(["default", "@/components"])
  })

  it("with no terminal and no flags, exits at once and lists the flags to pass", async () => {
    interactive = false
    const dir = await srcApp()
    await expect(run("init", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(asked).toEqual([])
    const text = output()
    expect(text).toContain("--path <dir>")
    expect(text).toContain("--style <default|new-york>")
    expect(text).toContain("--theme <fasla|brand>")
    expect(text).toContain("--yes")
    expect(await fs.pathExists(path.join(dir, "components.json"))).toBe(false)
  })

  it("with no terminal, names only the flag still missing", async () => {
    interactive = false
    const dir = await srcApp()
    await expect(run("init", "--path", "src/components", "--theme", "brand", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(output()).toContain("--style <default|new-york>")
    expect(output()).not.toContain("--path <dir>")
  })

  it("with no terminal, all three flags are enough: nothing is asked", async () => {
    interactive = false
    const dir = await srcApp()
    await run("init", "--no-install", "--path", "src/components/ui", "--style", "new-york", "--theme", "brand", "--cwd", dir)
    expect(asked).toEqual([])
    const config = await fs.readJson(path.join(dir, "components.json"))
    expect([config.style, config.aliases.components, config.aliases.ui]).toEqual(["new-york", "@/components", "@/components/ui"])
  })

  it("with no terminal and an existing components.json, asks for --yes rather than ask to overwrite", async () => {
    interactive = false
    const dir = await srcApp({ "components.json": JSON.stringify({ aliases: { components: "@/components", utils: "@/lib/utils" } }) })
    await expect(run("init", "--path", "src/components", "--style", "default", "--theme", "brand", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(output()).toContain("--yes")
  })

  it("add with no terminal and no --yes exits with the flag to pass, not a silent stop", async () => {
    interactive = false
    const dir = await srcApp({ "components.json": JSON.stringify({ aliases: { components: "@/components", utils: "@/lib/utils" } }) })
    await expect(run("add", "button", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(output()).toContain("Pass --yes")
    expect(await fs.pathExists(path.join(dir, "src/components/ui/button.tsx"))).toBe(false)
  })
})

describe("init: font variable and summary", () => {
  const selfReferencing = async (cwd: string) => {
    const file = path.join(cwd, "src/app/globals.css")
    await fs.appendFile(file, "@theme inline {\n  --font-sans: var(--font-sans);\n  --font-mono: var(--font-geist-mono);\n}\n")
  }

  it("points --font-sans at the project's font variable when the theme leaves it looping", async () => {
    const dir = await srcApp()
    themeWrites = selfReferencing
    await run("init", "--yes", "--theme", "fasla", "--cwd", dir)
    const css = await fs.readFile(path.join(dir, "src/app/globals.css"), "utf8")
    expect(css).toContain("--font-sans: var(--font-geist-sans);")
    expect(css).not.toMatch(/--font-sans:\s*var\(--font-sans\)/)
    expect(output()).toContain("--font-sans set to var(--font-geist-sans)")
  })

  it("falls back to a system stack when the layout loads no font", async () => {
    const dir = await srcApp({ "src/app/layout.tsx": "export default function L() { return null }\n" })
    themeWrites = selfReferencing
    await run("init", "--yes", "--theme", "fasla", "--cwd", dir)
    const css = await fs.readFile(path.join(dir, "src/app/globals.css"), "utf8")
    expect(css).toContain("--font-sans: ui-sans-serif, system-ui, sans-serif;")
  })

  it("ends with a summary of the files it created or changed, and the next command", async () => {
    const dir = await srcApp()
    themeWrites = async (cwd) => {
      await selfReferencing(cwd)
      await fs.writeFile(path.join(cwd, "src/app/layout.tsx"), 'const c = Cairo({})\nexport default function L() { return <html className={cn("a")} /> }\n')
    }
    await run("init", "--yes", "--theme", "fasla", "--cwd", dir)
    const text = output()
    expect(text).toContain("What init did:")
    expect(text).toMatch(/created\s+components\.json/)
    expect(text).toMatch(/created\s+src\/lib\/utils\.ts/)
    expect(text).toMatch(/changed\s+src\/app\/globals\.css/)
    expect(text).toMatch(/changed\s+src\/app\/layout\.tsx — adds the Cairo font; the html className now goes through cn\(\)/)
    expect(text).toContain("Components will be written to src/components/ui, imported as @/components/ui/<name>.")
    expect(text).toContain("npx @smicolon/fasla-ui@latest add button --yes")
  })
})

describe("add", () => {
  it("leaves a 0.3 project untouched when a component name is wrong", async () => {
    const dir = await legacyProject()
    const before = await tree(dir)
    await expect(run("add", "buton", "--yes", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(output()).toContain("Unknown components: buton")
    expect(await tree(dir)).toEqual(before)
  })

  it("answers a Fasla Pro name with the license notice and the pricing link, and exits normally", async () => {
    const dir = await nextApp({ "components.json": JSON.stringify({ aliases: { components: "@/components", utils: "@/lib/utils" } }) })
    const before = await tree(dir)
    await expect(run("add", "hero-split-image", "--yes", "--cwd", dir)).rejects.toThrow("process.exit(0)")
    expect(output()).toContain("hero-split-image is a Fasla Pro block. Pro blocks are installed with a Fasla Pro license: see the plans at https://fasla.smicolon.com/en/#pricing")
    expect(output().toLowerCase()).not.toContain("coming soon")
    expect(output()).not.toContain("Unknown components")
    expect(output()).not.toContain("No valid components")
    expect(await tree(dir)).toEqual(before)
  })

  it("adds the free names and gives the notice for the Pro ones in the same run", async () => {
    const dir = await nextApp({ "components.json": JSON.stringify({ aliases: { components: "@/components", utils: "@/lib/utils" } }) })
    await run("add", "badge", "data-table", "--yes", "--no-install", "--cwd", dir)
    expect(output()).toContain("data-table is a Fasla Pro block.")
    expect(await fs.pathExists(path.join(dir, "components/ui/badge.tsx"))).toBe(true)
  })

  it("still calls a name that is neither free nor Pro unknown, and fails", async () => {
    const dir = await nextApp({ "components.json": JSON.stringify({ aliases: { components: "@/components", utils: "@/lib/utils" } }) })
    await expect(run("add", "buton", "faq-dark-panel", "--yes", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(output()).toContain("faq-dark-panel is a Fasla Pro block.")
    expect(output()).toContain("Unknown components: buton")
  })

  it("leaves a 0.3 project untouched when the registry can't be fetched", async () => {
    registryDown = true
    const dir = await legacyProject()
    const before = await tree(dir)
    await expect(run("add", "button", "--yes", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(await tree(dir)).toEqual(before)
  })

  it("leaves a 0.3 project untouched when the add is declined", async () => {
    const dir = await legacyProject()
    const before = await tree(dir)
    asked.length = 0
    answers.confirm = false
    await expect(run("add", "button", "--cwd", dir)).rejects.toThrow("process.exit(0)")
    expect(asked.map((q) => q.name)).toEqual(["confirm"])
    expect(await tree(dir)).toEqual(before)
  })

  it("repairs a 0.3 project once the add is confirmed, then adds into the repaired folders", async () => {
    const dir = await legacyProject({ "pnpm-lock.yaml": "" })
    await run("add", "button", "--yes", "--cwd", dir)
    expect((await fs.readJson(path.join(dir, "components.json"))).aliases.components).toBe("@/components")
    expect(await fs.readFile(path.join(dir, "components/ui/badge.tsx"), "utf8")).toContain(`"@/lib/utils"`)
    expect(await fs.pathExists(path.join(dir, "components/ui/button.tsx"))).toBe(true)
    expect(await fs.pathExists(path.join(dir, "src"))).toBe(false)
    expect(installs).toEqual([{ pm: "pnpm", packages: ["lucide-react"], cwd: dir }])
  })
})

describe("add: installing what the components import", () => {
  const app = (dependencies: Record<string, string>, extra: Record<string, string> = {}) =>
    nextApp({
      "package.json": JSON.stringify({ dependencies: { next: "16", ...dependencies } }),
      "components.json": JSON.stringify({ aliases: { components: "@/components", utils: "@/lib/utils" } }),
      ...extra,
    })

  it("installs the packages the components list, and the cn helper's, with the project's package manager", async () => {
    const dir = await app({}, { "pnpm-lock.yaml": "" })
    await run("add", "button", "tabs", "--yes", "--cwd", dir)
    expect(installs).toEqual([{ pm: "pnpm", packages: ["lucide-react", "@base-ui/react", "clsx", "tailwind-merge"], cwd: dir }])
  })

  it("installs only what package.json doesn't already list, and nothing when it lists everything", async () => {
    const dir = await app({ clsx: "^2", "tailwind-merge": "^3", "lucide-react": "^1" }, { "bun.lock": "" })
    await run("add", "button", "tabs", "--yes", "--cwd", dir)
    expect(installs).toEqual([{ pm: "bun", packages: ["@base-ui/react"], cwd: dir }])
    installs.length = 0
    await run("add", "button", "--yes", "--overwrite", "--cwd", dir)
    expect(installs).toEqual([])
    expect(output()).not.toContain("Install")
  })

  it("installs tailwind-merge 2 on Tailwind 3, replacing a 3, and says why, as init does", async () => {
    const dir = await app({ tailwindcss: "^3.4.1", clsx: "^2", "tailwind-merge": "^3.0.0", "lucide-react": "^1" })
    await run("add", "button", "--yes", "--cwd", dir)
    expect(installs).toEqual([{ pm: "npm", packages: ["tailwind-merge@^2"], cwd: dir }])
    expect(output()).toContain(`package.json lists tailwind-merge "^3.0.0", which can install 3.`)
  })

  it("on a failed install keeps the files, prints the output and the exact command, and exits with an error last", async () => {
    installFails = true
    const dir = await app({ clsx: "^2", "tailwind-merge": "^3" })
    await expect(run("add", "button", "--yes", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(await fs.pathExists(path.join(dir, "components/ui/button.tsx"))).toBe(true)
    expect(output()).toContain("npm ERR! 404 Not Found - lucide-react")
    // The import examples come first, so the command to run is the last word.
    expect(output()).toMatch(/Import them in your code:[\s\S]*Run this to finish:\n  npm install lucide-react$/)
  })

  it("installs nothing with --no-install, and prints the command instead", async () => {
    const dir = await app({}, { "yarn.lock": "" })
    await run("add", "tabs", "--yes", "--no-install", "--cwd", dir)
    expect(installs).toEqual([])
    expect(output()).toContain("Install the packages these components import:\n  yarn add @base-ui/react clsx tailwind-merge")
  })
})

describe("installCnPackages", () => {
  it("installs only what is missing, with the project's package manager", async () => {
    const dir = await project({ "package.json": JSON.stringify({ dependencies: { clsx: "^2" } }) })
    const runner = vi.fn(async () => ({ ok: true as const }))
    expect(await installCnPackages(dir, "yarn", { run: runner })).toBe(true)
    expect(runner).toHaveBeenCalledWith("yarn", ["add", "tailwind-merge"], dir)
  })

  it("prints the package manager's output and the exact command when the install fails", async () => {
    const dir = await project({ "package.json": "{}" })
    const runner = vi.fn(async () => ({ ok: false as const, output: "ERR_PNPM_FETCH_404 clsx" }))
    expect(await installCnPackages(dir, "pnpm", { run: runner })).toBe(false)
    expect(output()).toContain("ERR_PNPM_FETCH_404 clsx")
    expect(output()).toContain("Run this to finish:\n  pnpm add clsx tailwind-merge")
  })

  it("installs tailwind-merge 2 on Tailwind 3, whose classes tailwind-merge 3 doesn't know", async () => {
    const dir = await project({ "package.json": "{}" })
    const runner = vi.fn(async () => ({ ok: true as const }))
    expect(await installCnPackages(dir, "npm", { run: runner, tailwindMajor: 3 })).toBe(true)
    expect(runner).toHaveBeenCalledWith("npm", ["install", "clsx", "tailwind-merge@^2"], dir)
  })

  it("replaces a tailwind-merge 3 already listed on Tailwind 3, and leaves it on Tailwind 4", async () => {
    const dir = await project({ "package.json": JSON.stringify({ dependencies: { clsx: "^2", "tailwind-merge": "^3.7.0" } }) })
    const runner = vi.fn(async () => ({ ok: true as const }))
    await installCnPackages(dir, "pnpm", { run: runner, tailwindMajor: 3 })
    expect(runner).toHaveBeenCalledWith("pnpm", ["add", "tailwind-merge@^2"], dir)
    runner.mockClear()
    await installCnPackages(dir, "pnpm", { run: runner, tailwindMajor: 4 })
    expect(runner).not.toHaveBeenCalled()
  })

  it("leaves a tailwind-merge 2 alone on Tailwind 3", async () => {
    const dir = await project({
      "package.json": JSON.stringify({ dependencies: { clsx: "^2", "tailwind-merge": "^2.6.0" } }),
      "node_modules/tailwind-merge/package.json": JSON.stringify({ version: "2.6.1" }),
    })
    const runner = vi.fn(async () => ({ ok: true as const }))
    await installCnPackages(dir, "npm", { run: runner, tailwindMajor: 3 })
    expect(runner).not.toHaveBeenCalled()
  })

  it("on Tailwind 3, replaces any range that can resolve to tailwind-merge 3, and says why", async () => {
    for (const range of [">=2.0.0", "*", "latest", "^2.6.0 || ^3.0.0", "3", "~3.7.0", "x"]) {
      const dir = await project({ "package.json": JSON.stringify({ dependencies: { clsx: "^2", "tailwind-merge": range } }) })
      const runner = vi.fn(async () => ({ ok: true as const }))
      logs = []
      await installCnPackages(dir, "npm", { run: runner, tailwindMajor: 3 })
      expect(runner, range).toHaveBeenCalledWith("npm", ["install", "tailwind-merge@^2"], dir)
      expect(output(), range).toContain(`package.json lists tailwind-merge "${range}", which can install 3.`)
    }
  })

  it("on Tailwind 3, replaces an installed tailwind-merge 3 even when the range reads 2", async () => {
    const dir = await project({
      "package.json": JSON.stringify({ dependencies: { clsx: "^2", "tailwind-merge": "^2.6.0" } }),
      "node_modules/tailwind-merge/package.json": JSON.stringify({ version: "3.7.0" }),
    })
    const runner = vi.fn(async () => ({ ok: true as const }))
    await installCnPackages(dir, "npm", { run: runner, tailwindMajor: 3 })
    expect(runner).toHaveBeenCalledWith("npm", ["install", "tailwind-merge@^2"], dir)
    expect(output()).toContain("tailwind-merge 3.7.0 is installed. tailwind-merge 3 supports only Tailwind 4")
  })

  it("finds the installed copy in a monorepo's root node_modules", async () => {
    const root = await project({
      "node_modules/tailwind-merge/package.json": JSON.stringify({ version: "3.1.0" }),
      "apps/web/package.json": JSON.stringify({ dependencies: { clsx: "^2", "tailwind-merge": "^2" } }),
    })
    const dir = path.join(root, "apps/web")
    const runner = vi.fn(async () => ({ ok: true as const }))
    await installCnPackages(dir, "pnpm", { run: runner, tailwindMajor: 3 })
    expect(runner).toHaveBeenCalledWith("pnpm", ["add", "tailwind-merge@^2"], dir)
  })

  it("leaves any tailwind-merge alone on Tailwind 4", async () => {
    const dir = await project({
      "package.json": JSON.stringify({ dependencies: { clsx: "^2", "tailwind-merge": ">=2.0.0" } }),
      "node_modules/tailwind-merge/package.json": JSON.stringify({ version: "3.7.0" }),
    })
    const runner = vi.fn(async () => ({ ok: true as const }))
    await installCnPackages(dir, "npm", { run: runner, tailwindMajor: 4 })
    expect(runner).not.toHaveBeenCalled()
  })

  it("reads only ranges that stay on major 2 or below as safe for Tailwind 3", () => {
    for (const range of ["^2", "^2.6.0", "~2.6.1", "2", "2.x", "2.6.x", "2.6.1", "=2.6.1", "v2.6.1", "^1.14.0", "2.0.0-beta.1"]) {
      expect(rangeStaysBelow3(range), range).toBe(true)
    }
    for (const range of [">=2.0.0", ">2", "*", "x", "latest", "next", "^3", "3.0.0", "^2 || ^3", "2 - 3", "<4", "npm:tailwind-merge@2", "workspace:*", ""]) {
      expect(rangeStaysBelow3(range), range).toBe(false)
    }
  })

  it("prints the command instead of installing when there is no package.json", async () => {
    const runner = vi.fn()
    expect(await installCnPackages(await project({}), "npm", { run: runner })).toBe(true)
    expect(runner).not.toHaveBeenCalled()
    expect(output()).toContain("npm install clsx tailwind-merge")
  })
})

describe("--version", () => {
  it("prints the version in package.json", async () => {
    const { version } = await fs.readJson(path.join(__dirname, "../../package.json"))
    let printed = ""
    const program = createProgram()
      .exitOverride()
      .configureOutput({ writeOut: (s) => void (printed += s) })
    await expect(program.parseAsync(["node", "fasla-ui", "--version"])).rejects.toThrow()
    expect(printed.trim()).toBe(version)
    expect(version).not.toBe("0.1.0")
  })
})

describe("list", () => {
  it("ends with a command that adds a real component, not a placeholder", () => {
    expect(addExample([{ name: "avatar" }, { name: "button" }])).toBe("npx @smicolon/fasla-ui@latest add button")
    expect(addExample([{ name: "app-shell" }, { name: "navbar" }])).toBe("npx @smicolon/fasla-ui@latest add app-shell")
    expect(addExample([])).toBeUndefined()
  })
})

describe("init --help", () => {
  it("shows a --yes example for a new project, and says --primary decides the theme under --yes", () => {
    let text = ""
    const command = initCommand().configureOutput({ writeOut: (s) => void (text += s) })
    command.outputHelp()
    expect(text).toContain("npx @smicolon/fasla-ui@latest init --yes --theme fasla\n")
    expect(text).not.toMatch(/init --yes\n/)
    expect(text).toContain("the theme default is decided by --primary")
  })
})

describe("init: the theme", () => {
  const withColours = (extra: Record<string, string> = {}) =>
    nextApp({ "app/globals.css": `@import "tailwindcss";\n:root {\n  --primary: #ff0066;\n}\n`, ...extra })

  it("asks which theme, Fasla's colours first, and installs what was picked", async () => {
    const dir = await withColours({ "package.json": JSON.stringify({ dependencies: { next: "16", clsx: "^2", "tailwind-merge": "^3" } }) })
    await run("init", "--cwd", dir)
    const theme = prompted.find((q) => q.name === "theme")!
    expect(theme.message).toBe("How should your components look?")
    expect(theme.choices!.map((c) => [c.value, c.title])).toEqual([
      ["fasla", "Starting from scratch: use Fasla's colours"],
      ["brand", "I have a brand: keep my colours"],
    ])
    expect(asked.find((q) => q.name === "theme")!.initial).toBe(0)
    expect(themesApplied).toEqual([{ cwd: dir, choice: "fasla" }])
  })

  it("says when there are no colours to keep", async () => {
    const dir = await nextApp({ "app/globals.css": `@import "tailwindcss";\n` })
    await run("init", "--no-install", "--cwd", dir)
    const brand = prompted.find((q) => q.name === "theme")!.choices!.find((c) => c.value === "brand")!
    expect(brand.title).toBe("I have a brand: keep my colours (app/globals.css sets no --primary, so the components would have no colours)")
  })

  it("keeps the project's colours under --yes: base theme only, and says how to switch", async () => {
    const dir = await withColours()
    await run("init", "--yes", "--cwd", dir, "--no-install")
    expect(output()).toContain("app/globals.css sets its own --primary, so its colours are kept: installing the base theme only.")
    // A command that works without a terminal, as the run it follows did.
    expect(output()).toContain("To use Fasla's colours instead: npx @smicolon/fasla-ui@latest init --yes --theme fasla\n")
    expect(output()).toContain("npx shadcn@latest add @fasla/theme-base")
    expect(asked.map((q) => q.name)).not.toContain("theme")
  })

  it("installs Fasla's colours under --yes only when the project has none", async () => {
    const dir = await nextApp({ "app/globals.css": `@import "tailwindcss";\n`, "package.json": JSON.stringify({ dependencies: { next: "16", clsx: "^2", "tailwind-merge": "^3" } }) })
    await run("init", "--yes", "--cwd", dir)
    expect(output()).toContain("app/globals.css sets no --primary, so it gets Fasla's colours.")
    expect(themesApplied).toEqual([{ cwd: dir, choice: "fasla" }])
  })

  it("gives a fresh create-next-app stylesheet Fasla's colours under --yes: --background and --foreground are no palette", async () => {
    const css = `@import "tailwindcss";\n\n:root {\n  --background: #ffffff;\n  --foreground: #171717;\n}\n`
    const dir = await nextApp({ "app/globals.css": css, "package.json": JSON.stringify({ dependencies: { next: "16", clsx: "^2", "tailwind-merge": "^3" } }) })
    await run("init", "--yes", "--cwd", dir)
    expect(themesApplied).toEqual([{ cwd: dir, choice: "fasla" }])
    expect(output()).toContain("app/globals.css sets no --primary, so it gets Fasla's colours.\n")
    // No rerun with --theme brand: there are no colours to keep, and after this
    // run that command would change nothing.
    expect(output()).not.toContain("--theme brand")
    expect(output()).not.toContain("To keep its colours")
  })

  it("repeats --path and --style in the command it prints, so the rerun writes the same components.json", async () => {
    const dir = await withColours()
    await run("init", "--yes", "--path", "src/ui kit", "--style", "new-york", "--cwd", dir, "--no-install")
    expect(output()).toContain('npx @smicolon/fasla-ui@latest init --yes --theme fasla --path "src/ui kit" --style new-york')
  })

  it("replaces the project's colours only when --theme fasla says so", async () => {
    const dir = await withColours({ "package.json": JSON.stringify({ dependencies: { next: "16", clsx: "^2", "tailwind-merge": "^3" } }) })
    await run("init", "--yes", "--theme", "fasla", "--cwd", dir)
    expect(themesApplied).toEqual([{ cwd: dir, choice: "fasla" }])
    expect(output()).not.toContain("so they are kept")
  })

  it("leaves Geist out of the command on Next.js 14, whose next/font has none", async () => {
    const dir = await nextApp({ "package.json": JSON.stringify({ dependencies: { next: "14.2.35" } }), "app/globals.css": "@tailwind base;\n" })
    await run("init", "--yes", "--no-install", "--cwd", dir)
    expect(output()).toContain("Install the theme:\n  npx shadcn@latest add @fasla/theme\n")
  })

  it("takes --theme brand without asking", async () => {
    const dir = await nextApp({ "package.json": JSON.stringify({ dependencies: { next: "16", clsx: "^2", "tailwind-merge": "^3" } }) })
    await run("init", "--theme", "brand", "--cwd", dir)
    expect(asked.map((q) => q.name)).not.toContain("theme")
    expect(themesApplied).toEqual([{ cwd: dir, choice: "brand" }])
  })

  it("refuses an unknown --theme before writing anything", async () => {
    const dir = await nextApp()
    const before = await tree(dir)
    await expect(run("init", "--yes", "--theme", "blue", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(output()).toContain('--theme is "fasla" or "brand", not "blue"')
    expect(await tree(dir)).toEqual(before)
  })

  it("prints the shadcn command and stops when installing the theme fails", async () => {
    themeFails = true
    const dir = await withColours({ "package.json": JSON.stringify({ dependencies: { next: "16", clsx: "^2", "tailwind-merge": "^3" } }) })
    await expect(run("init", "--yes", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(output()).toContain("ERR_SOME_SHADCN_FAILURE")
    expect(output()).toContain("Run this to finish:\n  npx shadcn@latest add @fasla/theme-base")
  })
})

describe("init: where the stylesheet and Tailwind are", () => {
  it("finds a Vite app's src/index.css, with no Tailwind config and no server components", async () => {
    const dir = await project({
      "package.json": JSON.stringify({ devDependencies: { vite: "^8", tailwindcss: "^4.3.3" } }),
      "tsconfig.json": JSON.stringify({ compilerOptions: { paths: { "@/*": ["./src/*"] } } }),
      "src/index.css": `@import "tailwindcss";\n`,
      "src/App.css": ".app {}\n",
    })
    await run("init", "--yes", "--no-install", "--cwd", dir)
    const config = await fs.readJson(path.join(dir, "components.json"))
    expect(config.tailwind).toMatchObject({ css: "src/index.css", config: "" })
    expect(config.rsc).toBe(false)
  })

  it("names the Tailwind 3 config file a Next.js app has", async () => {
    const dir = await nextApp({
      "package.json": JSON.stringify({ dependencies: { next: "14" }, devDependencies: { tailwindcss: "^3.4.1" } }),
      "tailwind.config.js": "module.exports = {}\n",
      "app/globals.css": "@tailwind base;\n@tailwind components;\n@tailwind utilities;\n",
    })
    await run("init", "--yes", "--no-install", "--cwd", dir)
    const config = await fs.readJson(path.join(dir, "components.json"))
    expect(config.tailwind).toMatchObject({ css: "app/globals.css", config: "tailwind.config.js" })
    expect(config.rsc).toBe(true)
  })
})

describe("add: dependencies", () => {
  it("follows a dependency under ui.smicolon.com, where older registries' dependencies point", async () => {
    const dir = await nextApp({
      "components.json": JSON.stringify({ aliases: { components: "@/components", utils: "@/lib/utils" }, registries: { "@fasla": "x/{name}" } }),
    })
    await run("add", "chip", "--yes", "--cwd", dir)
    // Only chip was asked for, so badge is there because its dependency was followed.
    expect(await fs.pathExists(path.join(dir, "components/ui/badge.tsx"))).toBe(true)
    expect(await fs.pathExists(path.join(dir, "components/ui/chip.tsx"))).toBe(true)
  })
})

describe("add: templates", () => {
  it("writes a template's file to components/templates/, as its target says, and its imports stay as written", async () => {
    const dir = await nextApp({
      "components.json": JSON.stringify({ aliases: { components: "@/components", utils: "@/lib/utils" } }),
    })
    const log = vi.spyOn(console, "log").mockImplementation(() => {})
    await run("add", "tiny-template", "--yes", "--no-install", "--cwd", dir)
    const printed = log.mock.calls.map((c) => c.join(" ")).join("\n")
    log.mockRestore()
    const file = path.join(dir, "components/templates/tiny-template.tsx")
    expect(await fs.pathExists(file)).toBe(true)
    expect(await fs.pathExists(path.join(dir, "components/blocks/tiny-template.tsx"))).toBe(false)
    expect(await fs.readFile(file, "utf8")).toContain(`from "../blocks/dark-block"`)
    expect(printed).toContain(`from "@/components/templates/tiny-template"`)
  })
})

describe("add: theme items a component depends on", () => {
  const app = () =>
    nextApp({ "components.json": JSON.stringify({ aliases: { components: "@/components", utils: "@/lib/utils" } }) })

  it("installs theme-inverse with the shadcn CLI, by URL, and writes the block", async () => {
    const dir = await app()
    await run("add", "dark-block", "--yes", "--cwd", dir)
    expect(await fs.pathExists(path.join(dir, "components/blocks/dark-block.tsx"))).toBe(true)
    expect(themeItemsApplied).toEqual([{ cwd: dir, urls: ["https://fasla.smicolon.com/r/theme-inverse.json"] }])
    expect(output()).not.toContain("install separately")
  })

  it("prints the command under --no-install", async () => {
    const dir = await app()
    await run("add", "dark-block", "--yes", "--no-install", "--cwd", dir)
    expect(themeItemsApplied).toEqual([])
    expect(output()).toContain("npx shadcn@latest add https://fasla.smicolon.com/r/theme-inverse.json")
  })

  it("keeps the block, says what to run, and exits with an error when the install fails", async () => {
    themeFails = true
    const dir = await app()
    await expect(run("add", "dark-block", "--yes", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(await fs.pathExists(path.join(dir, "components/blocks/dark-block.tsx"))).toBe(true)
    expect(output()).toContain("Run this to finish:\n  npx shadcn@latest add https://fasla.smicolon.com/r/theme-inverse.json")
  })

  it("treats only its own theme items as theme items, and reports any other unknown URL under the registry", async () => {
    // The warning comes from add's spinner, which writes to stderr.
    const stderr: string[] = []
    vi.spyOn(process.stderr, "write").mockImplementation(((chunk: string | Uint8Array) => {
      stderr.push(String(chunk))
      return true
    }) as typeof process.stderr.write)
    const dir = await app()
    await run("add", "ghost-block", "--yes", "--cwd", dir)
    expect(themeItemsApplied).toEqual([])
    expect(await fs.pathExists(path.join(dir, "components/ui/badge.tsx"))).toBe(true)
    expect(stderr.join("").replace(/\x1b\[[0-9;]*m/g, "")).toContain(
      "Not resolvable from this registry, install separately: https://fasla.smicolon.com/r/ghost.json"
    )
  })

  it("installs nothing for a component that doesn't need it", async () => {
    const dir = await app()
    await run("add", "badge", "--yes", "--cwd", dir)
    expect(themeItemsApplied).toEqual([])
  })
})

describe("add: files of the same name from another library", () => {
  const shadcnButton = `import { Slot } from "@radix-ui/react-slot"\nexport function Button() { return null }\n`
  const withShadcnButton = () =>
    nextApp({
      "components.json": JSON.stringify({ aliases: { components: "@/components", utils: "@/lib/utils" }, registries: { "@fasla": "x/{name}" } }),
      "components/ui/button.tsx": shadcnButton,
    })

  it("asks before replacing one, yes by default, and replaces it", async () => {
    const dir = await withShadcnButton()
    await run("add", "button", "--cwd", dir)
    const replace = prompted.find((q) => q.name === "replaceIt")!
    expect(replace.message).toBe("button.tsx exists and isn't Fasla's. Replace it?")
    expect(asked.find((q) => q.name === "replaceIt")!.initial).toBe(true)
    expect(await fs.readFile(path.join(dir, "components/ui/button.tsx"), "utf8")).toContain("From Fasla UI (@fasla/button)")
  })

  it("keeps it when the answer is no", async () => {
    const dir = await withShadcnButton()
    overrides.replaceIt = false
    await run("add", "button", "--cwd", dir)
    expect(await fs.readFile(path.join(dir, "components/ui/button.tsx"), "utf8")).toBe(shadcnButton)
    expect(output()).toContain("Kept components/ui/button.tsx: not Fasla's, so not replaced.")
  })

  it("never replaces one under --yes, and prints the -o command that would", async () => {
    const dir = await withShadcnButton()
    await run("add", "button", "badge", "--yes", "--cwd", dir)
    expect(await fs.readFile(path.join(dir, "components/ui/button.tsx"), "utf8")).toBe(shadcnButton)
    expect(await fs.pathExists(path.join(dir, "components/ui/badge.tsx"))).toBe(true)
    expect(output()).toContain("To replace it with Fasla's: npx @smicolon/fasla-ui@latest add button -o")
    expect(asked.map((q) => q.name)).not.toContain("replaceIt")
    // badge was written, button wasn't: the summary says so, and why.
    expect(output()).toContain("Added 1 of 2 component(s).\nNot added:\n  button: button.tsx is already there")
    expect(output()).toContain('import { ... } from "@/components/ui/badge"')
    expect(output()).not.toContain('from "@/components/ui/button"')
  })

  it("doesn't say it added a component whose only file it kept under --yes", async () => {
    const dir = await withShadcnButton()
    await run("add", "button", "--yes", "--cwd", dir)
    expect(output()).toContain("Added nothing.\nNot added:\n  button: button.tsx is already there")
    expect(output()).not.toContain("Components added successfully!")
    expect(output()).not.toContain("Import them in your code:")
  })

  it("without a terminal and without names, stops and says how to name them, instead of drawing the picker to a pipe", async () => {
    interactive = false
    const dir = await nextApp({
      "components.json": JSON.stringify({ aliases: { components: "@/components", utils: "@/lib/utils" }, registries: { "@fasla": "x/{name}" } }),
    })
    const before = await tree(dir)
    await expect(run("add", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(output()).toContain("Error: add asks which components to add, and stdin is not a terminal")
    expect(output()).toContain("npx @smicolon/fasla-ui@latest add button card --yes")
    expect(output()).toContain("Or add every component: npx @smicolon/fasla-ui@latest add --all --yes")
    expect(prompted.map((q) => q.name)).not.toContain("selected")
    expect(await tree(dir)).toEqual(before)
  })

  it("without a terminal, every add command the no-name error suggests runs as printed", async () => {
    interactive = false
    const config = { aliases: { components: "@/components", utils: "@/lib/utils" }, registries: { "@fasla": "x/{name}" } }
    const dir = await nextApp({ "components.json": JSON.stringify(config) })
    await expect(run("add", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    const suggested = [...output().matchAll(/npx @smicolon\/fasla-ui@latest (add[^\n,]*)/g)].map((m) => m[1]!.trim())
    expect(suggested).toEqual(["add button card --yes", "add --all --yes"])
    // --all alone still stops for confirmation: the reason the suggestion carries --yes.
    await expect(run("add", "--all", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    for (const command of suggested) {
      const fresh = await nextApp({ "components.json": JSON.stringify(config) })
      await run(...command.split(" "), "--cwd", fresh)
      expect(await fs.pathExists(path.join(fresh, "components/ui/button.tsx")), command).toBe(true)
    }
  })

  it("labels an effect as an effect in the picker, not by its registry type", async () => {
    const dir = await nextApp({
      "components.json": JSON.stringify({ aliases: { components: "@/components", utils: "@/lib/utils" }, registries: { "@fasla": "x/{name}" } }),
    })
    await expect(run("add", "--cwd", dir)).rejects.toThrow("process.exit(0)")
    const titles = prompted.find((q) => q.name === "selected")!.choices!.map((c) => (c as { title: string }).title.replace(/\x1b\[[0-9;]*m/g, ""))
    expect(titles).toContain("shine (effect)")
    expect(titles).toContain("button (ui)")
  })

  it("asks to add the components by name, and says the ones they use come too, rather than a count too low", async () => {
    const dir = await nextApp({
      "components.json": JSON.stringify({ aliases: { components: "@/components", utils: "@/lib/utils" }, registries: { "@fasla": "x/{name}" } }),
    })
    await run("add", "chip", "--cwd", dir)
    expect(prompted.find((q) => q.name === "confirm")!.message).toBe("Add chip, and the components it uses?")
    // chip brought badge with it.
    expect(await fs.pathExists(path.join(dir, "components/ui/badge.tsx"))).toBe(true)
    prompted.length = 0
    await run("add", "button", "tabs", "--cwd", dir)
    expect(prompted.find((q) => q.name === "confirm")!.message).toBe("Add button and tabs, and the components they use?")
  })

  it("says a component another one uses is already there, without a warning or a Not added list", async () => {
    const dir = await nextApp({
      "components.json": JSON.stringify({ aliases: { components: "@/components", utils: "@/lib/utils" }, registries: { "@fasla": "x/{name}" } }),
    })
    await run("add", "badge", "--yes", "--cwd", dir)
    logs = []
    // The spinner writes to stderr.
    let spinner = ""
    vi.spyOn(process.stderr, "write").mockImplementation(((chunk: string | Uint8Array) => {
      spinner += String(chunk)
      return true
    }) as typeof process.stderr.write)
    await run("add", "chip", "--yes", "--cwd", dir)
    const text = output() + spinner.replace(/\x1b\[[0-9;]*[A-Za-z]/g, "")
    expect(text).toContain("badge: badge.tsx is already there")
    expect(text).toContain("Added 1 component(s) (badge already there)")
    expect(text).not.toContain("already exists, skipping")
    expect(text).not.toContain("Not added:")
    expect(text).toContain("Components added successfully!")
  })

  it("still warns about a component that was asked for and is already there", async () => {
    const dir = await nextApp({
      "components.json": JSON.stringify({ aliases: { components: "@/components", utils: "@/lib/utils" }, registries: { "@fasla": "x/{name}" } }),
    })
    await run("add", "badge", "--yes", "--cwd", dir)
    logs = []
    await run("add", "badge", "--yes", "--cwd", dir)
    expect(output()).toContain("Added nothing.\nNot added:\n  badge: badge.tsx is already there")
  })

  it("names the real reason a component wrote nothing: no files, or no content", async () => {
    const dir = await withShadcnButton()
    await run("add", "hollow", "blank", "badge", "--yes", "--cwd", dir)
    const text = output()
    expect(text).toContain("Added 1 of 3 component(s).")
    expect(text).toContain("  hollow: the registry has no files for it")
    expect(text).toContain("  blank: the registry has no content for registry/ui/blank/blank.tsx")
    // Neither is blamed on a file that is already there.
    expect(text).not.toMatch(/(hollow|blank): .*already there/)
  })

  it("reads nothing through a folder that is a symlink out of the project", async () => {
    const dir = await nextApp({
      "components.json": JSON.stringify({ aliases: { components: "@/components", utils: "@/lib/utils" }, registries: { "@fasla": "x/{name}" } }),
    })
    const outside = await project({ "button.tsx": "SECRET outside the project\n" })
    await fs.ensureDir(path.join(dir, "components"))
    await fs.symlink(outside, path.join(dir, "components/ui"))
    const reads = vi.spyOn(fs, "readFile")

    await expect(run("add", "button", "--yes", "--cwd", dir)).rejects.toThrow("process.exit(1)")
    expect(output()).toContain("Nothing was written.")
    const touched = reads.mock.calls.map((call) => String(call[0])).filter((file) => file.startsWith(outside) || file.includes("components/ui/button.tsx"))
    expect(touched).toEqual([])
    expect(await fs.readFile(path.join(outside, "button.tsx"), "utf8")).toBe("SECRET outside the project\n")
  })

  it("replaces it with -o, without asking", async () => {
    const dir = await withShadcnButton()
    await run("add", "button", "-o", "--yes", "--cwd", dir)
    expect(await fs.readFile(path.join(dir, "components/ui/button.tsx"), "utf8")).toContain("From Fasla UI (@fasla/button)")
  })

  it("doesn't ask about a Fasla file, edited or not, which keeps the -o rule", async () => {
    const dir = await withShadcnButton()
    const edited = `// From Fasla UI (@fasla/button): https://ui.smicolon.com\n// my edit\n`
    await fs.writeFile(path.join(dir, "components/ui/button.tsx"), edited)
    await run("add", "button", "--cwd", dir)
    expect(asked.map((q) => q.name)).not.toContain("replaceIt")
    expect(await fs.readFile(path.join(dir, "components/ui/button.tsx"), "utf8")).toBe(edited)
  })
})
