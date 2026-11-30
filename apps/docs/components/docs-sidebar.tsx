"use client"

import { useEffect, useId, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLocale, useTranslations } from "next-intl"
import { Badge } from "@fasla-ui/ui/badge/badge"
import { cn } from "@/lib/utils"
import { blocksRoutes, componentRouteGroups, freeFamilyPageRoutes, freeRoutes, routeText, templatesRoutes } from "@/lib/seo-routes"
import { GALLERY_TEMPLATES, TEMPLATES_INDEX_PATH, previewBase, sidebarShowsBlocksPath, sidebarShowsTemplatePath } from "@/lib/pro-gallery"
import { PRO_INSTALL_PATH } from "@/lib/pro-install-page"
import type { Locale } from "@/i18n/routing"

/** Category keys as they appear in seo-routes, mapped to message keys. */
const categoryKeys: Record<string, string> = {
  "UI Primitives": "primitives",
  Effects: "effects",
}

/**
 * An Arabic name with the English in parentheses, "حقل الإدخال الرقمي (Input
 * Number)", with the English kept whole: a wrapped line never splits it, and
 * <bdi> keeps its brackets the right way round. Any other name as it is.
 */
export function SidebarLabel({ text }: { text: string }) {
  const match = text.match(/^(.*\S)\s*(\([^()]*[A-Za-z][^()]*\))$/)
  if (!match) return text
  return (
    <>
      {match[1]} <bdi className="whitespace-nowrap">{match[2]}</bdi>
    </>
  )
}

/**
 * The Blocks and Templates sections' links: Install blocks and the families
 * that are live (lib/pro-gallery.ts, sidebarShowsBlocksPath), and the templates
 * that are live (sidebarShowsTemplatePath). The status lives on the preview
 * host, so its manifest is read once the sections are on.
 */
