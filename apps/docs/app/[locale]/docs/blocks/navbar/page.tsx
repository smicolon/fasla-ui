import type { Metadata } from "next"
import Link from "next/link"
import { setRequestLocale } from "next-intl/server"
import { FREE_BLOCKS_PATH } from "@/lib/free-blocks"
import { SITE_URL } from "@/lib/seo-routes"

/*
 * Navbar's old family page. Navbar is free in full, so it has no family page
 * any more: its address sends the reader on to the Free blocks page, at the
 * Navbar family (#navbar), or to Coming soon while the Free blocks switch is
 * off. A static export has no HTTP redirects, so the refresh sits in the body,
 * as /impressum/ does it. Never indexed; the target is the canonical.
 */

type Props = { params: Promise<{ locale: string }> }

// Written out, so the bundler folds the switch (lib/free-blocks.ts).
const target = (locale: string) =>
  process.env.NEXT_PUBLIC_FREE_BLOCKS === "1" ? `/${locale}${FREE_BLOCKS_PATH}#navbar` : `/${locale}/coming-soon/`

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    title: "Navbar | Fasla",
    robots: { index: false, follow: true },
    alternates: { canonical: new URL(target(locale), SITE_URL).toString() },
  }
}

export default async function NavbarRedirect({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  return (
    <div className="p-8">
      <meta httpEquiv="refresh" content={`0;url=${target(locale)}`} />
      <Link href={target(locale)} className="underline underline-offset-4">
        {locale === "ar" ? "شريط التنقل" : "Navbar"}
      </Link>
    </div>
  )
}
