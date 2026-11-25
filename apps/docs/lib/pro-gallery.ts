/**
 * The Fasla Pro block gallery in the docs' Blocks section: one page per family
 * at /docs/blocks/<family>/, each Type shown live in a frame from the separate
 * preview host. This repository holds the pages and the host's address only;
 * the blocks, their names and their status come from the host's manifest.json.
 *
 * Like the Install blocks page, the gallery is behind the launch-day switch
 * NEXT_PUBLIC_PRO_INSTALL_PAGE (lib/pro-install-page.ts). The preview host is
 * NEXT_PUBLIC_PRO_PREVIEW_URL; while it is empty, every family page shows
 * Coming soon.
 */

/**
 * The families with a page. Stage 1: Navbar only. The Arabic family names
 * wait for approval (pro-audit/PRO-FAMILY-NAMES-AR.md); until then the Arabic
 * pages show the English name.
 */
export const GALLERY_FAMILIES = [{ key: "navbar", name: "Navbar" }] as const

export type GalleryFamily = (typeof GALLERY_FAMILIES)[number]["key"]

/** A family page's route, locale-agnostic like every catalogue path. */
export const galleryPath = (family: string) => `/docs/blocks/${family}/` as const

/**
 * The preview host's origin, or null while it is not set. Read where the
 * variable is written out, so the build inlines it.
 */
export function previewBase(value: string | undefined): string | null {
  const trimmed = (value ?? "").trim().replace(/\/+$/, "")
  if (!trimmed) return null
  try {
    const url = new URL(trimmed)
    return url.protocol === "https:" || url.hostname === "localhost" ? url.origin : null
  } catch {
    return null
  }
}

/** The widths a frame renders at: Figma's three breakpoints. */
export const VIEWPORTS = { desktop: 1440, tablet: 768, phone: 360 } as const
export type Viewport = keyof typeof VIEWPORTS

export type Theme = "light" | "dark"
export type FrameLocale = "en" | "ar"

/** The messages between a preview and this page (same strings as the preview app). */
export const PREVIEW_MESSAGE = {
  height: "fasla-preview:height",
  ready: "fasla-preview:ready",
  theme: "fasla-preview:theme",
} as const

/** One Type's frame address: its family and number, never a registry name. */
export function frameSrc(base: string, locale: FrameLocale, family: string, n: number, theme: Theme): string {
  return `${base}/${locale}/${family}/${n}/?theme=${theme}`
}

/** Where "Get Code" goes: the pricing section of the home page. */
export const getCodeHref = (locale: string) => `/${locale}/#pricing`

/** What the preview host's manifest.json says about one family. */
export type ManifestFamily =
  | { status: "live"; types: { n: number; name: { en: string; ar: string } }[] }
  | { status: "soon" }

/** One family's entry from a manifest, or null when it is missing or malformed. */
export function manifestFamily(manifest: unknown, family: string): ManifestFamily | null {
  const entry = (manifest as { families?: Record<string, unknown> } | null)?.families?.[family] as
    | { status?: unknown; types?: unknown }
    | undefined
  if (!entry) return null
  if (entry.status === "soon") return { status: "soon" }
  if (entry.status !== "live" || !Array.isArray(entry.types)) return null
  const types = entry.types.filter(
    (type): type is { n: number; name: { en: string; ar: string } } =>
      Number.isInteger(type?.n) && typeof type?.name?.en === "string" && typeof type?.name?.ar === "string"
  )
  return types.length > 0 ? { status: "live", types } : { status: "soon" }
}
