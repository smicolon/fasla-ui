import { notFound } from "next/navigation"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { ProGallery } from "@/components/pro-gallery"
import { ComingSoon, GalleryHeading, galleryLabels } from "@/components/pro-gallery-page"
import { metadataForRoute } from "@/lib/seo-routes"
import { FIGMA_FAMILIES, GALLERY_FAMILIES, familyKey, figmaFamily, galleryFamily, previewBase } from "@/lib/pro-gallery"
import { PRO_INSTALL_PATH } from "@/lib/pro-install-page"
import type { Locale } from "@/i18n/routing"

/*
 * A Fasla Pro block family's gallery: every Type live, in a frame from the
 * preview host, with no code. A family that exists only in Figma has a page
 * too, with Coming soon. The file is `page.pro.tsx`, so it is built only when
 * the launch-day switch is on (next.config.mjs, lib/pro-install-page.ts).
 */

export function generateStaticParams() {
  return [...GALLERY_FAMILIES, ...FIGMA_FAMILIES].map(({ path }) => ({ family: familyKey(path) }))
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
        <GalleryHeading name={locale === "ar" ? entry.ar : entry.name} proBadge={g("proBadge")} />
        {withCode ? (
          <p className="text-xl text-muted-foreground">
            {g(`lead.${withCode.messages}`)} {g("try")}
          </p>
        ) : null}
      </div>

      {withCode && base ? (
        <ProGallery
          base={base}
          family={familyKey(withCode.path)}
          locale={locale === "ar" ? "ar" : "en"}
          soon={soonPanel}
          labels={galleryLabels(g)}
        />
      ) : (
        soonPanel
      )}
    </div>
  )
}
