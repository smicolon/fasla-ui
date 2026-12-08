import { afterEach, describe, expect, it } from "vitest"
import fs from "fs-extra"
import os from "os"
import path from "path"
import {
  RegistryConfigError,
  expandVars,
  fileTargetPath,
  loadEnv,
  namespacedDependency,
  parseEnvFile,
  parseRef,
  resolveSource,
  responseError,
  type RegistrySource,
} from "./registries"
import { resolveWithDependencies } from "./resolve"

// A made-up token: nothing here talks to the real registry.
const TOKEN = "test-token-0123456789"
const dirs: string[] = []
afterEach(async () => {
  await Promise.all(dirs.splice(0).map((dir) => fs.remove(dir)))
})
async function project(files: Record<string, string> = {}) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "fasla-reg-"))
  dirs.push(dir)
  for (const [name, text] of Object.entries(files)) await fs.writeFile(path.join(dir, name), text)
  return dir
}
const entry = (extra: object = {}) => ({
  registries: { "@fasla-pro": { url: "https://registry.example.test/r/{name}.json", headers: { Authorization: "Bearer ${FASLA_PRO_TOKEN}" }, ...extra } },
})

describe("parseRef", () => {
  it("reads a bare name, a namespaced name, and refuses anything else", () => {
    expect(parseRef("button")).toEqual({ name: "button" })
    expect(parseRef("@fasla-pro/agent-guide")).toEqual({ namespace: "@fasla-pro", name: "agent-guide" })
    expect(parseRef("@fasla/button")).toEqual({ namespace: "@fasla", name: "button" })
    expect(parseRef("@fasla-pro/")).toBeUndefined()
    expect(parseRef("@fasla-pro/../x")).toBeUndefined()
  })
})

describe("environment", () => {
  it("parses KEY=value lines, quotes, export and comments", () => {
    expect(parseEnvFile(`# c\nA=1\nexport B="two words"\nC='x'\nD=val # note\n\nbad line\n`)).toEqual({ A: "1", B: "two words", C: "x", D: "val" })
  })

  it("expands ${VAR} and reports the ones with no value", () => {
    expect(expandVars("Bearer ${A} ${B}", { A: "x" })).toMatchObject({ value: "Bearer x ", missing: ["B"] })
    expect(expandVars("${A}", { A: "" }).missing).toEqual(["A"])
  })

  it("reads the process environment over .env.local over .env, as the shadcn CLI does", async () => {
    const dir = await project({ ".env": "K=from-env\nONLY_ENV=e\n", ".env.local": "K=from-local\nONLY_LOCAL=l\n", ".env.development": "D=dev\n" })
    const env = await loadEnv(dir, { K: "from-process" })
    expect(env.K).toBe("from-process")
    expect(env).toMatchObject({ ONLY_ENV: "e", ONLY_LOCAL: "l", D: "dev" })
    expect((await loadEnv(dir, {})).K).toBe("from-local")
  })
})

describe("resolveSource", () => {
  it("expands the token from the environment file and keeps it out of the template", async () => {
    const dir = await project({ ".env.local": `FASLA_PRO_TOKEN=${TOKEN}\n` })
    const source = await resolveSource(entry(), "@fasla-pro", dir)
    expect(source.headers.Authorization).toBe(`Bearer ${TOKEN}`)
    expect(source.urlTemplate).toBe("https://registry.example.test/r/{name}.json")
  })

  it("names the missing variable, without printing anything else", async () => {
    const dir = await project()
    const error = await resolveSource(entry(), "@fasla-pro", dir).catch((e) => e)
    expect(error).toBeInstanceOf(RegistryConfigError)
    expect(error.message).toContain("requires the following environment variables: FASLA_PRO_TOKEN")
    expect(error.message).toContain("Set it as an environment variable (or in .env.local; never commit it).")
  })

  it("says how to add an entry that is not there, and reads a bare-string entry", async () => {
    const dir = await project()
    await expect(resolveSource({ registries: {} }, "@fasla-pro", dir)).rejects.toThrow(/not set up in components.json/)
    const plain = await resolveSource({ registries: { "@fasla-pro": "https://a.example.test/{name}.json" } }, "@fasla-pro", dir)
    expect(plain.headers).toEqual({})
  })

  it("refuses an entry whose url has no {name}", async () => {
    await expect(resolveSource({ registries: { "@fasla-pro": { url: "https://a.example.test/r.json" } } }, "@fasla-pro", await project())).rejects.toThrow(/\{name\}/)
  })

  it("refuses plain http with a token, except to this machine", async () => {
    const dir = await project({ ".env": `FASLA_PRO_TOKEN=${TOKEN}\n` })
    const http = (host: string) => entry({ url: `http://${host}/r/{name}.json` })
    for (const host of ["registry.example.test", "127.0.0.2:1", "localhost.example.test"]) {
      const error = await resolveSource(http(host), "@fasla-pro", dir).catch((e) => e)
      expect(error.message).toContain("https_required (400)")
      expect(error.message).not.toContain(TOKEN)
    }
    for (const host of ["127.0.0.1:8787", "localhost:8787"]) {
      await expect(resolveSource(http(host), "@fasla-pro", dir)).resolves.toMatchObject({ namespace: "@fasla-pro" })
    }
  })

  it("adds params to the url", async () => {
    const dir = await project({ ".env": `FASLA_PRO_TOKEN=${TOKEN}\n` })
    const source = await resolveSource(entry({ params: { v: "2" } }), "@fasla-pro", dir)
    expect(source.urlTemplate).toBe("https://registry.example.test/r/{name}.json?v=2")
  })
})

