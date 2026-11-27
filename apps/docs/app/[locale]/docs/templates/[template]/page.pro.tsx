import { notFound } from "next/navigation"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { ProTemplate } from "@/components/pro-gallery"
import { ComingSoon, GalleryHeading, galleryLabels } from "@/components/pro-gallery-page"
import { metadataForRoute } from "@/lib/seo-routes"
import { GALLERY_TEMPLATES, familyKey, galleryTemplate, previewBase } from "@/lib/pro-gallery"
import { PRO_INSTALL_PATH } from "@/lib/pro-install-page"
import type { Locale } from "@/i18n/routing"

/*
 * A Fasla Pro template's page: the whole template live in one frame from the
 * preview host, with no code, once the host's manifest calls it live; Coming
 * soon until then, and always for a template that is a name only. The file is
 * `page.pro.tsx`, so it is built only when the launch-day switch is on.
 */

// Mahaam is free: its own page, templates/mahaam/page.free.tsx, is built with the Free blocks switch.
export function generateStaticParams() {
  return GALLERY_TEMPLATES.filter((template) => !template.free).map(({ path }) => ({ template: familyKey(path) }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ locale: string; template: string }> }) {
  const { locale, template } = await params
  const entry = galleryTemplate(template)
  if (!entry) notFound()
  return metadataForRoute(entry.path, locale as Locale)
}

export default async function TemplatePage({ params }: { params: Promise<{ locale: string; template: string }> }) {
  const { locale, template } = await params
  // Static export: pin the locale or next-intl reads headers().
  setRequestLocale(locale)
  const entry = galleryTemplate(template)
  if (!entry) notFound()
  const key = familyKey(entry.path)

  const g = await getTranslations("docs.blocksGallery")
  const soon = await getTranslations("landing.soon")
  const items = await getTranslations("landing.templates.items")
  // Written out here so the build inlines it: empty means Coming soon.
  const base = previewBase(process.env.NEXT_PUBLIC_PRO_PREVIEW_URL)
  const name = locale === "ar" ? entry.ar : entry.name

  const soonPanel = (
    <ComingSoon
      badge={soon("badge")}
      title={soon("title")}
      body={g("soon.template")}
      link={{ href: `/${locale}${PRO_INSTALL_PATH}`, label: g("soon.link") }}
    />
  )

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <GalleryHeading name={name} proBadge={g("proBadge")} />
        <p className="text-xl text-muted-foreground">
          {items(`${key}.kind`)}
          {entry.code ? `. ${g("tryTemplate")}` : null}
        </p>
      </div>

      {entry.code && base ? (
        <ProTemplate
          base={base}
          template={key}
          name={name}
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
