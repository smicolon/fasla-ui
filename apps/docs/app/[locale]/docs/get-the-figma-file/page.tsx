import { getTranslations, setRequestLocale } from "next-intl/server"
import { metadataForRoute } from "@/lib/seo-routes"
import { FIGMA_FILE_PATH, FIGMA_FREE_FILE_URL } from "@/lib/pro-install-page"
import type { Locale } from "@/i18n/routing"

/*
 * "Get the Figma file": how a buyer gets the Fasla Figma file. The file is
 * always built, with no switch. It names the dashboard's
 * Purchases page and links to nothing private. The one Figma address is the
 * public Free file's (lib/pro-install-page.ts); the Pro file has no link here.
 */
const STEPS = ["signIn", "purchases", "card", "figma"] as const

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return metadataForRoute(FIGMA_FILE_PATH, locale as Locale)
}

export default async function GetTheFigmaFilePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  // Static export: pin the locale or next-intl reads headers() and the
  // route drops out of the prerender.
  setRequestLocale(locale)
  const i = await getTranslations("docs.figmaFile")

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">{i("title")}</h1>
        <p className="text-xl text-muted-foreground">{i("lead")}</p>
      </div>

      <ol className="list-decimal space-y-3 ps-6 text-muted-foreground marker:font-medium marker:text-foreground">
        {STEPS.map((step) => (
          <li key={step} className="ps-1">
            {i(`steps.${step}`)}
          </li>
        ))}
      </ol>

      <div className="space-y-3">
        <a
          href={FIGMA_FREE_FILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fasla-red focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {i("free.open")}
          <span className="sr-only"> {i("free.newTab")}</span>
        </a>
        <p className="text-sm text-muted-foreground">{i.rich("free.duplicate", {
            // Figma's menu name is English in both languages: its own left-to-right unit, so an Arabic sentence never splits it.
            name: (chunks) => <bdi dir="ltr">{chunks}</bdi>,
          })}</p>
      </div>

      <p className="rounded-lg border border-border p-4 text-sm">{i("note")}</p>
    </div>
  )
}
