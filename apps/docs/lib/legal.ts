import type { Locale } from "@/i18n/routing"

/**
 * The legal pages' draft state. While it is true every legal page carries
 * `noindex` and stays out of the sitemap. The texts were approved on 30
 * November 2026 and are final, so it is false, and the draft banner is gone;
 * set it here and nowhere else.
 */
export const LEGAL_DRAFT = false

/** The five legal documents, in the order the footer lists them. */
export const legalDocs = ["terms", "license", "refund", "privacy", "imprint"] as const
export type LegalDoc = (typeof legalDocs)[number]

/** A legal page's path in one locale: /en/terms/, /ar/imprint/. */
export const legalPath = (doc: LegalDoc, locale: Locale | string) => `/${locale}/${doc}/`

/**
 * Each document's section anchors, in order: "s" + the section number + a
 * fixed English slug, the same in both languages ("#s12-liability"). The
 * heading text can change, a CONFIRM can go, and the link still lands. The
 * Imprint has no numbered sections, so its anchors are slugs alone.
 */
export const legalSectionIds: Record<LegalDoc, readonly string[]> = {
  terms: [
    "s1-about", "s2-account", "s3-purchases", "s4-delivery", "s5-license", "s6-lifetime-access",
    "s7-acceptable-use", "s8-support", "s9-refunds", "s10-intellectual-property", "s11-third-parties",
    "s12-liability", "s13-termination", "s14-changes", "s15-governing-law", "s16-contact",
  ],
  license: [
    "s1-scope", "s2-grant", "s3-users", "s4-end-products", "s5-restrictions", "s6-ownership",
    "s7-updates", "s8-termination", "s9-liability", "s10-contact",
  ],
  refund: [
    "s1-scope", "s2-purchases", "s3-delivery", "s4-general-policy", "s5-exceptions", "s6-withdrawal",
    "s7-business-customers", "s8-upgrades", "s9-after-refund", "s10-how-to-ask", "s11-chargebacks",
    "s12-changes", "s13-contact",
  ],
  privacy: [
    "s1-controller", "s2-data", "s3-legal-basis", "s4-recipients", "s5-transfers", "s6-retention",
    "s7-cookies", "s8-rights", "s9-security", "s10-children-changes-contact",
  ],
  imprint: ["company-data", "contact", "dispute-resolution"],
}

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
