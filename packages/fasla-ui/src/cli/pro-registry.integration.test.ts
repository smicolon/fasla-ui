/**
 * `add` against a token-gated registry, as a buyer runs it: the built bundle as
 * a child process, a fixture project, and two registries served from this
 * machine by one stub (a free one, and a Pro one that checks a bearer token).
 * The token is made up; nothing here reaches the real registries, and plain
 * http is allowed only because the stub is on 127.0.0.1.
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest"
import { spawn } from "child_process"
import fs from "fs-extra"
import http from "http"
import type { AddressInfo } from "net"
import os from "os"
import path from "path"
import { build } from "tsup"
import { fileURLToPath } from "url"

const TOKEN = "test-token-0123456789"

const file = (target: string, content: string, type = "registry:file") => ({ path: `registry/${target}`, type, target, content })
const FREE: Record<string, object> = {
  badge: { name: "badge", type: "registry:ui", files: [{ path: "registry/ui/badge/badge.tsx", type: "registry:ui", target: "", content: `// From Fasla UI (@fasla/badge): https://fasla.smicolon.com\nexport const Badge = () => null\n` }] },
  "agent-guide": { name: "agent-guide", type: "registry:file", files: [file("~/agent-guide/README.md", "# free guide\n")] },
}
// Pro items are served by name from the stub; the free badge and agent-guide are named by URL and by @fasla/ below.
const PRO: Record<string, object> = {
  "agent-guide": { name: "agent-guide", type: "registry:file", registryDependencies: ["@fasla/agent-guide"], files: [file("~/agent-guide/pro.md", "# pro guide\n"), file("~/agent-guide/rules/a.md", "# rule\n")] },
  "hero-zz-test": {
    name: "hero-zz-test",
    type: "registry:block",
    registryDependencies: ["__FREE__/badge.json"],
    files: [file("components/blocks/hero-zz-test.tsx", `import { Badge } from "@/components/ui/badge"\nexport const Hero = () => Badge()\n`, "registry:block")],
  },
  "zz-escape": { name: "zz-escape", type: "registry:file", files: [file("~/../evil.md", "x")] },
  "zz-notarget": { name: "zz-notarget", type: "registry:file", files: [{ path: "registry/x", type: "registry:file", target: "", content: "x" }] },
}
/** Names that make the stub answer with one of the registry's errors, once the token is right. */
const ERRORS: Record<string, [number, string]> = {
  "zz-https": [400, "https_required"],
  "zz-inactive": [403, "inactive"],
  "zz-rate": [429, "rate_limited"],
  "zz-down": [503, "unavailable"],
}

let pkgDir: string
let bundleDir: string
let server: http.Server
let base: string
const requests: { url: string; authorization?: string }[] = []
const fixtures: string[] = []

beforeAll(async () => {
  pkgDir = await fs.mkdtemp(path.join(os.tmpdir(), "fasla-bundle-pro-"))
  bundleDir = path.join(pkgDir, "dist/cli")
  await fs.ensureDir(bundleDir)
  await fs.writeJson(path.join(pkgDir, "package.json"), { name: "@smicolon/fasla-ui", version: "0.0.0-test" })
  const root = fileURLToPath(new URL("../..", import.meta.url))
  await build({
    config: false,
    silent: true,
    entry: { index: path.join(root, "src/cli/index.ts") },
    outDir: bundleDir,
    format: ["esm"],
    platform: "node",
    target: "node18",
    noExternal: [/.*/],
    shims: true,
    splitting: false,
    banner: { js: 'import { createRequire as __r } from "node:module"\nconst require = __r(import.meta.url)' },
  })
  server = http.createServer((req, res) => {
    const url = req.url ?? ""
    requests.push({ url, authorization: req.headers.authorization })
    const send = (status: number, body: object, headers: Record<string, string> = {}) => {
      res.writeHead(status, { "content-type": "application/json", ...headers })
      res.end(JSON.stringify(body))
    }
    const name = url.replace(/^\/(free|pro)\//, "").replace(/\.json$/, "")
    if (url.startsWith("/free/")) {
      if (name === "registry") return send(200, { name: "fasla", homepage: "", items: Object.values(FREE).map(({ files, ...item }: any) => item) })
      return FREE[name] ? send(200, FREE[name]) : send(404, {})
    }
    if (!url.startsWith("/pro/")) return send(404, {})
    if (name === "zz-redirect") return send(302, {}, { location: `${base}/elsewhere/${name}.json` })
    if (!req.headers.authorization) return send(401, { error: "missing_token", message: "Add your token." })
    // The server wrongly echoes what it was sent: the CLI must not print it.
    if (req.headers.authorization !== `Bearer ${TOKEN}`) return send(401, { error: "invalid_token", message: `Not valid: ${req.headers.authorization}` })
    if (ERRORS[name]) return send(ERRORS[name]![0], { error: ERRORS[name]![1], message: "from the registry" })
    const item = PRO[name]
    if (!item) return send(404, { error: "not_found", message: `No item "${name}".` })
    send(200, JSON.parse(JSON.stringify(item).replace("__FREE__", `${base}/free`)))
  })
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve))
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
}, 60_000)

