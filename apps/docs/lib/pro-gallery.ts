import { freeCount } from "@/lib/free-blocks"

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
  { path: "/docs/blocks/faq/", name: "FAQ", ar: "الأسئلة الشائعة", messages: "faq" },
  { path: "/docs/blocks/error-state/", name: "Error State", ar: "صفحات الأخطاء", messages: "errorState" },
  { path: "/docs/blocks/gallery/", name: "Gallery", ar: "معرض الصور", messages: "gallery" },
  { path: "/docs/blocks/logo-cloud/", name: "Logo Cloud", ar: "شعارات الشركاء", messages: "logoCloud" },
  { path: "/docs/blocks/about/", name: "About", ar: "من نحن", messages: "about" },
] as const

/**
 * The families that exist only in Figma, with no code yet: one Coming soon
 * page each, after the families with code, hidden from the sidebar. The
 * Arabic names are the ones proposed in pro-audit/PRO-FAMILY-NAMES-AR.md,
 * approved 2026-11-25.
 */
export const FIGMA_FAMILIES = [
  { path: "/docs/blocks/portfolio/", name: "Portfolio", ar: "معرض الأعمال" },
  { path: "/docs/blocks/billing-payments/", name: "Billing & Payments", ar: "الفوترة والدفع" },
  { path: "/docs/blocks/marquee/", name: "Marquee", ar: "الشريط المتحرك" },
  { path: "/docs/blocks/compare/", name: "Compare", ar: "المقارنة" },
  { path: "/docs/blocks/event/", name: "Event", ar: "الفعاليات" },
  { path: "/docs/blocks/download/", name: "Download", ar: "التنزيل" },
  { path: "/docs/blocks/cookies/", name: "Cookies", ar: "ملفات تعريف الارتباط" },
  { path: "/docs/blocks/banners/", name: "Banners", ar: "اللافتات" },
  { path: "/docs/blocks/product-category/", name: "Product Category", ar: "فئات المنتجات" },
  { path: "/docs/blocks/product-list/", name: "Product List", ar: "قوائم المنتجات" },
  { path: "/docs/blocks/product-overview/", name: "Product Overview", ar: "تفاصيل المنتج" },
  { path: "/docs/blocks/product-reviews/", name: "Product Reviews", ar: "تقييمات المنتجات" },
  { path: "/docs/blocks/shopping-cart/", name: "Shopping Cart", ar: "سلة التسوّق" },
  { path: "/docs/blocks/order-summary/", name: "Order Summary & Tracking", ar: "ملخّص الطلب وتتبّعه" },
  { path: "/docs/blocks/offers/", name: "Offers", ar: "العروض" },
  { path: "/docs/blocks/checkout/", name: "Checkout", ar: "إتمام الشراء" },
  { path: "/docs/blocks/marketing-banners/", name: "Marketing banners", ar: "اللافتات التسويقية" },
  { path: "/docs/blocks/gift-cards/", name: "Gift Cards", ar: "بطاقات الهدايا" },
] as const

/**
 * The templates, one page each at /docs/templates/<key>/, with the names the
 * home page's template rail already shows (landing.templates.items). Mahaam
 * is the one with code, and it is free: its page (templates/mahaam/page.free.tsx)
 * is built with the Free blocks switch and shows its preview, code and install
 * command. The other five are names only and show Coming soon.
 */
export const GALLERY_TEMPLATES = [
  { path: "/docs/templates/mahaam/", name: "Mahaam", ar: "مهام", code: true, free: true },
  { path: "/docs/templates/rihla/", name: "Rihla", ar: "رحلة", code: false, free: false },
  { path: "/docs/templates/qahwahouse/", name: "Qahwa House", ar: "بيت القهوة", code: false, free: false },
  { path: "/docs/templates/sanad/", name: "Sanad", ar: "سند", code: false, free: false },
  { path: "/docs/templates/dar/", name: "Dar", ar: "دار", code: false, free: false },
  { path: "/docs/templates/majalla/", name: "Majalla", ar: "مجلة", code: false, free: false },
] as const

/** The templates page: every template, built with the Free blocks switch (templates/page.free.tsx). */
export const TEMPLATES_INDEX_PATH = "/docs/templates/" as const

export type GalleryTemplate = (typeof GALLERY_TEMPLATES)[number]

export type GalleryFamily = (typeof GALLERY_FAMILIES)[number]

/** The family's key in the preview host and its manifest: the address's last part. */
export const familyKey = (path: string) => path.split("/").filter(Boolean).at(-1) ?? ""

/**
 * The family pages built with the Free blocks switch alone: the families with
 * at least one free Type (all but Video Call). Each shows only its free Types.
 * Navbar, free in full, has its own page (docs/blocks/navbar/page.tsx).
 */
