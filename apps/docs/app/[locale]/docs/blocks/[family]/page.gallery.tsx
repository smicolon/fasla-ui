import { notFound } from "next/navigation"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { FreeFamilyGallery, ProGallery } from "@/components/pro-gallery"
import { ComingSoon, GalleryHeading, galleryLabels } from "@/components/pro-gallery-page"
import { metadataForRoute } from "@/lib/seo-routes"
import { FREE_FAMILIES } from "@/lib/free-blocks"
import { FIGMA_FAMILIES, FREE_GALLERY_FAMILIES, GALLERY_FAMILIES, familyKey, figmaFamily, galleryFamily, previewBase } from "@/lib/pro-gallery"
import { PRO_INSTALL_PATH } from "@/lib/pro-install-page"
import type { Locale } from "@/i18n/routing"

/*
 * A block family's page. The file is `page.gallery.tsx`, built when either
 * switch is on (next.config.mjs):
 * - with the Pro switch (NEXT_PUBLIC_PRO_INSTALL_PAGE): every Type live, in a
 *   frame from the preview host, the free ones with their Free badge, code and
 *   install command; a family that exists only in Figma has a page too, with
 *   Coming soon;
 * - with the Free blocks switch alone (NEXT_PUBLIC_FREE_BLOCKS): only the
 *   families with free Types, each showing only its free Types, with their
 *   preview, code and install command, as on the Free blocks page.
 * The switch is tested where it gates code, written out, so the bundler
 * drops the dead branch (lib/pro-install-page.ts).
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

export default async function BlockFamilyPage({ params }: { params: Promise<{ locale: string; family: string }> }) {
  const { locale, family } = await params
  // Static export: pin the locale or next-intl reads headers().
  setRequestLocale(locale)
  const withCode = galleryFamily(family)
  const entry = withCode ?? figmaFamily(family)
  if (!entry) notFound()

  const g = await getTranslations("docs.blocksGallery")
  const soon = await getTranslations("landing.soon")
  // Written out here so the build inlines it: empty means Coming soon.
  const base = previewBase(process.env.NEXT_PUBLIC_PRO_PREVIEW_URL)
  const frameLocale = locale === "ar" ? "ar" : "en"
  const name = locale === "ar" ? entry.ar : entry.name

  // The Free blocks switch alone: this family's free Types only.
  if (process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE !== "1") {
    const free = FREE_FAMILIES.find((candidate) => candidate.key === family)
    if (!free) notFound()
    const f = await getTranslations("docs.freeBlocks")
    return (
      <div className="space-y-8">
        <div className="space-y-4">
          <GalleryHeading name={name} freeBadge={g("free.badge")} />
          <p className="text-xl text-muted-foreground">{f("lead")}</p>
        </div>
        <FreeFamilyGallery base={base} family={free} locale={frameLocale} labels={galleryLabels(g)} />
      </div>
    )
  }

  const soonPanel = (
    <ComingSoon
      badge={soon("badge")}
      title={soon("title")}
      body={g(withCode ? "soon.body" : "soon.figma")}
      link={{ href: `/${locale}${PRO_INSTALL_PATH}`, label: g("soon.link") }}
    />
  )

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <GalleryHeading name={name} proBadge={g("proBadge")} />
        {withCode ? (
          <p className="text-xl text-muted-foreground">
            {g(`lead.${withCode.messages}`)} {g("try")}
          </p>
        ) : null}
      </div>

      {withCode && base ? (
        <ProGallery base={base} family={familyKey(withCode.path)} locale={frameLocale} soon={soonPanel} labels={galleryLabels(g)} />
      ) : (
        soonPanel
      )}
    </div>
  )
}