function useProSectionLinks() {
  // Written out here so the build inlines it.
  const base = previewBase(process.env.NEXT_PUBLIC_PRO_PREVIEW_URL)
  const [manifest, setManifest] = useState<unknown | null>(null)

  useEffect(() => {
    if (!base || (blocksRoutes.length === 0 && templatesRoutes.length === 0)) return
    let cancelled = false
    fetch(`${base}/manifest.json`, { credentials: "omit" })
      .then((response) => (response.ok ? response.json() : null))
      .then((value: unknown) => {
        if (!cancelled && value) setManifest(value)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [base])

  return {
    blocks: blocksRoutes.filter((route) => sidebarShowsBlocksPath(route.path, base, manifest)),
    templates: templatesRoutes.filter((route) => sidebarShowsTemplatePath(route.path, base, manifest)),
  }
}

/** The Blocks section's links with the Free blocks page right after Install blocks (first when there is none). */
function withFreeBlocks<T extends { path: string }>(links: T[]): (T | (typeof freeRoutes)[number])[] {
  const at = links.findIndex((route) => route.path === PRO_INSTALL_PATH) + 1
  return [...links.slice(0, at), ...freeRoutes, ...links.slice(at)]
}

function DocsNav() {
  const pathname = usePathname()
  const locale = useLocale() as Locale
  const t = useTranslations("docs.sidebar")

  // Every route in the catalogue is locale-agnostic, so the prefix is added
  // here. Without it each link drops the locale and 404s.
  const p = (path: string) => `/${locale}${path}`.replace(/\/{2,}/g, "/")

  const isActive = (path: string) => {
    const href = p(path)
    return pathname === href || `${pathname}/` === href || pathname === href.replace(/\/$/, "")
  }

  const linkClass = (active: boolean) =>
    cn(
      "block rounded-md px-2 py-1.5 text-sm transition-colors",
      active
        ? "bg-fasla-red/10 text-fasla-red font-medium"
        : "text-muted-foreground hover:bg-accent hover:text-foreground",
    )

  const groups = componentRouteGroups
  const { blocks: blocksLinks, templates: templatesLinks } = useProSectionLinks()

  // With the Free blocks switch alone (no Pro routes): one item per family
  // page (Navbar first), each with its free Types, and one Templates item that
  // opens the templates page. With the Pro switch too, the sections as before.
  const freeOnly = blocksRoutes.length === 0 && freeFamilyPageRoutes.length > 0
  const blocksItems: { path: string; title: string }[] = freeOnly
    ? freeFamilyPageRoutes.map((route) => ({ path: route.path, title: routeText(route, locale).h1 }))
    : withFreeBlocks(blocksLinks).map((route) => ({ path: route.path, title: routeText(route, locale).h1 }))
  const templatesItems: { path: string; title: string; free?: boolean }[] = freeOnly
    ? [{ path: TEMPLATES_INDEX_PATH, title: t("allTemplates") }]
    : templatesLinks.map((route) => ({
        path: route.path,
        title: routeText(route, locale).h1,
        free: GALLERY_TEMPLATES.some((template) => template.path === route.path && template.free),
      }))

  const gettingStarted = [
    { title: t("introduction"), path: "/docs/" },
    { title: t("installation"), path: "/docs/installation/" },
  ]

  return (
    <>
      <nav className="space-y-6">
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-foreground">{t("gettingStarted")}</h4>
          <ul className="space-y-1">
            {gettingStarted.map((item) => (
              <li key={item.path}>
                <Link
                  href={p(item.path)}
                  aria-current={isActive(item.path) ? "page" : undefined}
                  className={linkClass(isActive(item.path))}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* The Blocks and Templates sections are behind the launch-day switch
            (lib/pro-install-page.ts): while it is off there are no routes and
            no section at all. */}
        {/* The Free blocks page comes right after Install blocks; it has its
            own switch (lib/free-blocks.ts), so with only that one on the
            section holds it alone. */}
        {(blocksRoutes.length > 0 || freeRoutes.length > 0) && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-foreground">{t("blocks")}</h4>
            <ul className="space-y-1">
              {blocksItems.map((item) => (
                <li key={item.path}>
                  <Link
                    href={p(item.path)}
                    aria-current={isActive(item.path) ? "page" : undefined}
                    className={linkClass(isActive(item.path))}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Only live templates; with none live, no Templates section. With
            the Free blocks switch alone, one item: the templates page. */}
        {templatesItems.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-foreground">{t("templates")}</h4>
            <ul className="space-y-1">
              {templatesItems.map((item) => (
                <li key={item.path}>
                  <Link
                    href={p(item.path)}
                    aria-current={isActive(item.path) ? "page" : undefined}
                    className={cn(linkClass(isActive(item.path)), "flex items-center gap-2")}
                  >
                    {item.title}
                    {item.free ? (
                      <Badge variant="soft" tone="success" size="sm">
                        {t("free")}
                      </Badge>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {groups.map((group) => (
          <div key={group.category} className="space-y-2">
            <h4 className="text-sm font-semibold text-foreground">
              {categoryKeys[group.category] ? t(categoryKeys[group.category]) : group.category}
            </h4>
            <ul className="space-y-1">
              {group.routes.map((route) => (
                <li key={route.path}>
                  {/* Component names on /ar/ are Arabic with the English in
                      parentheses. */}
                  <Link
                    href={p(route.path)}
                    aria-current={isActive(route.path) ? "page" : undefined}
                    className={linkClass(isActive(route.path))}
                  >
                    <SidebarLabel text={routeText(route, locale).h1} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Storybook is copied in at build time and sits outside the locale tree. */}
      <div className="mt-8 border-t border-border/40 pt-6">
        <Link
          href="/components"
          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {t("playground")}
        </Link>
      </div>
    </>
  )
}

/**
 * The docs navigation. From lg it is the sticky first column of the docs grid
 * (the start side, so the right in Arabic); below lg it collapses into a
 * disclosure button above the page content.
 */
export function DocsSidebar() {
  const pathname = usePathname()
  const t = useTranslations("docs.sidebar")
  const [open, setOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  // A link inside the panel navigates; close it once the new page is in.
  useEffect(() => setOpen(false), [pathname])

  // Esc closes the panel and hands focus back to its button.
  useEffect(() => {
    if (!open) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return
      setOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [open])

  return (
    <>
      <div className="border-b border-border/40 py-3 lg:hidden">
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={panelId}
          className="inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fasla-red"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
          {t("menu")}
        </button>
        {open && (
          <div id={panelId} className="max-h-[60vh] overflow-y-auto pb-2 pt-4">
            <DocsNav />
          </div>
        )}
      </div>

      <aside className="sticky top-20 hidden max-h-[calc(100vh-5rem)] overflow-y-auto border-e border-border/40 py-8 pe-6 lg:block">
        <DocsNav />
      </aside>
    </>
  )
}