afterAll(async () => {
  await new Promise((resolve) => server?.close(resolve))
  await fs.remove(pkgDir)
  await Promise.all(fixtures.map((dir) => fs.remove(dir)))
})

const proEntry = (url = `${base}/pro/{name}.json`, headers: object | false = { Authorization: "Bearer ${FASLA_PRO_TOKEN}" }) => ({ url, ...(headers ? { headers } : {}) })

/** A create-next-app project with a components.json that has the Pro entry the install page gives. */
async function fixture(registries: Record<string, unknown> | null = { "@fasla-pro": proEntry() }, env?: string) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "fasla-pro-int-"))
  fixtures.push(dir)
  const files: Record<string, string> = {
    "package.json": JSON.stringify({ dependencies: { next: "16.4.5", react: "19.3.0" }, devDependencies: { tailwindcss: "^4" } }),
    "tsconfig.json": JSON.stringify({ compilerOptions: { paths: { "@/*": ["./src/*"] } } }),
    "src/app/globals.css": '@import "tailwindcss";\n',
    "components.json": JSON.stringify({
      style: "new-york",
      rsc: true,
      tsx: true,
      tailwind: { config: "", css: "src/app/globals.css", baseColor: "slate", cssVariables: true },
      aliases: { components: "@/components", utils: "@/lib/utils", ui: "@/components/ui", lib: "@/lib", hooks: "@/hooks" },
      ...(registries ? { registries } : {}),
    }),
  }
  if (env !== undefined) files[".env.local"] = env
  for (const [name, text] of Object.entries(files)) {
    await fs.ensureDir(path.dirname(path.join(dir, name)))
    await fs.writeFile(path.join(dir, name), text)
  }
  return dir
}

function cli(cwd: string, args: string[], env: Record<string, string> = {}): Promise<{ code: number | null; out: string }> {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [path.join(bundleDir, "index.js"), ...args], {
      cwd,
      env: { ...process.env, FASLA_PRO_TOKEN: "", FASLA_UI_REGISTRY_URL: `${base}/free`, NO_COLOR: "1", FORCE_COLOR: "0", ...env },
      stdio: ["ignore", "pipe", "pipe"],
    })
    let out = ""
    child.stdout.on("data", (chunk) => (out += chunk))
    child.stderr.on("data", (chunk) => (out += chunk))
    const timer = setTimeout(() => {
      child.kill()
      reject(new Error(`hung: ${args.join(" ")}\n${out}`))
    }, 20_000)
    child.on("close", (code) => {
      clearTimeout(timer)
      resolve({ code, out })
    })
  })
}
const add = (cwd: string, names: string[], env: Record<string, string> = { FASLA_PRO_TOKEN: TOKEN }) => cli(cwd, ["add", ...names, "--yes", "--no-install"], env)

/** Every file under the project, to prove the token was written to none of them. */
async function allText(dir: string): Promise<string> {
  const names = (await fs.readdir(dir, { recursive: true })) as string[]
  let text = ""
  for (const name of names) {
    const full = path.join(dir, name)
    if ((await fs.stat(full)).isFile()) text += `\n${name}\n${await fs.readFile(full, "utf8")}`
  }
  return text
}
const exists = (dir: string, rel: string) => fs.pathExists(path.join(dir, rel))

