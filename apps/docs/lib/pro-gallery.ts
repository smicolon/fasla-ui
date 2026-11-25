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
 * The families with a gallery page, in the sidebar's order (the order of the
 * approved list), with their approved Arabic names (2026-11-25). Each is listed by its page address, not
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
  { path: "/docs/blocks/blog-cards/", name: "Blog Cards", ar: "بطاقات المدونة", messages: "blogCards" },
  { path: "/docs/blocks/careers/", name: "Careers", ar: "الوظائف", messages: "careers" },
  { path: "/docs/blocks/contact-us/", name: "Contact Us", ar: "تواصل معنا", messages: "contactUs" },
  { path: "/docs/blocks/features/", name: "Features", ar: "المميزات", messages: "features" },
  { path: "/docs/blocks/how-it-works/", name: "How it Works", ar: "كيف يعمل", messages: "howItWorks" },
  { path: "/docs/blocks/social-proof/", name: "Social Proof", ar: "آراء العملاء", messages: "socialProof" },
  { path: "/docs/blocks/team/", name: "Team", ar: "الفريق", messages: "team" },
  { path: "/docs/blocks/video-call/", name: "Video Call", ar: "مكالمات الفيديو", messages: "videoCall" },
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
 * The smallest a tablet or phone frame is scaled down to fit the column. Below
 * it the frame keeps this size and its box scrolls sideways.
 */
export const MIN_SCALE = 0.75

/**
 * A frame's scale: the column's width over the frame's, never above 1. A
 * desktop frame always fits the column, with no sideways scroll: its canvas is
 * the family's own smallest desktop width (see DESKTOP_WIDTH). Tablet and phone
 * frames stop at MIN_SCALE.
 */
export function frameScale(available: number, width: number, viewport: Viewport): number {
  if (available <= 0) return 1
  const fit = Math.min(1, available / width)
  return viewport === "desktop" ? fit : Math.max(MIN_SCALE, fit)
}

/**
 * The widths a frame renders at. Tablet and phone are Figma's breakpoints. The
 * desktop canvas is per family: the smallest width at which all its Types
 * still show their desktop layout, measured by the preview host and sent in its
 * manifest. Without one, Figma's 1440.
 */
export const VIEWPORTS = { desktop: 1440, tablet: 768, phone: 360 } as const
export type Viewport = keyof typeof VIEWPORTS

/** The narrowest and widest desktop canvas a manifest may ask for. */
export const DESKTOP_WIDTH = { min: 1024, max: 1440 } as const

/** A frame's width: the family's desktop canvas, or the tablet or phone breakpoint. */
export function frameWidth(viewport: Viewport, desktop: number = VIEWPORTS.desktop): number {
  return viewport === "desktop" ? desktop : VIEWPORTS[viewport]
}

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
  | { status: "live"; desktop: number; types: { n: number; name: { en: string; ar: string } }[] }
  | { status: "soon" }

/** One family's entry from a manifest, or null when it is missing or malformed. */
export function manifestFamily(manifest: unknown, family: string): ManifestFamily | null {
  const entry = (manifest as { families?: Record<string, unknown> } | null)?.families?.[family] as
    | { status?: unknown; desktop?: unknown; types?: unknown }
    | undefined
  if (!entry) return null
  if (entry.status === "soon") return { status: "soon" }
  if (entry.status !== "live" || !Array.isArray(entry.types)) return null
  const types = entry.types.filter(
    (type): type is { n: number; name: { en: string; ar: string } } =>
      Number.isInteger(type?.n) && typeof type?.name?.en === "string" && typeof type?.name?.ar === "string"
  )
  const desktop =
    Number.isInteger(entry.desktop) && (entry.desktop as number) >= DESKTOP_WIDTH.min && (entry.desktop as number) <= DESKTOP_WIDTH.max
      ? (entry.desktop as number)
      : VIEWPORTS.desktop
  return types.length > 0 ? { status: "live", desktop, types } : { status: "soon" }
}
