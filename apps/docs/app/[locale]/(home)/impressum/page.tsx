import type { Metadata } from "next"
import Link from "next/link"
import { getTranslations, setRequestLocale } from "next-intl/server"
import type { Locale } from "@/i18n/routing"
import { legalAliases, legalPath } from "@/lib/legal"
import { SITE_URL } from "@/lib/seo-routes"

type Props = { params: Promise<{ locale: string }> }

const target = (locale: string) => legalPath(legalAliases.impressum, locale)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale: locale as Locale, namespace: "legal.imprint" })
  return {
    title: t("meta"),
    robots: { index: false, follow: true },
    alternates: { canonical: new URL(target(locale), SITE_URL).toString() },
  }
}

/**
 * /{locale}/impressum/ sends the reader on to the Imprint in the same
 * language. The layout owns <head>, so the refresh sits in the body, where
 * browsers still follow it.
 */
export default async function ImpressumRedirect({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale: locale as Locale, namespace: "legal.imprint" })

  return (
    <main className="flex flex-1 items-center justify-center p-8">
      <meta httpEquiv="refresh" content={`0;url=${target(locale)}`} />
      <Link href={target(locale)} className="underline underline-offset-4">
        {t("title")}
      </Link>
    </main>
  )
}