export const FREE_GALLERY_FAMILIES = GALLERY_FAMILIES.filter((family) => freeCount(familyKey(family.path)) > 0)

/** Navbar's family page: every Navbar Type is free, so it is built whenever the Free blocks switch is on (navbar/page.tsx). */
export const NAVBAR_PATH = "/docs/blocks/navbar/" as const

/**
 * Every family page the Free blocks switch builds, in the sidebar's order:
 * Navbar first, then the families with free Types in the approved order.
 */
export const FREE_FAMILY_PAGES = [{ path: NAVBAR_PATH, name: "Navbar", ar: "شريط التنقل" }, ...FREE_GALLERY_FAMILIES] as const

/** A family page's route, locale-agnostic like every catalogue path. */
export const galleryPath = (family: string) => `/docs/blocks/${family}/` as const

/** The family with code a page key belongs to, or undefined. */
export const galleryFamily = (key: string) => GALLERY_FAMILIES.find((family) => familyKey(family.path) === key)

/** The Figma-only family a page key belongs to, or undefined. */
export const figmaFamily = (key: string) => FIGMA_FAMILIES.find((family) => familyKey(family.path) === key)

/** The template a page key belongs to, or undefined. */
export const galleryTemplate = (key: string) => GALLERY_TEMPLATES.find((template) => familyKey(template.path) === key)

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

/**
 * A frame's address. `address` is a Type's family and number, `navbar/3`, or a
 * template's, `templates/mahaam`: never a registry name.
 */
export function frameSrc(base: string, locale: FrameLocale, address: string, theme: Theme): string {
  return `${base}/${locale}/${address}/?theme=${theme}`
}

/** Where "Get Code" goes: the pricing section of the home page. */
export const getCodeHref = (locale: string) => `/${locale}/#pricing`

/** What the preview host's manifest.json says about one family. */
export type ManifestFamily =
  | { status: "live"; desktop: number; types: { n: number; name: { en: string; ar: string } }[] }
  | { status: "soon" }

/** What the preview host's manifest.json says about one template. */
export type ManifestTemplate = { status: "live"; desktop: number } | { status: "soon" }

/** One template's entry from a manifest, or null when it is missing or malformed. */
export function manifestTemplate(manifest: unknown, template: string): ManifestTemplate | null {
  const entry = (manifest as { templates?: Record<string, unknown> } | null)?.templates?.[template] as
    | { status?: unknown; desktop?: unknown }
    | undefined
  if (!entry) return null
  if (entry.status === "soon") return { status: "soon" }
  if (entry.status !== "live") return null
  return { status: "live", desktop: desktopWidth(entry.desktop) }
}

/** A manifest's desktop canvas, or 1440 when it is missing or out of range. */
function desktopWidth(value: unknown): number {
  return Number.isInteger(value) && (value as number) >= DESKTOP_WIDTH.min && (value as number) <= DESKTOP_WIDTH.max
    ? (value as number)
    : VIEWPORTS.desktop
}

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
  return types.length > 0 ? { status: "live", desktop: desktopWidth(entry.desktop), types } : { status: "soon" }
}

/**
 * The Blocks sidebar shows a family only while it is live. Which links stay,
 * given the preview host's address and its manifest (null until it is read):
 *
 *   - anything that is not a family page, always (so Navbar's page too);
 *   - a Figma-only family, never: it has nothing to show;
 *   - with no preview host, no family: every family page says Coming soon;
 *   - a family with code: while the manifest is not read (or cannot be),
 *     yes, as it is expected live; once read, only if the manifest calls it live.
 *
 * The pages stay built and reachable from the home page and by address.
 */
export function sidebarShowsBlocksPath(path: string, base: string | null, manifest: unknown | null): boolean {
  const key = familyKey(path)
  if (FIGMA_FAMILIES.some((family) => family.path === path)) return false
  if (!GALLERY_FAMILIES.some((family) => family.path === path)) return true
  if (!base) return false
  if (manifest === null) return true
  return manifestFamily(manifest, key)?.status === "live"
}

/**
 * The Templates sidebar shows a free template always (its page is built with
 * the Free blocks switch, and it shows its code without the preview host), and
 * a Pro template only while it is live, the Blocks rule: a template with no
 * code never; with no preview host, none; once the manifest is read, only those
 * it calls live. Unlike a family, a Pro template is not shown before the
 * manifest is read: most are "soon", so nothing appears and then disappears.
 * With no link the section is not shown at all. The pages stay built and
 * reachable from the home page's template cards and by address.
 */
export function sidebarShowsTemplatePath(path: string, base: string | null, manifest: unknown | null): boolean {
  const template = GALLERY_TEMPLATES.find((entry) => entry.path === path)
  if (template?.free) return true
  if (!template?.code) return false
  if (!base || manifest === null) return false
  return manifestTemplate(manifest, familyKey(path))?.status === "live"
}
