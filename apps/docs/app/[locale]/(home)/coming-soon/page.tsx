import type { Metadata, ResolvingMetadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { locales, type Locale } from "@/i18n/routing"
import { SITE_URL } from "@/lib/seo-routes"
import { ComingSoonView } from "../_components/coming-soon-view"
import { landingLinks } from "../_components/links"

/**
 * Title, description and a canonical of its own. The home layout's metadata
 * would otherwise make this page claim to be the home page; like the 404 page,
 * it is kept out of search and out of the sitemap.
 */
export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale: locale as Locale, namespace: "landing.soon" })
  const url = (l: string) => new URL(landingLinks.comingSoon(l), SITE_URL).toString()
  const { openGraph } = await parent
  const lede = t(process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? "ledeLaunch" : "lede")

  return {
    title: t("meta"),
    description: lede,
    robots: { index: false, follow: true },
    alternates: { canonical: url(locale), languages: Object.fromEntries(locales.map((l) => [l, url(l)])) },
    openGraph: { title: t("meta"), description: lede, url: url(locale), images: openGraph?.images },
  }
}

/**
 * Coming soon: where the Pro and Team links go until each exists.
 */
export default async function ComingSoonPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  // Static export: pin the locale or next-intl reads headers() and the
  // route drops out of the prerender.
  setRequestLocale(locale)
  return <ComingSoonView locale={locale} />
}
