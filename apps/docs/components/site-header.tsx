"use client"

import Link from "next/link"
import Image from "next/image"
import { useLocale, useTranslations } from "next-intl"
import { Button } from "@fasla-ui/ui/button/button"
import { ThemeToggle } from "./theme-toggle"
import { LocaleSwitcher } from "./locale-switcher"
import { MobileMenuButton, MobileMenuPanel, useMobileMenu } from "./mobile-menu"
import { localeDirection, type Locale } from "@/i18n/routing"
import { blocksLink, signInLink, templatesLink } from "@/lib/pro-install-page"
import { bodyButtonRadius } from "@/lib/launch-buttons"
import { cn } from "@/lib/utils"

/**
 * The docs header's bar on launch day: a 16px corner radius and 14px between the
 * bar's edge and its content on all four sides. The 14px is the 1px border plus
 * the padding: 13px at the sides; at the top and bottom 13px below `sm`, where
 * the 36px controls are the tallest content, and 11px from `sm`, where the 32px
 * Get started and Sign in buttons sit centred in that 36px row (2px more each side).
 * Kept in this file, not in lib/, because Tailwind only scans app/ and components/ for class names.
 */
const HEADER_BAR = "rounded-[16px] px-[13px] py-[13px] sm:py-[11px]"

export function SiteHeader() {
  const menu = useMobileMenu("mobile-menu")
  const t = useTranslations("nav")
  const locale = useLocale() as Locale
  const dir = localeDirection[locale]
  // The lockup leads the reading direction: left in LTR, right in RTL (§09).
  const lockup = dir === "rtl" ? "rtl" : "ltr"
  const p = (path: string) => `/${locale}${path}`
  // Blocks opens the Free blocks page, Templates the templates page, once the
  // Free blocks switch is on (lib/pro-install-page.ts); until then Coming soon.
  const blocksHref = blocksLink(locale, process.env.NEXT_PUBLIC_FREE_BLOCKS === "1")
  const templatesHref = templatesLink(locale, process.env.NEXT_PUBLIC_FREE_BLOCKS === "1")
  // Launch day (NEXT_PUBLIC_PRO_INSTALL_PAGE=1): a Sign in link to the dashboard beside "Get started".
  const signInHref = process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? signInLink(locale) : null
  // Get started: the docs today; the plans (#pricing on the home page) on launch day.
  const startHref = process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? p("/#pricing") : p("/docs")

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={cn(
          "flex items-center gap-2 border border-border/40 bg-background/80 shadow-lg shadow-foreground/5 backdrop-blur-md",
          // Launch day: 16px corners and 14px from the bar's edge to its content (HEADER_BAR above).
          signInHref ? HEADER_BAR : "rounded-full px-3 sm:px-4 py-2"
        )}
      >
        {/* Logo */}
        <Link
          href={p("")}
          aria-label={t("home")}
          className="flex items-center pe-4 sm:pe-6 border-e border-border/40 me-1 sm:me-2"
        >
          {/* Drawn lockup, never re-set type (§11). 30px tall = 93px wide, above the
              90px minimum (§10). Wordmark is ink on light, white on dark (§08). */}
          <Image
            src={`/brand/fasla-lockup-${lockup}.svg`}
            alt={t("home")}
            width={93}
            height={30}
            priority
            className="h-[26px] w-auto sm:h-[30px] dark:hidden"
          />
          <Image
            src={`/brand/fasla-lockup-${lockup}-onDark.svg`}
            alt={t("home")}
            width={93}
            height={30}
            priority
            className="hidden h-[26px] w-auto sm:h-[30px] dark:block"
          />
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          <Link
            href={p("/docs")}
            className="px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground rounded-full hover:bg-accent lg:px-3"
          >
            {t("docs")}
          </Link>
          <Link
            href={p("/docs/components/button")}
            className="px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground rounded-full hover:bg-accent lg:px-3"
          >
            {t("components")}
          </Link>
          <Link
            href={blocksHref}
            className="px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground rounded-full hover:bg-accent lg:px-3"
          >
            {t("blocks")}
          </Link>
          <Link
            href={templatesHref}
            className="px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground rounded-full hover:bg-accent lg:px-3"
          >
            {t("templates")}
          </Link>
          <Link
            href="https://github.com/smicolon/fasla-ui"
            target="_blank"
            rel="noopener noreferrer"
            className="px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground rounded-full hover:bg-accent lg:px-3"
          >
            {t("github")}
          </Link>
        </div>

        {/* Right: Theme + Get Started + Mobile Menu */}
        <div className="flex items-center gap-1 sm:gap-2 ps-1 sm:ps-2 border-s border-border/40">
          <LocaleSwitcher />
          <ThemeToggle />
          {signInHref ? (
            <>
              {/* Launch day: a solid primary Get started to the plans, and an outline primary Sign in to the dashboard. */}
              <Button asChild size="sm" className={cn("hidden sm:inline-flex", bodyButtonRadius)}>
                <Link href={startHref}>{t("getStarted")}</Link>
              </Button>
              <Button asChild variant="outline" tone="primary" size="sm" className={cn("hidden bg-transparent sm:inline-flex", bodyButtonRadius)}>
                <a href={signInHref}>{t("signIn")}</a>
              </Button>
            </>
          ) : (
            <Link
              href={startHref}
              className="hidden sm:inline-flex items-center justify-center rounded-full border border-foreground px-4 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              {t("getStarted")}
            </Link>
          )}

          {/* Mobile Menu Button */}
          <MobileMenuButton
            menu={menu}
            label={t("toggleMenu")}
            className={cn(
              "md:hidden inline-flex items-center justify-center rounded-full p-2 text-muted-foreground hover:bg-accent hover:text-foreground transition-colors",
              signInHref && bodyButtonRadius
            )}
          />
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <MobileMenuPanel
        menu={menu}
        links={[
          { href: p("/docs"), label: t("docs") },
          { href: p("/docs/components/button"), label: t("components") },
          { href: blocksHref, label: t("blocks") },
          { href: templatesHref, label: t("templates") },
          { href: "https://github.com/smicolon/fasla-ui", label: t("github"), newTab: true },
        ]}
        cta={{ href: startHref, label: t("getStarted") }}
        secondary={signInHref ? { href: signInHref, label: t("signIn") } : undefined}
        className="md:hidden absolute inset-x-4 top-full mt-2 rounded-2xl border border-border/40 bg-background shadow-lg p-4 animate-in fade-in slide-in-from-top-2"
      />
    </header>
  )
}
