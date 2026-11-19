import type { Locale } from "@/i18n/routing"

/**
 * The legal pages are drafts until Smicolon's managing director approves the
 * texts. While this is true every legal page shows the draft banner, carries
 * `noindex`, and stays out of the sitemap. At launch, set it to false here and
 * nowhere else.
 */
export const LEGAL_DRAFT = true

/** The five legal documents, in the order the footer lists them. */
export const legalDocs = ["terms", "license", "refund", "privacy", "imprint"] as const
export type LegalDoc = (typeof legalDocs)[number]

/** A legal page's path in one locale: /en/terms/, /ar/imprint/. */
export const legalPath = (doc: LegalDoc, locale: Locale | string) => `/${locale}/${doc}/`

/**
 * Old or other names that send the reader on to a legal page: the German
 * "Impressum" goes to the Imprint.
 */
export const legalAliases = { impressum: "imprint" } as const satisfies Record<string, LegalDoc>

/**
 * Bare paths with no locale, /terms or /impressum, open the English page:
 * the checkout and the emails that link here are in English, and a static
 * export has no middleware to read the reader's language.
 */
export const bareLegalRedirects: Record<string, string> = Object.fromEntries([
  ...legalDocs.map((doc) => [doc, legalPath(doc, "en")]),
  ...Object.entries(legalAliases).map(([alias, doc]) => [alias, legalPath(doc, "en")]),
])

/**
 * "19 November 2026" / "19 نوفمبر 2026", Western digits in both, as the site
 * writes numbers. Built from the parts, because ICU versions differ on the
 * Arabic separator (Node writes none, Bun a comma before the year).
 */
export function formatLegalDate(isoDate: string, locale: Locale | string): string {
  const parts = new Intl.DateTimeFormat(locale === "ar" ? "ar-u-nu-latn" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).formatToParts(new Date(`${isoDate}T00:00:00Z`))
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? ""
  return `${part("day")} ${part("month")} ${part("year")}`
}
