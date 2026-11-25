import Link from "next/link"
import { notFound } from "next/navigation"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { Badge } from "@fasla-ui/ui/badge/badge"
import { ProGallery } from "@/components/pro-gallery"
import { metadataForRoute } from "@/lib/seo-routes"
import { GALLERY_FAMILIES, familyKey, galleryFamily, previewBase } from "@/lib/pro-gallery"
import { PRO_INSTALL_PATH } from "@/lib/pro-install-page"
import type { Locale } from "@/i18n/routing"

/*
 * A Fasla Pro block family's gallery: every Type live, in a frame from the
 * preview host, with no code. The file is `page.pro.tsx`, so it is built only
 * when the launch-day switch is on (next.config.mjs, lib/pro-install-page.ts).
 */

export function generateStaticParams() {
  return GALLERY_FAMILIES.map(({ path }) => ({ family: familyKey(path) }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ locale: string; family: string }> }) {
  const { locale, family } = await params
  const entry = galleryFamily(family)
  if (!entry) notFound()
  return metadataForRoute(entry.path, locale as Locale)
}

export default async function BlockFamilyPage({ params }: { params: Promise<{ locale: string; family: string }> }) {
  const { locale, family } = await params
  // Static export: pin the locale or next-intl reads headers().
  setRequestLocale(locale)
  const entry = galleryFamily(family)
  if (!entry) notFound()

  const g = await getTranslations("docs.blocksGallery")
  const soon = await getTranslations("landing.soon")
  // Written out here so the build inlines it: empty means Coming soon.
  const base = previewBase(process.env.NEXT_PUBLIC_PRO_PREVIEW_URL)

  const soonPanel = (
    <ComingSoon
      badge={soon("badge")}
      title={soon("title")}
      body={g("soon.body")}
      link={{ href: `/${locale}${PRO_INSTALL_PATH}`, label: g("soon.link") }}
    />
  )

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-4xl font-bold">{locale === "ar" ? entry.ar : entry.name}</h1>
          <Badge variant="soft" tone="primary" size="md">
            {g("proBadge")}
          </Badge>
        </div>
        <p className="text-xl text-muted-foreground">
          {g(`lead.${entry.messages}`)} {g("try")}
        </p>
      </div>

      {base ? (
        <ProGallery
          base={base}
          family={familyKey(entry.path)}
          locale={locale === "ar" ? "ar" : "en"}
          soon={soonPanel}
          labels={{
            proBadge: g("proBadge"),
            getCode: g("getCode"),
            newTab: g("newTab"),
            viewport: g("viewport.label"),
            desktop: g("viewport.desktop"),
            tablet: g("viewport.tablet"),
            phone: g("viewport.phone"),
            theme: g("theme.label"),
            light: g("theme.light"),
            dark: g("theme.dark"),
            language: g("language.label"),
            frameTitle: g("frameTitle", { name: "{name}" }),
            loading: g("loading"),
            loadFailed: g("loadFailed"),
            retry: g("retry"),
          }}
        />
      ) : (
        soonPanel
      )}
    </div>
  )
}

function ComingSoon({ badge, title, body, link }: { badge: string; title: string; body: string; link: { href: string; label: string } }) {
  return (
    <section aria-labelledby="soon-title" className="rounded-xl border border-border px-6 py-12 text-center">
      <Badge variant="soft" tone="primary" size="md" className="mb-4">
        {badge}
      </Badge>
      <h2 id="soon-title" className="text-2xl font-semibold">
        {title}
      </h2>
      <p className="mx-auto mt-2 max-w-[48ch] text-muted-foreground">{body}</p>
      <Link href={link.href} className="mt-6 inline-block font-medium underline underline-offset-4">
        {link.label}
      </Link>
    </section>
  )
}
