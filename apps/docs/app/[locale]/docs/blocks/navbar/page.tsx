import type { Metadata } from "next"
import Link from "next/link"
import { setRequestLocale } from "next-intl/server"
import { BlockFamilyPage } from "@/components/block-family-page"
import { NAVBAR_PATH } from "@/lib/pro-gallery"
import { SITE_URL, metadataForRoute } from "@/lib/seo-routes"
import type { Locale } from "@/i18n/routing"

/*
 * Navbar's family page. Every Navbar Type is free, so the page is the same
 * family page as the others (components/block-family-page.tsx), showing all 17
 * with their preview, code and install command, whenever the Free blocks
 * switch is on, with or without the Pro switch. With the Free blocks switch
 * off it sends the reader to Coming soon: a static export has no HTTP
 * redirects, so the refresh sits in the body, as /impressum/ does it.
 * The switch is written out, so the bundler folds it (lib/free-blocks.ts).
 */

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (process.env.NEXT_PUBLIC_FREE_BLOCKS === "1") return metadataForRoute(NAVBAR_PATH, locale as Locale)
  return {
    title: "Navbar | Fasla",
    robots: { index: false, follow: true },
    alternates: { canonical: new URL(`/${locale}/coming-soon/`, SITE_URL).toString() },
  }
}

export default async function NavbarPage({ params }: Props) {
  const { locale } = await params
  // Static export: pin the locale or next-intl reads headers().
  setRequestLocale(locale)
  if (process.env.NEXT_PUBLIC_FREE_BLOCKS === "1") return <BlockFamilyPage locale={locale} family="navbar" />
  return (
    <div className="p-8">
      <meta httpEquiv="refresh" content={`0;url=/${locale}/coming-soon/`} />
      <Link href={`/${locale}/coming-soon/`} className="underline underline-offset-4">
        {locale === "ar" ? "شريط التنقل" : "Navbar"}
      </Link>
    </div>
  )
}
