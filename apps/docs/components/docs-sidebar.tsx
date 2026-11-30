"use client"

import { useEffect, useId, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLocale, useTranslations } from "next-intl"
import { Badge } from "@fasla-ui/ui/badge/badge"
import { cn } from "@/lib/utils"
import { blocksRoutes, componentRouteGroups, freeFamilyPageRoutes, freeRoutes, routeText } from "@/lib/seo-routes"
import { docsSection } from "@/lib/docs-sections"
import { GALLERY_TEMPLATES, NAVBAR_PATH, TEMPLATES_INDEX_PATH, previewBase, sidebarShowsBlocksPath } from "@/lib/pro-gallery"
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
 * The Blocks section's links with the Pro switch: Install blocks and the
 * families that are live (lib/pro-gallery.ts, sidebarShowsBlocksPath). The
 * status lives on the preview host, so its manifest is read once the section
 * has Pro routes.
 */
function useProBlocksLinks() {
  // Written out here so the build inlines it.
  const base = previewBase(process.env.NEXT_PUBLIC_PRO_PREVIEW_URL)
  const [manifest, setManifest] = useState<unknown | null>(null)

  useEffect(() => {
    if (!base || blocksRoutes.length === 0) return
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

  return blocksRoutes.filter((route) => sidebarShowsBlocksPath(route.path, base, manifest))
}

/**
 * The Blocks section's links with the Pro switch: Install blocks, then the Free
 * blocks page, then Navbar's family page (free in full, so not a Pro route),
 * then the live families.
 */
function withFreeBlocks<T extends { path: string }>(links: T[]): (T | (typeof freeRoutes)[number] | (typeof freeFamilyPageRoutes)[number])[] {
  const at = links.findIndex((route) => route.path === PRO_INSTALL_PATH) + 1
  const navbar = freeFamilyPageRoutes.filter((route) => route.path === NAVBAR_PATH)
  return [...links.slice(0, at), ...freeRoutes, ...navbar, ...links.slice(at)]
}

type NavItem = { path: string; title: React.ReactNode; badge?: "free" | "soon"; external?: boolean }
type NavGroup = { title: string; items: NavItem[] }

/**
 * The sidebar of one section only (lib/docs-sections.ts), chosen by the
 * page's address: Docs (Introduction, Installation), Components (UI primitives
 * and Effects), Blocks (with the Free blocks switch alone, the family pages,
 * Navbar first; with the Pro switch, Install blocks, Free blocks and the live
 * families, as before), or Templates (Mahaam, then the five on their way,
 * which open the Coming soon page). The phone's menu shows the same list.
 */
function DocsNav() {
  const pathname = usePathname()
  const locale = useLocale() as Locale
  const t = useTranslations("docs.sidebar")
  const section = docsSection(pathname)
  const proBlocks = useProBlocksLinks()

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

  const groups: NavGroup[] =
    section === "components"
      ? componentRouteGroups.map((group) => ({
          title: categoryKeys[group.category] ? t(categoryKeys[group.category]) : group.category,
          items: group.routes.map((route) => ({
            path: route.path,
            // Component names on /ar/ are Arabic with the English in parentheses.
            title: <SidebarLabel text={routeText(route, locale).h1} />,
          })),
        }))
      : section === "blocks"
        ? [
            {
              title: t("blocks"),
              // With the Free blocks switch alone (no Pro routes): one item per
              // family page, Navbar first. With the Pro switch: as before.
              items: (blocksRoutes.length === 0 ? freeFamilyPageRoutes : withFreeBlocks(proBlocks)).map((route) => ({
                path: route.path,
                title: routeText(route, locale).h1,
              })),
            },
          ]
        : section === "templates"
          ? [
              {
                title: t("templates"),
                // The templates page, then Mahaam, then the five on their way: their own pages stay unlinked.
                items: [
                  { path: TEMPLATES_INDEX_PATH, title: t("allTemplates") },
                  ...[...GALLERY_TEMPLATES.filter((template) => template.free), ...GALLERY_TEMPLATES.filter((template) => !template.free)].map(
                    (template): NavItem =>
                      template.free
                        ? { path: template.path, title: locale === "ar" ? template.ar : template.name, badge: "free" }
                        : { path: "/coming-soon/", title: locale === "ar" ? template.ar : template.name, badge: "soon", external: true },
                  ),
                ],
              },
            ]
          : [
              {
                title: t("gettingStarted"),
                items: [
                  { title: t("introduction"), path: "/docs/" },
                  { title: t("installation"), path: "/docs/installation/" },
                ],
              },
            ]

  return (
    <>
      <nav className="space-y-6" data-docs-section={section}>
        {groups.map((group) => (
          <div key={group.title} className="space-y-2">
            <h4 className="text-sm font-semibold text-foreground">{group.title}</h4>
            <ul className="space-y-1">
              {group.items.map((item, index) => {
                const active = !item.external && isActive(item.path)
                return (
                  <li key={`${item.path}-${index}`}>
                    <Link
                      href={p(item.path)}
                      aria-current={active ? "page" : undefined}
                      className={cn(linkClass(active), item.badge && "flex items-center gap-2")}
                    >
                      {item.title}
                      {item.badge === "free" ? (
                        <Badge variant="soft" tone="success" size="sm">
                          {t("free")}
                        </Badge>
                      ) : item.badge === "soon" ? (
                        <Badge variant="soft" tone="primary" size="sm">
                          {t("soon")}
                        </Badge>
                      ) : null}
                    </Link>
                  </li>
                )
              })}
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
