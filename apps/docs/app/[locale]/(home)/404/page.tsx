import Link from "next/link"
import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"
import type { Locale } from "@/i18n/routing"
import { FaslaComma } from "../_components/fasla-mark"
import { LandingFooter } from "../_components/landing-footer"
import { LandingNav } from "../_components/landing-nav"
import { FlipSettled } from "../_components/locale-flip"

// Cloudflare Pages serves the closest 404.html up the requested path, so
// /ar/anything-missing gets /ar/404.html. Next's static export only writes a
// root 404.html, so this renders as a page at /{locale}/404/ and
// scripts/export-404.mjs moves it to /{locale}/404.html after the build, and
// copies the English one to the root 404.html. It is the home page's frame
// (its header and footer, like the Coming soon page), with a short message in
// the page's language and the same message, smaller, in the other one.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale: locale as Locale, namespace: "notFound" })
  return {
    title: t("title"),
    robots: { index: false, follow: true },
  }
}

export default async function LocaleNotFoundPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  // Static export: pin the locale or next-intl reads headers() and the
  // route drops out of the prerender.
  setRequestLocale(locale)
  const t = await getTranslations("notFound")
  const other = locale === "ar" ? "en" : "ar"
  const o = await getTranslations({ locale: other as Locale, namespace: "notFound" })

  return (
    <div className="l-page flex min-h-screen flex-col">
      <FlipSettled />
      <LandingNav />

      <main id="top" className="flex flex-1 items-center">
        <section aria-labelledby="nf-h" className="l-wrap w-full py-[var(--l-section)] text-center">
          <span aria-hidden="true" className="mx-auto mb-6 block h-9 w-[18px]">
            <FaslaComma className="size-full" />
          </span>
          <p className="mx-auto w-fit font-mono text-sm text-muted-foreground">404</p>
          <h1
            id="nf-h"
            className="mt-3 text-[length:clamp(36px,5vw,64px)] font-bold leading-[1.08] tracking-[-0.03em] [text-wrap:balance] rtl:font-extrabold rtl:leading-[1.34] rtl:tracking-normal"
          >
            {t("title")}
          </h1>
          <p className="l-lede mx-auto max-w-[48ch]">{t("description")}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-6 font-medium">
            <Link href={`/${locale}/`} className="underline underline-offset-4">
              {t("home")}
            </Link>
            <Link href={`/${locale}/docs/`} className="underline underline-offset-4">
              {t("docs")}
            </Link>
          </div>
          {/* The same message in the other language, for a reader who landed on the wrong one. */}
          <div lang={other} dir={other === "ar" ? "rtl" : "ltr"} className="mx-auto mt-12 max-w-[48ch] border-t pt-6 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">{o("title")}</p>
            <p className="mt-1">{o("description")}</p>
            <div className="mt-3 flex flex-wrap justify-center gap-4">
              <Link href={`/${other}/`} className="underline underline-offset-4">
                {o("home")}
              </Link>
              <Link href={`/${other}/docs/`} className="underline underline-offset-4">
                {o("docs")}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  )
}
