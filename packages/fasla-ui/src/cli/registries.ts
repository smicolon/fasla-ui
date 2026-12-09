/**
 * The registries `add` can read besides the free one: the `registries` entries
 * of the user's components.json, as the shadcn CLI reads them. Only `@fasla`
 * (built in) and `@fasla-pro` (token-gated) are installed from; any other
 * namespace is left to the shadcn CLI.
 *
 * Nothing here prints, logs or writes the token. Messages are built from fixed
 * text and the registry's error code; text a server sends back is never
 * printed, so a server that echoes the token can't leak it.
 */
import fs from "fs-extra"
import path from "path"
import type { RegistryItem } from "./registry.js"

export const FREE_NAMESPACE = "@fasla"
export const PRO_NAMESPACE = "@fasla-pro"

/** What the Pro install page tells buyers to add to components.json. */
export const PRO_ENTRY_EXAMPLE = `"@fasla-pro": {
  "url": "https://fasla-pro.smicolon.com/r/{name}.json",
  "headers": { "Authorization": "Bearer \${FASLA_PRO_TOKEN}" }
}`

/** A registry entry with its `${VARS}` expanded, ready to fetch from. */
export interface RegistrySource {
  namespace: string
  /** Contains `{name}`. */
  urlTemplate: string
  headers: Record<string, string>
}

/** The entry is missing, malformed, or needs something the project lacks. Its message is safe to print. */
export class RegistryConfigError extends Error {}

/** The registry answered with an error. `code` is the registry's own, when it sent one. Its message is safe to print. */
export class RegistryResponseError extends Error {
  constructor(
    message: string,
    readonly code?: string,
    readonly status?: number
  ) {
    super(message)
  }
}

/** `@ns/name` → `{ namespace, name }`; a bare name has no namespace; anything else is undefined. */
export function parseRef(arg: string): { namespace?: string; name: string } | undefined {
  if (!arg.startsWith("@")) return { name: arg }
  const match = /^(@[a-z0-9-]+)\/([a-z0-9-]+)$/.exec(arg)
  return match ? { namespace: match[1]!, name: match[2]! } : undefined
}

// ── Environment ─────────────────────────────────────────────────────────────

/** The files the shadcn CLI reads, in its order: the first to set a variable wins, and the process environment beats them all. */
const ENV_FILES = [".env.local", ".env.development.local", ".env.development", ".env"]

/** A `.env` file's `KEY=value` lines: `export` prefixes, quotes and `#` comments handled; no interpolation. */
export function parseEnvFile(text: string): Record<string, string> {
  const out: Record<string, string> = {}
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim()
    if (!line || line.startsWith("#")) continue
    const eq = line.indexOf("=")
    if (eq === -1) continue
    const key = line.slice(0, eq).replace(/^export\s+/, "").trim()
    if (!/^\w+$/.test(key)) continue
    let value = line.slice(eq + 1).trim()
    const quote = value[0]
    if ((quote === '"' || quote === "'") && value.lastIndexOf(quote) > 0) value = value.slice(1, value.lastIndexOf(quote))
    else value = value.replace(/\s+#.*$/, "")
    out[key] = value
  }
  return out
}

/** The process environment over the project's `.env` files. */
export async function loadEnv(cwd: string, processEnv: NodeJS.ProcessEnv = process.env): Promise<Record<string, string | undefined>> {
  const merged: Record<string, string | undefined> = {}
  for (const file of [...ENV_FILES].reverse()) {
    const text = await fs.readFile(path.join(cwd, file), "utf8").catch(() => undefined)
    if (text !== undefined) Object.assign(merged, parseEnvFile(text))
  }
  for (const [key, value] of Object.entries(processEnv)) if (value !== undefined && value !== "") merged[key] = value
  return merged
}

/** `${NAME}` → its value. The names with no value are returned, not replaced by nothing. */
export function expandVars(text: string, env: Record<string, string | undefined>): { value: string; missing: string[] } {
  const missing: string[] = []
  const value = text.replace(/\$\{(\w+)\}/g, (_, name: string) => {
    const found = env[name]
    if (found === undefined || found === "") {
      if (!missing.includes(name)) missing.push(name)
      return ""
    }
    return found
  })
  return { value, missing }
}

// ── Reading an entry ────────────────────────────────────────────────────────

