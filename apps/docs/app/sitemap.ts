import type { MetadataRoute } from "next"
import { routes, SITE_URL, localisedPath } from "@/lib/seo-routes"
import { locales } from "@/i18n/routing"
import { LEGAL_DRAFT, legalDocs, legalPath } from "@/lib/legal"
import { GALLERY_TEMPLATES } from "@/lib/pro-gallery"

/**
 * Pages built but kept out of the sitemap while they are placeholders: the five
 * Pro templates with no code (their pages say Coming soon and nothing links to
 * them).
 */
const placeholders = new Set<string>(GALLERY_TEMPLATES.filter((template) => !template.code).map((template) => template.path))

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
