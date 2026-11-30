import type { Metadata, ResolvingMetadata } from "next"
import type { MDXComponents } from "mdx/types"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { Alert, AlertDescription, AlertTitle } from "@fasla-ui/ui/alert/alert"
import { DocsToc } from "@/components/docs-toc"
import { legalTexts } from "@/content/legal"
import { locales, type Locale } from "@/i18n/routing"
import { arabicChildren } from "@/lib/arabic-runs"
import { LEGAL_DRAFT, formatLegalDate, legalPath, legalSectionIds, type LegalDoc } from "@/lib/legal"
import { SITE_URL } from "@/lib/seo-routes"
import { cn } from "@/lib/utils"
import { LandingFooter } from "./landing-footer"
import { LandingNav } from "./landing-nav"
import { FlipSettled } from "./locale-flip"

/**
 * Title, description, a canonical of its own and the other language. While
 * the texts are drafts (LEGAL_DRAFT), search engines are told not to index
 * them; the sitemap leaves them out on the same switch.
 */
export async function legalMetadata(
  doc: LegalDoc,
  params: Promise<{ locale: string }>,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale: locale as Locale, namespace: `legal.${doc}` })
  const url = (l: string) => new URL(legalPath(doc, l), SITE_URL).toString()
  const { openGraph } = await parent
  const title = t("meta")

  return {
    title,
    description: t("description"),
    robots: LEGAL_DRAFT ? { index: false, follow: true } : undefined,
    alternates: { canonical: url(locale), languages: Object.fromEntries(locales.map((l) => [l, url(l)])) },
    openGraph: { title, description: t("description"), url: url(locale), images: openGraph?.images },
  }
}

/**
 * The banner's text in light mode: the warning amber mixed toward the
 * foreground, so it reads at more than 4.5:1 on the soft amber ground (plain
 * --warning is about 3.2:1). Dark mode keeps the Alert's own colour.
 */
const draftInk = "text-[color:color-mix(in_oklch,var(--warning)_55%,var(--foreground))] dark:text-warning"

/** The page's own classes for what the MDX renders, so a text file needs no markup. */
const baseProse: MDXComponents = {
  h2: ({ className, ...props }) => (
    <h2
      className={cn(
        "mt-14 scroll-mt-24 text-[length:clamp(20px,2vw,24px)] font-semibold leading-snug tracking-[-0.01em] text-foreground first:mt-0 rtl:tracking-normal",
        className
      )}
      {...props}
    />
  ),
  // A subsection inside a numbered section (Privacy 2, "Waitlist"): no number, no anchor of its own.
  h3: ({ className, ...props }) => (
    <h3 className={cn("mt-8 text-lg font-semibold leading-snug text-foreground rtl:tracking-normal", className)} {...props} />
  ),
  p: (props) => <p className="mt-4 text-pretty" {...props} />,
  ul: (props) => <ul className="mt-4 list-disc space-y-2.5 ps-6 marker:text-muted-foreground" {...props} />,
  ol: (props) => <ol className="mt-4 list-decimal space-y-2.5 ps-6 marker:text-muted-foreground" {...props} />,
  li: (props) => <li className="ps-1" {...props} />,
  strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
  a: ({ href = "", ...props }) => {
    const external = /^https?:/.test(href)
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="break-words font-medium text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-current focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        {...props}
      />
    )
  },
  // Tables wrap to the screen: every cell stays readable on a phone, and a long
  // email breaks rather than pushing a column out of the frame.
  table: (props) => (
    <div className="mt-5 overflow-x-auto rounded-xl border border-border">
      <table className="w-full border-collapse text-start text-[15px] leading-6 max-sm:text-sm" {...props} />
    </div>
  ),
  th: (props) => (
    <th
      className="border-b border-border bg-muted/50 px-4 py-2.5 text-start align-top font-medium text-foreground [overflow-wrap:anywhere] max-sm:px-3"
      {...props}
    />
  ),
  td: (props) => (
    <td
      className="border-t border-border px-4 py-3 align-top [overflow-wrap:anywhere] first:font-medium first:text-foreground max-sm:px-3"
      {...props}
    />
  ),
}

/**
 * The components for one render of one document. Each h2 takes the next id
 * from legalSectionIds, so its anchor does not depend on its words. Arabic
 * pages also pass each text node through arabicRuns: Latin addresses and
 * names with a comma are isolated left to right, and a waw glued to a Latin
 * word gets its space. The MDX files stay word for word as approved.
 */
function proseFor(locale: string, doc: LegalDoc): MDXComponents {
  type Tag = (props: { children?: React.ReactNode; id?: string }) => React.ReactNode
  const wrapped: Record<string, Tag> = { ...(baseProse as Record<string, Tag>) }
  if (locale === "ar") {
    for (const tag of ["p", "li", "td", "th", "strong", "h2", "h3"]) {
      const Base = wrapped[tag]
      wrapped[tag] = ({ children, ...props }) => <Base {...props}>{arabicChildren(children)}</Base>
    }
  }
  const ids = legalSectionIds[doc]
  let section = 0
  const Heading = wrapped.h2
  wrapped.h2 = (props) => <Heading {...props} id={ids[section++] ?? props.id} />
  return wrapped as MDXComponents
}

/**
 * One legal document: the landing page's nav and footer, the title, the date
 * of the text, the draft banner while LEGAL_DRAFT holds, the text from its MDX
 * file, and the contents beside it on wide screens. The language switch in
 * the nav swaps only the locale, so the reader stays on the same document.
 */
export async function LegalPage({ doc, params }: { doc: LegalDoc; params: Promise<{ locale: string }> }) {
  const { locale } = await params
  // Static export: pin the locale or next-intl reads headers() and the
  // route drops out of the prerender.
  setRequestLocale(locale)
  const t = await getTranslations("legal")
  const text = legalTexts[locale as Locale][doc]
  const Text = text.default

  return (
    <div className="l-page flex min-h-screen flex-col">
      <FlipSettled />
      <LandingNav />

      <main id="top" className="flex-1">
        <div className="l-wrap pb-[var(--l-section)] pt-12 sm:pt-20">
          <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_200px] xl:gap-16">
            <article className="min-w-0 max-w-[72ch]" data-docs-content>
              <header data-toc-ignore>
                <h1 className="text-[length:clamp(36px,5vw,56px)] font-bold leading-[1.08] tracking-[-0.035em] [text-wrap:balance] rtl:font-extrabold rtl:leading-[1.3] rtl:tracking-normal">
                  {t(`${doc}.title`)}
                </h1>
                <p className="mt-4 text-sm text-muted-foreground">
                  <time dateTime={text.lastUpdated}>
                    {t("lastUpdated", { date: formatLegalDate(text.lastUpdated, locale) })}
                  </time>
                </p>
                {LEGAL_DRAFT && (
                  <Alert variant="warning" type="soft" className="mt-8">
                    <AlertTitle className={draftInk}>{t("draft.title")}</AlertTitle>
                    <AlertDescription className={draftInk}>{t("draft.description")}</AlertDescription>
                  </Alert>
                )}
              </header>

              <div className="mt-12 text-base leading-7 text-[color:var(--l-fg-2)] sm:text-[17px] sm:leading-[1.75]">
                <Text components={proseFor(locale, doc)} />
              </div>
            </article>
            <DocsToc />
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  )
}
