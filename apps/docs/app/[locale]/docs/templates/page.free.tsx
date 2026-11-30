import Link from "next/link"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { Badge } from "@fasla-ui/ui/badge/badge"
import { Button } from "@fasla-ui/ui/button/button"
import { GALLERY_TEMPLATES, familyKey } from "@/lib/pro-gallery"
import { metadataForRoute } from "@/lib/seo-routes"
import type { Locale } from "@/i18n/routing"

/*
 * The templates page: every template, the free one (Mahaam) first with a link
 * to its page, then the five on their way. Its layout comes from the first
 * templates index (branch feat/template-mahaam, 2026-11-09); the pictures are
 * the home page's template rail's. Only Mahaam has a button; the five on their
 * way have none, in every state. The file is `page.free.tsx`, so it is built
 * only with the Free blocks switch (next.config.mjs); the home page's "See all
 * templates" and the header's Templates link open it.
 */

/** Each template's picture on the home page's rail (public/landing/pro/templates-NN-<locale>-<theme>.webp). */
const PICTURES: Record<string, string> = {
  rihla: "01",
  qahwahouse: "02",
  sanad: "03",
  dar: "04",
  mahaam: "05",
  majalla: "06",
}

/** The small tags: the technical names stay as they are, in either language. */
const TAGS = ["LTR · RTL", "React", "Tailwind CSS"] as const

/** The free template first, then the others in the home page's order. */
const ORDER = [...GALLERY_TEMPLATES.filter((template) => template.free), ...GALLERY_TEMPLATES.filter((template) => !template.free)]

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return metadataForRoute("/docs/templates/", locale as Locale)
}

export default async function TemplatesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  // Static export: pin the locale or next-intl reads headers().
  setRequestLocale(locale)
  const t = await getTranslations("docs.templates")
  const items = await getTranslations("landing.templates.items")

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">{t("title")}</h1>
        <p className="text-xl text-muted-foreground">{t("lead")}</p>
      </div>

      <ul className="space-y-6">
        {ORDER.map((template) => {
          const key = familyKey(template.path)
          const name = items(`${key}.name`)
          // Only the free template has a page to open; the others are on their way (their pages stay unlinked).
          const href = template.free ? `/${locale}${template.path}` : null
          const picture = `/landing/pro/templates-${PICTURES[key]}-${locale === "ar" ? "ar" : "en"}`
          return (
            <li key={key} className="[container-type:inline-size]">
              <div className="flex flex-col gap-6 rounded-2xl border bg-card p-4 [@container(min-width:40rem)]:p-6">
                <div className="flex flex-col gap-4 [@container(min-width:40rem)]:flex-row [@container(min-width:40rem)]:items-end [@container(min-width:40rem)]:justify-between [@container(min-width:40rem)]:gap-8">
                  <div className="flex min-w-0 flex-col gap-4">
                    <ul aria-label={t("tags")} className="flex flex-wrap gap-2">
                      {TAGS.map((tag) => (
                        <li key={tag} dir="ltr" className="rounded-full border px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-2xl font-semibold">{name}</h2>
                        {template.free ? (
                          <Badge variant="soft" tone="success" size="sm">
                            {t("free")}
                          </Badge>
                        ) : (
                          <Badge variant="soft" tone="primary" size="sm">
                            {t("soon")}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{items(`${key}.kind`)}</p>
                    </div>
                  </div>
                  {href ? (
                    <Button asChild className="w-fit shrink-0">
                      <Link href={href}>
                        {t("open")}
                        <span className="sr-only"> {name}</span>
                      </Link>
                    </Button>
                  ) : null}
                </div>

                <div className="relative aspect-[3/2] overflow-hidden rounded-lg border bg-muted">
                  {/* Static export: plain pictures, the top of the template's page. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${picture}-light.webp`} alt="" width={582} height={388} loading="lazy" decoding="async" className="absolute inset-x-0 top-0 h-auto w-full dark:hidden" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${picture}-dark.webp`} alt="" width={582} height={388} loading="lazy" decoding="async" className="absolute inset-x-0 top-0 hidden h-auto w-full dark:block" />
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