describe("registry errors", () => {
  const codes: [string, number][] = [
    ["missing_token", 401],
    ["invalid_token", 401],
    ["https_required", 400],
    ["inactive", 403],
    ["not_found", 404],
    ["rate_limited", 429],
    ["unavailable", 503],
  ]
  it.each(codes)("%s (%i) has its own message, named by its code", (code, status) => {
    const error = responseError("@fasla-pro", "x", status, { error: code, message: "from the server" })
    expect(error.code).toBe(code)
    expect(error.message).toContain(`${code} (${status})`)
  })

  it("falls back on the status when the body has no code", () => {
    expect(responseError("@fasla-pro", "x", 403, undefined).code).toBe("inactive")
    expect(responseError("@fasla-pro", "x", 429, "nope").code).toBe("rate_limited")
    expect(responseError("@fasla-pro", "x", 401, undefined).message).toContain("401")
    expect(responseError("@fasla-pro", "x", 500, undefined).message).toContain("500")
  })

  it("never prints what the server says, so a server that echoes the token can't leak it", () => {
    const error = responseError("@fasla-pro", "x", 401, { error: "invalid_token", message: `bad ${TOKEN}` })
    expect(error.message).not.toContain(TOKEN)
    expect(error.message).not.toContain("bad")
  })
})

describe("dependencies across the two registries", () => {
  const pro: RegistrySource = { namespace: "@fasla-pro", urlTemplate: "https://registry.example.test/r/{name}.json", headers: {} }

  it("tells a free dependency from a Pro one", () => {
    expect(namespacedDependency("@fasla/agent-guide", pro)).toBe("agent-guide")
    expect(namespacedDependency("@fasla-pro/agent-guide", pro)).toBe("@fasla-pro/agent-guide")
    expect(namespacedDependency("https://registry.example.test/r/other.json", pro)).toBe("@fasla-pro/other")
    expect(namespacedDependency("https://elsewhere.example.test/r/other.json", pro)).toBeUndefined()
    expect(namespacedDependency("@fasla-pro/agent-guide", undefined)).toBeUndefined()
  })

  it("installs the free item first when a Pro item of the same name depends on it", async () => {
    const items: Record<string, { name: string; type: string; registryDependencies?: string[] }> = {
      "agent-guide": { name: "agent-guide", type: "registry:file" },
      "@fasla-pro/agent-guide": { name: "@fasla-pro/agent-guide", type: "registry:file", registryDependencies: ["@fasla/agent-guide"] },
    }
    const resolved = await resolveWithDependencies(
      ["@fasla-pro/agent-guide"],
      (dep) => namespacedDependency(dep, pro),
      async (id) => items[id]!
    )
    expect(resolved.items.map((i) => i.name)).toEqual(["agent-guide", "@fasla-pro/agent-guide"])
    expect(resolved.added).toEqual(["agent-guide"])
    expect(resolved.neededBy["agent-guide"]).toEqual(["@fasla-pro/agent-guide"])
  })
})

describe("registry:file targets", () => {
  it("puts ~/ at the project root and keeps the folders", () => {
    expect(fileTargetPath("~/agent-guide/x.md", "i")).toBe("agent-guide/x.md")
    expect(fileTargetPath("agent-guide/x.md", "i")).toBe("agent-guide/x.md")
    expect(fileTargetPath("~/a/./b.md", "i")).toBe("a/b.md")
  })

  it.each(["", "~/../evil.md", "../evil.md", "/etc/passwd", "C:/x.md", "~/a/../../b.md", "~/", "~/dir/"])("refuses %j", (target) => {
    expect(() => fileTargetPath(target, "item")).toThrow(RegistryConfigError)
  })
})
