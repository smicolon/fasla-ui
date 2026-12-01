import { getTranslations, setRequestLocale } from "next-intl/server"
import { FreeTemplate } from "@/components/pro-gallery"
import { GalleryHeading, galleryLabels } from "@/components/pro-gallery-page"
import { FREE_TEMPLATE, FREE_TEMPLATE_PATH } from "@/lib/free-blocks"
import { previewBase } from "@/lib/pro-gallery"
import { metadataForRoute } from "@/lib/seo-routes"
import type { Locale } from "@/i18n/routing"

/*
 * The Mahaam template, free (MIT): the whole template live in one frame from
 * the preview host, with its code and install command. The file is
 * `page.free.tsx`, so it is built only when the Free blocks switch is on; the
 * Pro templates' page ([template]/page.pro.tsx) leaves Mahaam out.
 */

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return metadataForRoute(FREE_TEMPLATE_PATH, locale as Locale)
}

export default async function MahaamPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  // Static export: pin the locale or next-intl reads headers().
  setRequestLocale(locale)
  const g = await getTranslations("docs.blocksGallery")
  const items = await getTranslations("landing.templates.items")
  // Written out here so the build inlines it: empty means no live preview.
  const base = previewBase(process.env.NEXT_PUBLIC_PRO_PREVIEW_URL)
  const name = locale === "ar" ? FREE_TEMPLATE.ar : FREE_TEMPLATE.name

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <GalleryHeading name={name} freeBadge={g("free.badge")} />
        <p className="text-xl text-muted-foreground">
          {items("mahaam.kind")}. {g("free.template")}
        </p>
      </div>
      <FreeTemplate
        base={base}
        template={FREE_TEMPLATE.key}
        slug={FREE_TEMPLATE.slug}
        name={name}
        desktop={FREE_TEMPLATE.desktop}
        locale={locale === "ar" ? "ar" : "en"}
        labels={galleryLabels(g)}
      />
    </div>
  )
}
