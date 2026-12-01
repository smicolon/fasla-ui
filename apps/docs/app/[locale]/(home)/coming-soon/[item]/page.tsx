import type { Metadata, ResolvingMetadata } from "next"
import { notFound } from "next/navigation"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { locales, type Locale } from "@/i18n/routing"
import { SITE_URL } from "@/lib/seo-routes"
import { ComingSoonView } from "../../_components/coming-soon-view"
import { FIGMA_FAMILIES, familyKey } from "@/lib/pro-gallery"
import { CARD_SOON_ITEMS, landingLinks } from "../../_components/links"

/*
 * One Coming soon page for each Pro section card with no block code: the five
 * with no block family at all (Dashboard, Messages, AI assistant, Date pickers,
 * Notifications) and, while the Pro switch is off, the five whose family is
 * only in Figma (Banners, Billing & payments, Checkout, Order summary, Product
 * lists). The card's own label is the page's name.
 */

/** The Figma-only families without a home card: their addresses send the reader here too. */
const FIGMA_ITEMS = FIGMA_FAMILIES.filter((family) => !(Object.values(CARD_SOON_ITEMS) as string[]).includes(familyKey(family.path)))

export function generateStaticParams() {
  return [...Object.values(CARD_SOON_ITEMS), ...FIGMA_ITEMS.map((family) => familyKey(family.path))].map((item) => ({ item }))
}

export const dynamicParams = false

/** The card key (landing.blocks.families.<key>) behind an item address. */
const cardKey = (item: string) => Object.entries(CARD_SOON_ITEMS).find(([, slug]) => slug === item)?.[0]

/** The page's name: its home card's label, or the Figma-only family's approved name. */
async function itemName(item: string, locale: string): Promise<string | null> {
  const key = cardKey(item)
  if (key) return (await getTranslations({ locale: locale as Locale, namespace: "landing" }))(`blocks.families.${key}`)
  const family = FIGMA_ITEMS.find((entry) => familyKey(entry.path) === item)
  return family ? (locale === "ar" ? family.ar : family.name) : null
}

/** Kept out of search and the sitemap, like the general Coming soon page. */
export async function generateMetadata(
  { params }: { params: Promise<{ locale: string; item: string }> },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { locale, item } = await params
  const name = await itemName(item, locale)
  if (!name) notFound()
  const t = await getTranslations({ locale: locale as Locale, namespace: "landing" })
  const title = t("soon.itemMeta", { name })
  const url = (l: string) => new URL(landingLinks.comingSoonItem(l, item), SITE_URL).toString()
  const { openGraph } = await parent
  const lede = t(process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? "soon.itemLedeLaunch" : "soon.itemLede")

  return {
    title,
    description: lede,
    robots: { index: false, follow: true },
    alternates: { canonical: url(locale), languages: Object.fromEntries(locales.map((l) => [l, url(l)])) },
    openGraph: { title, description: lede, url: url(locale), images: openGraph?.images },
  }
}

export default async function ComingSoonItemPage({ params }: { params: Promise<{ locale: string; item: string }> }) {
  const { locale, item } = await params
  // Static export: pin the locale or next-intl reads headers().
  setRequestLocale(locale)
  const name = await itemName(item, locale)
  if (!name) notFound()
  const t = await getTranslations("landing")
  return <ComingSoonView locale={locale} title={name} lede={t(process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? "soon.itemLedeLaunch" : "soon.itemLede")} />
}