const LOOPBACK = new Set(["127.0.0.1", "localhost", "[::1]"])

/**
 * The entry for `namespace`, expanded. Throws a `RegistryConfigError` when it
 * is absent or malformed, when a `${VAR}` it needs is unset, or when it would
 * send a header over anything but https (plain http only to this machine).
 */
export async function resolveSource(config: { registries?: unknown } | undefined, namespace: string, cwd: string): Promise<RegistrySource> {
  const registries = config?.registries
  const entry = registries && typeof registries === "object" ? (registries as Record<string, unknown>)[namespace] : undefined
  if (entry === undefined) {
    throw new RegistryConfigError(`${namespace} is not set up in components.json. Add this under "registries":\n${PRO_ENTRY_EXAMPLE}`)
  }
  const url = typeof entry === "string" ? entry : (entry as { url?: unknown } | null)?.url
  if (typeof url !== "string" || !url.includes("{name}")) {
    throw new RegistryConfigError(`The "${namespace}" entry in components.json needs a "url" that contains {name}.`)
  }
  const headersIn = typeof entry === "object" && entry !== null ? (entry as { headers?: unknown }).headers : undefined
  const paramsIn = typeof entry === "object" && entry !== null ? (entry as { params?: unknown }).params : undefined
  const asStrings = (value: unknown): [string, string][] =>
    value && typeof value === "object" ? Object.entries(value as Record<string, unknown>).filter((e): e is [string, string] => typeof e[1] === "string") : []

  const env = await loadEnv(cwd)
  const missing: string[] = []
  const expand = (text: string) => {
    const result = expandVars(text, env)
    for (const name of result.missing) if (!missing.includes(name)) missing.push(name)
    return result.value
  }
  let urlTemplate = expand(url)
  const headers: Record<string, string> = {}
  for (const [key, value] of asStrings(headersIn)) headers[key] = expand(value)
  const params = new URLSearchParams()
  for (const [key, value] of asStrings(paramsIn)) params.set(key, expand(value))
  if (missing.length > 0) {
    throw new RegistryConfigError(
      `Registry "${namespace}" requires the following environment variables: ${missing.join(", ")}. ` +
        `Set ${missing.length === 1 ? "it" : "them"} as ${missing.length === 1 ? "an environment variable" : "environment variables"} (or in .env.local; never commit ${missing.length === 1 ? "it" : "them"}).`
    )
  }
  if (params.size > 0) urlTemplate += `${urlTemplate.includes("?") ? "&" : "?"}${params.toString()}`

  let parsed: URL
  try {
    parsed = new URL(urlTemplate.replace("{name}", "x"))
  } catch {
    throw new RegistryConfigError(`The "${namespace}" url in components.json is not a valid address.`)
  }
  const sendsHeaders = Object.keys(headers).length > 0
  if (parsed.protocol !== "https:" && !(parsed.protocol === "http:" && LOOPBACK.has(parsed.hostname))) {
    throw new RegistryConfigError(
      sendsHeaders
        ? `https_required (400): "${namespace}" must use an https:// address when it sends a token. Nothing was sent.`
        : `The "${namespace}" url in components.json must be an https:// address.`
    )
  }
  return { namespace, urlTemplate, headers }
}

// ── Errors ──────────────────────────────────────────────────────────────────

/**
 * What each registry error means for the person at the terminal, keyed by the
 * registry's error code. The codes and the order are the Pro install page's
 * troubleshooting table.
 */
const MESSAGES: Record<string, string> = {
  missing_token: "missing_token (401): the registry got no token. Set FASLA_PRO_TOKEN as an environment variable (or in .env.local; never commit it), and check the Authorization header in components.json.",
  invalid_token: "invalid_token (401): this token is not valid. Copy it again from your Fasla Pro license page.",
  https_required: "https_required (400): the registry only answers over https. Use an https:// address in components.json; if the token went over http, rotate it.",
  inactive: "inactive (403): this license is not active (refunded, or removed from the team). Check your billing page or write to support.",
  not_found: "not_found (404): the registry has no item with that name.",
  rate_limited: "rate_limited (429): too many requests. Try again in a minute.",
  unavailable: "unavailable (503): the registry is unavailable right now. Try again later.",
}

const BY_STATUS: Record<number, string> = { 400: "https_required", 403: "inactive", 404: "not_found", 429: "rate_limited", 503: "unavailable" }

