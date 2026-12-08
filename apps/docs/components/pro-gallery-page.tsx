import Link from "next/link"
import { Badge } from "@fasla-ui/ui/badge/badge"
import type { GalleryLabels } from "@/components/pro-gallery"

/*
 * The parts the Pro gallery's server pages share: the family pages
 * (/docs/blocks/<family>/) and the template pages (/docs/templates/<key>/).
 */

/** A translator for docs.blocksGallery, as next-intl's getTranslations returns it. */
type GalleryT = (key: string, values?: Record<string, string>) => string

/** The labels a gallery card needs, from docs.blocksGallery. */
export function galleryLabels(g: GalleryT): GalleryLabels {
  return {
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
    freeBadge: g("free.badge"),
    show: g("free.show"),
    preview: g("free.preview"),
    code: g("free.code"),
    codeLoading: g("free.codeLoading"),
    codeFailed: g("free.codeFailed"),
    previewUnavailable: g("free.previewUnavailable"),
  }
}

/** The page's heading and, when given, its label: Free, or Pro (template pages). */
export function GalleryHeading({ name, proBadge, freeBadge }: { name: string; proBadge?: string; freeBadge?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <h1 className="text-4xl font-bold">{name}</h1>
      {freeBadge ? (
        <Badge variant="soft" tone="success" size="md">
          {freeBadge}
        </Badge>
      ) : proBadge ? (
        <Badge variant="soft" tone="primary" size="md">
          {proBadge}
        </Badge>
      ) : null}
    </div>
  )
}

/** Coming soon, in the page's column, with a link to Install blocks. */
export function ComingSoon({ badge, title, body, link }: { badge: string; title: string; body: string; link: { href: string; label: string } }) {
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
