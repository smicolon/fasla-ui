import type { Metadata, ResolvingMetadata } from "next"
import { notFound } from "next/navigation"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { locales, type Locale } from "@/i18n/routing"
import { SITE_URL } from "@/lib/seo-routes"
import { ComingSoonView } from "../../_components/coming-soon-view"
import { CARD_SOON_PAGES, landingLinks } from "../../_components/links"

/*
 * One Coming soon page for each Pro section card that has no block family
 * behind it, neither in code nor in Figma: Dashboard, Messages, AI assistant,
 * Date pickers and Notifications. The card's own label is the page's name.
 */

export function generateStaticParams() {
  return Object.values(CARD_SOON_PAGES).map((item) => ({ item }))
}

export const dynamicParams = false

/** The card key (landing.blocks.families.<key>) behind an item address. */
const cardKey = (item: string) => Object.entries(CARD_SOON_PAGES).find(([, slug]) => slug === item)?.[0]

/** Kept out of search and the sitemap, like the general Coming soon page. */
export async function generateMetadata(
  { params }: { params: Promise<{ locale: string; item: string }> },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { locale, item } = await params
  const key = cardKey(item)
  if (!key) notFound()
  const t = await getTranslations({ locale: locale as Locale, namespace: "landing" })
  const name = t(`blocks.families.${key}`)
  const title = t("soon.itemMeta", { name })
  const url = (l: string) => new URL(landingLinks.comingSoonItem(l, item), SITE_URL).toString()
  const { openGraph } = await parent

  return {
    title,
    description: t("soon.itemLede"),
    robots: { index: false, follow: true },
    alternates: { canonical: url(locale), languages: Object.fromEntries(locales.map((l) => [l, url(l)])) },
    openGraph: { title, description: t("soon.itemLede"), url: url(locale), images: openGraph?.images },
  }
}

export default async function ComingSoonItemPage({ params }: { params: Promise<{ locale: string; item: string }> }) {
  const { locale, item } = await params
  // Static export: pin the locale or next-intl reads headers().
  setRequestLocale(locale)
  const key = cardKey(item)
  if (!key) notFound()
  const t = await getTranslations("landing")
  return <ComingSoonView locale={locale} title={t(`blocks.families.${key}`)} lede={t("soon.itemLede")} />
}
