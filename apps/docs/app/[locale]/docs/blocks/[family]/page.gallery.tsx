import { notFound } from "next/navigation"
import { setRequestLocale } from "next-intl/server"
import { BlockFamilyPage } from "@/components/block-family-page"
import { metadataForRoute } from "@/lib/seo-routes"
import { FIGMA_FAMILIES, FREE_GALLERY_FAMILIES, GALLERY_FAMILIES, familyKey, figmaFamily, galleryFamily } from "@/lib/pro-gallery"
import type { Locale } from "@/i18n/routing"

/*
 * A block family's page (components/block-family-page.tsx). The file is
 * `page.gallery.tsx`, built when either switch is on (next.config.mjs):
 * - with the Pro switch (NEXT_PUBLIC_PRO_INSTALL_PAGE): every family with code
 *   and every family only in Figma;
 * - with the Free blocks switch alone (NEXT_PUBLIC_FREE_BLOCKS): the families
 *   with free Types, each showing only those.
 * Navbar, free in full, has its own folder (navbar/page.tsx), so it is not
 * one of these addresses.
 */

export function generateStaticParams() {
  const families = process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? [...GALLERY_FAMILIES, ...FIGMA_FAMILIES] : FREE_GALLERY_FAMILIES
  return families.map(({ path }) => ({ family: familyKey(path) }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ locale: string; family: string }> }) {
  const { locale, family } = await params
  const entry = galleryFamily(family) ?? figmaFamily(family)
  if (!entry) notFound()
  return metadataForRoute(entry.path, locale as Locale)
}

export default async function FamilyPage({ params }: { params: Promise<{ locale: string; family: string }> }) {
  const { locale, family } = await params
  // Static export: pin the locale or next-intl reads headers().
  setRequestLocale(locale)
  return <BlockFamilyPage locale={locale} family={family} />
}
