import { getTranslations, setRequestLocale } from "next-intl/server"
import { FreeGallery } from "@/components/pro-gallery"
import { galleryLabels } from "@/components/pro-gallery-page"
import { FREE_BLOCKS_PATH, FREE_FAMILIES } from "@/lib/free-blocks"
import { previewBase } from "@/lib/pro-gallery"
import { freeRoutes, metadataForRoute, routeText } from "@/lib/seo-routes"
import type { Locale } from "@/i18n/routing"

/*
 * The Free blocks page: every free block (MIT), live in a frame from the
 * preview host, with its code and install command, behind a row of family
 * filters. The file is `page.free.tsx`, so it is built only when the Free
 * blocks switch is on (next.config.mjs, lib/free-blocks.ts).
 */

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return metadataForRoute(FREE_BLOCKS_PATH, locale as Locale)
}

export default async function FreeBlocksPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  // Static export: pin the locale or next-intl reads headers().
  setRequestLocale(locale)
  const t = await getTranslations("docs.freeBlocks")
  const g = await getTranslations("docs.blocksGallery")
  // Written out here so the build inlines it: empty means no live previews.
  const base = previewBase(process.env.NEXT_PUBLIC_PRO_PREVIEW_URL)
  const title = routeText(freeRoutes[0]!, locale as Locale).h1

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">{title}</h1>
        <p className="text-xl text-muted-foreground">{t("lead")}</p>
      </div>
      <FreeGallery
        base={base}
        families={FREE_FAMILIES}
        locale={locale === "ar" ? "ar" : "en"}
        labels={galleryLabels(g)}
        filter={{ label: t("filterLabel"), all: t("all"), count: t("count", { n: "{n}" }) }}
      />
    </div>
  )
}
