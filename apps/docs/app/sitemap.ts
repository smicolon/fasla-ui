import type { MetadataRoute } from "next"
import { routes, SITE_URL, localisedPath } from "@/lib/seo-routes"
import { locales } from "@/i18n/routing"
import { LEGAL_DRAFT, legalDocs, legalPath } from "@/lib/legal"
import { FREE_BLOCKS_PATH } from "@/lib/free-blocks"
import { FIGMA_FAMILIES, GALLERY_TEMPLATES } from "@/lib/pro-gallery"

/**
 * Addresses built but kept out of the sitemap:
 * - the five Pro templates with no code (placeholders, unlinked);
 * - the families that exist only in Figma (their addresses send the reader on
 *   to their Coming soon pages);
 * - the Free blocks page, linked from nowhere until the Pro blocks are out.
 */
const placeholders = new Set<string>([
  ...GALLERY_TEMPLATES.filter((template) => !template.code).map((template) => template.path),
  ...FIGMA_FAMILIES.map((family) => family.path),
  FREE_BLOCKS_PATH,
])

export default function sitemap(): MetadataRoute.Sitemap {
  // Every canonical route exists once per locale, so each gets its own entry.
  const localised = locales.flatMap((locale) =>
    routes.filter((route) => !placeholders.has(route.path)).map((route) => ({
      url: new URL(localisedPath(route.path, locale), SITE_URL).toString(),
    })),
  )

  // The legal pages join the sitemap once their texts are approved; while
  // they are drafts they are noindex and kept out.
  const legal = LEGAL_DRAFT
    ? []
    : locales.flatMap((locale) =>
        legalDocs.map((doc) => ({ url: new URL(legalPath(doc, locale), SITE_URL).toString() })),
      )

  return [
    ...localised,
    ...legal,
    // Storybook is copied in at build time and is not part of the locale tree.
    { url: new URL("/components/", SITE_URL).toString() },
  ]
}
