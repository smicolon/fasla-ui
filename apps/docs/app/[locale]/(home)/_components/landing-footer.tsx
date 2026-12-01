import Link from "next/link"
import { getLocale, getTranslations } from "next-intl/server"
import { LegalLinks } from "@/components/legal-links"
import { blocksLink } from "@/lib/pro-install-page"
import { FaslaMark } from "./fasla-mark"
import { landingLinks } from "./links"
import { Lockup } from "./lockup"

const footLink = "text-muted-foreground transition-colors hover:text-foreground"

/**
 * Lockup, the line about who builds Fasla, the links, the description that
 * replaced the photo credits, the legal links, and the big mark set in the
 * page's language.
 */
export async function LandingFooter() {
  const locale = await getLocale()
  const t = await getTranslations("landing.footer")
  const tn = await getTranslations("landing.nav")
  // The Free blocks page once its switch is on; Coming soon until then.
  const blocksHref = blocksLink(locale, process.env.NEXT_PUBLIC_FREE_BLOCKS === "1")

  // The rule sits on <footer>, outside .l-wrap, so it runs edge to edge.
  return (
    <footer className="overflow-hidden border-t border-border pt-14 text-sm text-muted-foreground">
      <div className="l-wrap">
        <div className="flex flex-wrap items-start justify-between gap-x-12 gap-y-6">
          <div>
            <Link href={`/${locale}/`} aria-label={tn("home")} className="inline-flex rounded-md">
              <Lockup height={28} />
            </Link>
            <p className="mt-3.5 max-w-[40ch]">{t("line")}</p>
            <p dir="ltr" className="mt-1 text-muted-foreground/80 rtl:text-end">
              {t("place")}
            </p>
          </div>
          <nav aria-label={t("nav")} className="flex flex-wrap gap-x-7 gap-y-2">
            <Link href={landingLinks.docs(locale)} className={footLink}>
              {tn("docs")}
            </Link>
            <Link href={landingLinks.components(locale)} className={footLink}>
              {tn("components")}
            </Link>
            <Link href={blocksHref} className={footLink}>
              {tn("blocks")}
            </Link>
            <Link href={landingLinks.templates(locale)} className={footLink}>
              {tn("templates")}
            </Link>
            <a href={landingLinks.github} target="_blank" rel="noopener noreferrer" className={footLink}>
              {tn("github")}
            </a>
          </nav>
        </div>
        <p className="mt-6 max-w-[90ch] text-xs text-muted-foreground">{t("credits")}</p>
        <LegalLinks className="mt-6 text-xs" />
        {/* Decorative: the page already names Fasla. The word is set in the
            page's language and leads its reading direction. At up to 300px with
            a 0.8 line height its glyph boxes reach about 70px above the block,
            over the legal links: pointer-events-none keeps it out of hit
            testing, so those links get the hover and the click. */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-14 flex select-none items-end gap-[.12em] pb-[.04em] text-[clamp(72px,19vw,300px)] font-bold leading-[.8] tracking-[-0.04em] text-foreground rtl:leading-none"
        >
          <FaslaMark className="mb-[.06em] size-[.7em] rtl:mb-[.2em]" />
          <span>{t("word")}</span>
        </div>
      </div>
    </footer>
  )
}
