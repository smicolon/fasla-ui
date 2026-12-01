import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { setRequestLocale } from "next-intl/server"
import { BlockFamilyPage } from "@/components/block-family-page"
import { SITE_URL, metadataForRoute } from "@/lib/seo-routes"
import { FIGMA_FAMILIES, FREE_GALLERY_FAMILIES, GALLERY_FAMILIES, familyKey, figmaFamily, galleryFamily } from "@/lib/pro-gallery"
import type { Locale } from "@/i18n/routing"

/*
 * A block family's page (components/block-family-page.tsx). The file is
 * `page.gallery.tsx`, built when either switch is on (next.config.mjs):
 * - with the Pro switch (NEXT_PUBLIC_PRO_INSTALL_PAGE): every family with code;
 * - with the Free blocks switch alone (NEXT_PUBLIC_FREE_BLOCKS): the families
 *   with free Types, each showing only those.
 * Navbar, free in full, has its own folder (navbar/page.tsx), so it is not
 * one of these addresses. A family only in Figma is a redirect to its own
 * Coming soon page in both states (coming-soon/[item]).
 */

export function generateStaticParams() {
  // The Figma-only families are built in both states, as redirects to their Coming soon pages.
  const families = process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? [...GALLERY_FAMILIES, ...FIGMA_FAMILIES] : [...FREE_GALLERY_FAMILIES, ...FIGMA_FAMILIES]
  return families.map(({ path }) => ({ family: familyKey(path) }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ locale: string; family: string }> }): Promise<Metadata> {
  const { locale, family } = await params
  if (figmaFamily(family)) {
    // A redirect: never indexed, its Coming soon page is the canonical.
    return {
      title: `${figmaFamily(family)!.name} | Fasla`,
      robots: { index: false, follow: true },
      alternates: { canonical: new URL(comingSoonPath(locale, family), SITE_URL).toString() },
    }
  }
  const entry = galleryFamily(family)
  if (!entry) notFound()
  return metadataForRoute(entry.path, locale as Locale)
}

/** A Figma-only family's own Coming soon page (coming-soon/[item]). */
const comingSoonPath = (locale: string, family: string) => `/${locale}/coming-soon/${family}/`

export default async function FamilyPage({ params }: { params: Promise<{ locale: string; family: string }> }) {
  const { locale, family } = await params
  // Static export: pin the locale or next-intl reads headers().
  setRequestLocale(locale)
  // A family only in Figma: its address sends the reader to its Coming soon page.
  // A static export has no HTTP redirects, so the refresh sits in the body, as
  // /impressum/ does it; public/_redirects answers the same at the edge.
  const figma = figmaFamily(family)
  if (figma) {
    return (
      <div className="p-8">
        <meta httpEquiv="refresh" content={`0;url=${comingSoonPath(locale, family)}`} />
        <Link href={comingSoonPath(locale, family)} className="underline underline-offset-4">
          {locale === "ar" ? figma.ar : figma.name}
        </Link>
      </div>
    )
  }
  return <BlockFamilyPage locale={locale} family={family} />
}