describe("add @fasla-pro/<name>", () => {
  it("sends the token to the Pro registry only, installs the item and the free item it needs", async () => {
    const dir = await fixture()
    requests.length = 0
    const { code, out } = await add(dir, ["@fasla-pro/hero-zz-test"])
    expect(code).toBe(0)
    expect(await exists(dir, "src/components/blocks/hero-zz-test.tsx")).toBe(true)
    expect(await exists(dir, "src/components/ui/badge.tsx")).toBe(true)
    expect(out).toContain("Also adding badge, which @fasla-pro/hero-zz-test needs")
    const proCalls = requests.filter((r) => r.url.startsWith("/pro/"))
    expect(proCalls.length).toBeGreaterThan(0)
    expect(proCalls.every((r) => r.authorization === `Bearer ${TOKEN}`)).toBe(true)
    expect(requests.filter((r) => r.url.startsWith("/free/")).every((r) => r.authorization === undefined)).toBe(true)
    // Never printed, never written; components.json keeps the variable, not its value.
    expect(out).not.toContain(TOKEN)
    expect(await allText(dir)).not.toContain(TOKEN)
    expect((await fs.readJson(path.join(dir, "components.json"))).registries["@fasla-pro"].headers.Authorization).toBe("Bearer ${FASLA_PRO_TOKEN}")
  }, 60_000)

  it("reads the token from .env.local, and the process environment wins over it", async () => {
    const dir = await fixture(undefined, "FASLA_PRO_TOKEN=wrong-token-from-the-file\n")
    expect((await add(dir, ["@fasla-pro/hero-zz-test"], { FASLA_PRO_TOKEN: TOKEN })).code).toBe(0)
    const fromFile = await fixture(undefined, `FASLA_PRO_TOKEN=${TOKEN}\n`)
    const { code, out } = await add(fromFile, ["@fasla-pro/hero-zz-test"], {})
    expect(code).toBe(0)
    expect(out).not.toContain(TOKEN)
  }, 60_000)

  it("resolves a bare Pro name through @fasla-pro when the entry exists", async () => {
    const dir = await fixture()
    const { code } = await add(dir, ["hero-zz-test"])
    expect(code).toBe(0)
    expect(await exists(dir, "src/components/blocks/hero-zz-test.tsx")).toBe(true)
  }, 60_000)

  it("keeps today's Pro notice for a bare Pro name when there is no @fasla-pro entry", async () => {
    const dir = await fixture(null)
    requests.length = 0
    const { code, out } = await add(dir, ["hero-zz-test"])
    expect(code).toBe(0)
    expect(out).toContain("hero-zz-test is a Fasla Pro block")
    expect(requests.some((r) => r.url.startsWith("/pro/"))).toBe(false)
  }, 60_000)

  it("points another namespace at the shadcn CLI", async () => {
    const dir = await fixture()
    const { code, out } = await add(dir, ["@acme/card"])
    expect(code).toBe(1)
    expect(out).toContain("npx shadcn@latest add @acme/card")
  }, 60_000)

  it("does not read the Pro entry for a free name, so a missing token costs nothing", async () => {
    const dir = await fixture()
    const { code } = await add(dir, ["badge"], {})
    expect(code).toBe(0)
    expect(await exists(dir, "src/components/ui/badge.tsx")).toBe(true)
  }, 60_000)
})

describe("what each registry error says", () => {
  const fail = async (names: string[], opts: { registries?: Record<string, unknown> | null; env?: Record<string, string> } = {}) => {
    const dir = await fixture(opts.registries)
    const result = await add(dir, names, opts.env)
    expect(result.code).toBe(1)
    expect(result.out).not.toContain(TOKEN)
    expect(await exists(dir, "src")).toBe(true)
    return { ...result, dir }
  }

  it("a missing environment variable", async () => {
    const { out, dir } = await fail(["@fasla-pro/hero-zz-test"], { env: {} })
    expect(out).toContain("requires the following environment variables: FASLA_PRO_TOKEN")
    expect(out).toContain("as an environment variable (or in .env.local; never commit it)")
    expect(out).toContain("Nothing was written.")
    expect(await exists(dir, "src/components")).toBe(false)
  }, 60_000)

  it("missing_token (401): an entry with no Authorization header", async () => {
    const { out } = await fail(["@fasla-pro/hero-zz-test"], { registries: { "@fasla-pro": proEntry(undefined, false) } })
    expect(out).toContain("missing_token (401)")
    expect(out).toContain("Set FASLA_PRO_TOKEN as an environment variable (or in .env.local; never commit it)")
  }, 60_000)

  it("invalid_token (401), and a server that echoes what it was sent", async () => {
    const wrong = "wrong-token-9876543210"
    const { out } = await fail(["@fasla-pro/hero-zz-test"], { env: { FASLA_PRO_TOKEN: wrong } })
    expect(out).toContain("invalid_token (401)")
    expect(out).not.toContain(wrong)
  }, 60_000)

  it("https_required (400): plain http to anywhere but this machine is refused before anything is sent", async () => {
    requests.length = 0
    const { out } = await fail(["@fasla-pro/hero-zz-test"], { registries: { "@fasla-pro": proEntry("http://registry.example.test/r/{name}.json") } })
    expect(out).toContain("https_required (400)")
    expect(requests.some((r) => r.url.startsWith("/pro/"))).toBe(false)
  }, 60_000)

  it.each([
    ["zz-https", "https_required (400)"],
    ["zz-inactive", "inactive (403)"],
    ["hero-zz-nothing", "not_found (404)"],
    ["zz-rate", "rate_limited (429)"],
    ["zz-down", "unavailable (503)"],
  ])("%s answers %s", async (name, message) => {
    const { out } = await fail([`@fasla-pro/${name}`])
    expect(out).toContain(message)
  }, 60_000)

  it("a redirect is not followed with the token", async () => {
    requests.length = 0
    const { out } = await fail(["@fasla-pro/zz-redirect"])
    expect(out).toContain("redirect")
    expect(requests.some((r) => r.url.startsWith("/elsewhere/"))).toBe(false)
  }, 60_000)
})

