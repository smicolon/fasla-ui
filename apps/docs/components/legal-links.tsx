"use client"

import Link from "next/link"
import { useLocale, useTranslations } from "next-intl"
import { legalDocs, legalPath } from "@/lib/legal"
import { cn } from "@/lib/utils"

/**
 * The five legal pages as one row of links, in the page's language. Used by
 * the landing footer and the docs footer, so the Imprint is one click from
 * every page of the site. A client component: the docs layout renders before
 * its page pins the locale, and the provider already knows it.
 */
export function LegalLinks({ className }: { className?: string }) {
  const locale = useLocale()
  const t = useTranslations("legal")

  return (
    <nav aria-label={t("nav")} className={cn("flex flex-wrap gap-x-6 gap-y-2", className)}>
      {legalDocs.map((doc) => (
        <Link
          key={doc}
          href={legalPath(doc, locale)}
          className="rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {t(`${doc}.title`)}
        </Link>
      ))}
    </nav>
  )
}
