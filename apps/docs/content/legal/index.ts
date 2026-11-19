import type { MDXContent } from "mdx/types"
import type { Locale } from "@/i18n/routing"
import type { LegalDoc } from "@/lib/legal"

import * as enTerms from "./en/terms.mdx"
import * as enLicense from "./en/license.mdx"
import * as enRefund from "./en/refund.mdx"
import * as enPrivacy from "./en/privacy.mdx"
import * as enImprint from "./en/imprint.mdx"
import * as arTerms from "./ar/terms.mdx"
import * as arLicense from "./ar/license.mdx"
import * as arRefund from "./ar/refund.mdx"
import * as arPrivacy from "./ar/privacy.mdx"
import * as arImprint from "./ar/imprint.mdx"

/**
 * One MDX file per document and language. Each holds the text and its own
 * `lastUpdated` date, so a new version of a document is a swap of its file.
 */
export type LegalText = { default: MDXContent; lastUpdated: string }

export const legalTexts: Record<Locale, Record<LegalDoc, LegalText>> = {
  en: { terms: enTerms, license: enLicense, refund: enRefund, privacy: enPrivacy, imprint: enImprint },
  ar: { terms: arTerms, license: arLicense, refund: arRefund, privacy: arPrivacy, imprint: arImprint },
} as Record<Locale, Record<LegalDoc, LegalText>>