describe("registry:file items", () => {
  it("the free @fasla/agent-guide lands at its own target, not in components/ui", async () => {
    const dir = await fixture()
    const { code, out } = await add(dir, ["agent-guide"], {})
    expect(code).toBe(0)
    expect(await fs.readFile(path.join(dir, "agent-guide/README.md"), "utf8")).toBe("# free guide\n")
    expect(await exists(dir, "src/components/ui/README.md")).toBe(false)
    expect(await exists(dir, "src/components")).toBe(false)
    expect(out).toContain("agent-guide/README.md")
    expect(out).not.toContain("Import them in your code")
    // Files with no imports don't bring clsx and tailwind-merge along.
    expect(out).not.toContain("Install the packages")
    // @fasla/<name> is the same item.
    const again = await fixture()
    expect((await add(again, ["@fasla/agent-guide"], {})).code).toBe(0)
    expect(await exists(again, "agent-guide/README.md")).toBe(true)
  }, 60_000)

  it("@fasla-pro/agent-guide installs the free one it depends on and its own files, folders kept", async () => {
    const dir = await fixture()
    const { code, out } = await add(dir, ["@fasla-pro/agent-guide"])
    expect(code).toBe(0)
    expect(out).toContain("Also adding agent-guide, which @fasla-pro/agent-guide needs")
    // Both items are listed with the files they wrote.
    expect(out).toContain("agent-guide: agent-guide/README.md")
    expect(out).toContain("@fasla-pro/agent-guide: agent-guide/pro.md, agent-guide/rules/a.md")
    expect(await fs.readFile(path.join(dir, "agent-guide/README.md"), "utf8")).toBe("# free guide\n")
    expect(await fs.readFile(path.join(dir, "agent-guide/pro.md"), "utf8")).toBe("# pro guide\n")
    expect(await fs.readFile(path.join(dir, "agent-guide/rules/a.md"), "utf8")).toBe("# rule\n")
    // Nothing flattened into the components folder.
    expect(await exists(dir, "src/components")).toBe(false)
    expect(await exists(dir, "rules")).toBe(false)
  }, 60_000)

  it("a second run leaves the files alone and says they are already there", async () => {
    const dir = await fixture()
    await add(dir, ["@fasla-pro/agent-guide"])
    await fs.writeFile(path.join(dir, "agent-guide/pro.md"), "# edited\n")
    const { code, out } = await add(dir, ["@fasla-pro/agent-guide"])
    expect(code).toBe(0)
    expect(out).toContain("already")
    expect(await fs.readFile(path.join(dir, "agent-guide/pro.md"), "utf8")).toBe("# edited\n")
  }, 60_000)

  it("refuses a target that leaves the project, or no target, and writes nothing", async () => {
    for (const name of ["zz-escape", "zz-notarget"]) {
      const dir = await fixture()
      const { code, out } = await add(dir, [`@fasla-pro/${name}`])
      expect(code).toBe(1)
      expect(out).toContain("Nothing was written")
      expect(await exists(path.dirname(dir), "evil.md")).toBe(false)
      expect(await exists(dir, "evil.md")).toBe(false)
    }
  }, 60_000)
})
