/**
 * The launch-day switch for the docs' Blocks section and its one page,
 * "Install blocks" (the Fasla Pro install guide): NEXT_PUBLIC_PRO_INSTALL_PAGE.
 *
 * In a build it is on only when the variable is "1"; `next dev` is always on
 * (next.config.mjs sets it). With it off the page file is not built
 * (next.config.mjs leaves its extension out), the route is not in the route
 * catalogue (seo-routes.ts), so not in the sidebar or the sitemap, and the
 * address answers 404.
 *
 * The variable is tested where it gates code (`process.env.NEXT_PUBLIC_... ===
 * "1"`), not through a shared constant: next.config.mjs inlines it, and the
 * bundler only drops the dead branch when it sees the constant in that module.
 */

/** The page's route, locale-agnostic like every catalogue path. */
export const PRO_INSTALL_PATH = "/docs/blocks/install/" as const

/** The Blocks section's message groups that only its server pages read. */
const SERVER_ONLY = ["blocksInstall", "blocksGallery", "freeBlocks"] as const

/**
 * The messages handed to the browser, without the Blocks section's own text
 * (`docs.blocksInstall`, `docs.blocksGallery`). Those pages render on the
 * server and hand their client parts only the labels they use; with the switch
 * off the text would otherwise sit in the HTML of every page of the site.
 */
export function clientMessages<T extends Record<string, unknown>>(messages: T): T {
  const docs = messages.docs
  if (!docs || typeof docs !== "object") return messages
  if (!SERVER_ONLY.some((key) => key in docs)) return messages
  const rest = { ...(docs as Record<string, unknown>) }
  for (const key of SERVER_ONLY) delete rest[key]
  return { ...messages, docs: rest }
}

/**
 * Where the docs header's "Blocks" link goes: the Install blocks page once the
 * switch is on, else the Coming soon page, as it was before the page existed.
 * The caller passes the switch, written out as the variable's own test, so the
 * bundler sees a constant (see seo-routes.ts).
 */
export function blocksLink(locale: string, enabled: boolean): string {
  return proSectionLink(locale, PRO_INSTALL_PATH, enabled)
}

/**
 * Where a link to one page of the Blocks or Templates section goes (a family
 * page such as /docs/blocks/hero/, or a template page): that page once the
 * switch is on, else the Coming soon page, since the page is not built. The
 * caller passes the switch the same way as for blocksLink.
 */
export function proSectionLink(locale: string, path: string, enabled: boolean): string {
  return `/${locale}${enabled ? path : "/coming-soon/"}`
}
