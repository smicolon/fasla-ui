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
 * The families with a gallery page, in the sidebar's order, with their
 * approved Arabic names (2026-11-25). Each is listed by its page address, not
 * by a bare key: four addresses are also registry item names, and the private
 * free-only check allows them only in that form (and inside the page itself).
 * `messages` is the family's key under docs.blocksGallery.lead.
 */
export const GALLERY_FAMILIES = [
  { path: "/docs/blocks/navbar/", name: "Navbar", ar: "شريط التنقل", messages: "navbar" },
  { path: "/docs/blocks/hero/", name: "Hero", ar: "القسم الرئيسي", messages: "hero" },
  { path: "/docs/blocks/pricing/", name: "Pricing", ar: "الأسعار", messages: "pricing" },
  { path: "/docs/blocks/footer/", name: "Footer", ar: "التذييل", messages: "footer" },
  { path: "/docs/blocks/authentications/", name: "Authentications", ar: "تسجيل الدخول", messages: "authentications" },
  { path: "/docs/blocks/features/", name: "Features", ar: "المميزات", messages: "features" },
  { path: "/docs/blocks/contact-us/", name: "Contact Us", ar: "تواصل معنا", messages: "contactUs" },
] as const

export type GalleryFamily = (typeof GALLERY_FAMILIES)[number]

/** The family's key in the preview host and its manifest: the address's last part. */
export const familyKey = (path: string) => path.split("/").filter(Boolean).at(-1) ?? ""

/** A family page's route, locale-agnostic like every catalogue path. */
export const galleryPath = (family: string) => `/docs/blocks/${family}/` as const

/** The family a page key belongs to, or undefined. */
export const galleryFamily = (key: string) => GALLERY_FAMILIES.find((family) => familyKey(family.path) === key)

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

/**
 * The smallest a frame is scaled down to fit the column. Below it the frame
 * keeps this size and its box scrolls sideways (a 1440px desktop stays legible).
 */
export const MIN_SCALE = 0.75

/** A frame's scale: the column's width over the frame's, between MIN_SCALE and 1. */
export function frameScale(available: number, width: number): number {
  if (available <= 0) return 1
  return Math.max(MIN_SCALE, Math.min(1, available / width))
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
