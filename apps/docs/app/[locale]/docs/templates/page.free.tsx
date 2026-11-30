import Link from "next/link"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { Badge } from "@fasla-ui/ui/badge/badge"
import { Button } from "@fasla-ui/ui/button/button"
import { GALLERY_TEMPLATES, familyKey } from "@/lib/pro-gallery"
import { metadataForRoute } from "@/lib/seo-routes"
import type { Locale } from "@/i18n/routing"

/*
 * The templates page, as she approved it on 6 November 2026 (branch
 * feat/template-mahaam, 8998ad82: docs/templates/page.tsx): the Mahaam card,
 * its three tags, title, description and "View template", and two large
 * pictures of the real template under them (Hero, Features). Its code is
 * reused here as it was; the data that lived in lib/templates.ts sits in this
 * file (that path is reserved for Pro code). Under it, the five templates on
 * their way, in the same card, each with its picture from the home page's rail,
 * a "Soon" badge and a link to Coming soon. `data-docs-wide` gives the page the
 * whole width, without the "On this page" column (globals.css).
 * The file is `page.free.tsx`, built with the Free blocks switch.
 */

/** The small tags: the technical names stay as they are, in either language. */
const TAGS = ["LTR · RTL", "React", "Tailwind CSS"] as const

/** Mahaam's two pictures: sections of the real template (Desktop, LTR), as on 6 November. */
const MAHAAM_THUMBS = [
  { key: "hero", src: "/landing/templates/mahaam-hero.webp" },
  { key: "features", src: "/landing/templates/mahaam-features.webp" },
] as const

/** Each template's picture on the home page's rail (public/landing/pro/templates-NN-<locale>-<theme>.webp). */
const RAIL_PICTURES: Record<string, string> = {
  rihla: "01",
  qahwahouse: "02",
  sanad: "03",
  dar: "04",
  majalla: "06",
}

/** The five on their way, in the home page's order. */
const SOON = GALLERY_TEMPLATES.filter((template) => !template.free)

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

  const tags = (
    <ul aria-label={t("tags")} className="flex flex-wrap gap-2">
      {TAGS.map((tag) => (
        <li key={tag} dir="ltr" className="rounded-full border px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
          {tag}
        </li>
      ))}
    </ul>
  )

  return (
    <div data-docs-wide className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">{t("title")}</h1>
        <p className="text-xl text-muted-foreground">{t("lead")}</p>
      </div>

      <ul className="space-y-6">
        {/* Mahaam: the 6 November card, unchanged. */}
        <li className="[container-type:inline-size]">
          <div className="flex flex-col gap-6 rounded-2xl border bg-card p-4 [@container(min-width:40rem)]:p-6">
            <div className="flex flex-col gap-4 [@container(min-width:40rem)]:flex-row [@container(min-width:40rem)]:items-end [@container(min-width:40rem)]:justify-between [@container(min-width:40rem)]:gap-8">
              <div className="flex min-w-0 flex-col gap-4">
                {tags}
                <div className="space-y-2">
                  <h2 className="text-2xl font-semibold">{t("mahaam.title")}</h2>
                  <p className="text-sm text-muted-foreground">{t("mahaam.description")}</p>
                </div>
              </div>
              <Button asChild className="w-fit shrink-0">
                <Link href={`/${locale}/docs/templates/mahaam/`}>
                  {t("open")}
                  <span className="sr-only"> {t("mahaam.title")}</span>
                </Link>
              </Button>
            </div>

            <ul className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [@container(min-width:32rem)]:mx-0 [@container(min-width:32rem)]:grid [@container(min-width:32rem)]:grid-cols-2 [@container(min-width:32rem)]:gap-4 [@container(min-width:32rem)]:overflow-visible [@container(min-width:32rem)]:px-0 [@container(min-width:32rem)]:pb-0">
              {MAHAAM_THUMBS.map((thumb) => (
                <li key={thumb.key} className="w-[78%] shrink-0 snap-center [@container(min-width:32rem)]:w-auto">
                  {/* Static export: plain pictures. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={thumb.src}
                    alt={t(`mahaam.thumbs.${thumb.key}`)}
                    width={960}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/2] w-full rounded-lg border bg-muted object-cover"
                  />
                </li>
              ))}
            </ul>
          </div>
        </li>

        {/* The five on their way: the same card, one picture from the home page's rail, Soon, and Coming soon. */}
        {SOON.map((template) => {
          const key = familyKey(template.path)
          const name = items(`${key}.name`)
          const picture = `/landing/pro/templates-${RAIL_PICTURES[key]}-${locale === "ar" ? "ar" : "en"}`
          return (
            <li key={key} className="[container-type:inline-size]">
              <div className="flex flex-col gap-6 rounded-2xl border bg-card p-4 [@container(min-width:40rem)]:p-6">
                <div className="flex flex-col gap-4 [@container(min-width:40rem)]:flex-row [@container(min-width:40rem)]:items-end [@container(min-width:40rem)]:justify-between [@container(min-width:40rem)]:gap-8">
                  <div className="flex min-w-0 flex-col gap-4">
                    {tags}
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-2xl font-semibold">{name}</h2>
                        <Badge variant="soft" tone="primary" size="sm">
                          {t("soon")}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{items(`${key}.kind`)}</p>
                    </div>
                  </div>
                  <Button asChild variant="outline" className="w-fit shrink-0">
                    <Link href={`/${locale}/coming-soon/`}>
                      {t("notify")}
                      <span className="sr-only"> {name}</span>
                    </Link>
                  </Button>
                </div>

                <div className="relative aspect-[3/1] overflow-hidden rounded-lg border bg-muted">
                  {/* Static export: plain pictures, the top of the template's page, in the page's theme. */}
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