/** The error for a non-ok answer, from its status and (JSON) body. */
export function responseError(namespace: string, name: string, status: number, body: unknown): RegistryResponseError {
  const sent = body && typeof body === "object" ? (body as { error?: unknown }) : {}
  const code = typeof sent.error === "string" && sent.error in MESSAGES ? sent.error : BY_STATUS[status]
  if (!code) {
    const text = status === 401 ? "the token was refused (401). Check FASLA_PRO_TOKEN: set it as an environment variable (or in .env.local; never commit it)." : `the registry answered ${status}.`
    return new RegistryResponseError(`Could not fetch ${namespace}/${name}: ${text}`, undefined, status)
  }
  return new RegistryResponseError(`${namespace}/${name}: ${MESSAGES[code]}`, code, status)
}

/**
 * Fetches one item from a token-gated registry. The answer is never followed
 * to another address: a redirect would carry the token along.
 */
export async function fetchFromSource(source: RegistrySource, name: string): Promise<RegistryItem> {
  const url = source.urlTemplate.replace("{name}", encodeURIComponent(name))
  let response: Response
  try {
    response = await fetch(url, { headers: source.headers, redirect: "manual" })
  } catch (error) {
    const cause = (error as { cause?: { code?: string } }).cause?.code
    throw new RegistryResponseError(`Could not reach ${source.namespace}${cause ? ` (${cause})` : ""}. Check your connection.`)
  }
  if (response.status >= 300 && response.status < 400) {
    throw new RegistryResponseError(`${source.namespace} answered with a redirect, which is not followed because the request carries a token. Check the url in components.json.`, undefined, response.status)
  }
  if (!response.ok) {
    const body = await response.json().catch(() => undefined)
    throw responseError(source.namespace, name, response.status, body)
  }
  try {
    return (await response.json()) as RegistryItem
  } catch {
    throw new RegistryResponseError(`${source.namespace}/${name}: the registry's answer was not valid JSON.`)
  }
}

// ── Where an item is referred to from ───────────────────────────────────────

/** The part of a template before `{name}` and the part after it. */
function templateParts(urlTemplate: string): [string, string] {
  const [before = "", after = ""] = urlTemplate.split("{name}")
  return [before, after]
}

/**
 * The id `add` uses for a `registryDependencies` entry, or undefined when it
 * isn't an item of one of ours: `@fasla-pro/x` for Pro; for the free registry
 * the bare name, as before. Accepts `@ns/x` and a URL under the registry's own
 * address; the free registry's URLs are handled by the caller.
 */
export function namespacedDependency(dep: string, pro: RegistrySource | undefined): string | undefined {
  const ref = dep.startsWith("@") ? parseRef(dep) : undefined
  if (ref?.namespace === FREE_NAMESPACE) return ref.name
  if (ref?.namespace === PRO_NAMESPACE) return pro ? `${PRO_NAMESPACE}/${ref.name}` : undefined
  if (pro && /^https?:\/\//.test(dep)) {
    const [before, after] = templateParts(pro.urlTemplate.split("?")[0] ?? "")
    if (dep.startsWith(before) && dep.endsWith(after || ".json")) {
      const name = dep.slice(before.length, dep.length - (after || ".json").length)
      if (/^[a-z0-9-]+$/.test(name)) return `${PRO_NAMESPACE}/${name}`
    }
  }
  return undefined
}

// ── registry:file targets ───────────────────────────────────────────────────

/**
 * Where a `registry:file` lands, from its own `target`: `~/x` at the project
 * root as the shadcn CLI does, any other relative path from the root too.
 * Returns the path relative to the project root, or throws when the item has
 * no target or the target would leave the project.
 */
export function fileTargetPath(target: string | undefined, itemName: string): string {
  if (!target) throw new RegistryConfigError(`${itemName}: a registry:file item must say where it goes (a "target"), and this one doesn't. Nothing was written.`)
  const raw = target.replace(/\\/g, "/").replace(/^~\//, "")
  const clean = path.posix.normalize(raw)
  if (raw.startsWith("/") || /^[a-zA-Z]:/.test(raw) || clean === ".." || clean.startsWith("../") || clean === "." || clean.endsWith("/")) {
    throw new RegistryConfigError(`${itemName}: the target "${target}" is not a path inside the project. Nothing was written.`)
  }
  return clean
}
