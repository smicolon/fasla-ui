import { NAVBAR_PATH } from "@/lib/pro-gallery"

/**
 * The launch-day switch for the docs' Blocks section and the two Pro pages of
 * the Docs section, "Install Pro blocks" (the Fasla Pro install guide) and
 * "Agent guide (Pro)": NEXT_PUBLIC_PRO_INSTALL_PAGE.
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
export const PRO_INSTALL_PATH = "/docs/install-pro-blocks/" as const

/** The Pro agent guide's route, behind the same switch. */
export const AGENT_GUIDE_PRO_PATH = "/docs/agent-guide-pro/" as const

/** The Free blocks install page's route, behind the Free blocks switch (NEXT_PUBLIC_FREE_BLOCKS). */
export const INSTALL_FREE_PAGE_PATH = "/docs/install-blocks/" as const

/** The "Get the Figma file" page's route, always built, last in the Docs sidebar. */
export const FIGMA_FILE_PATH = "/docs/get-the-figma-file/" as const

/**
 * The public Free Figma file, the only Figma link in this repository (the Pro
 * file is reachable from the dashboard's Purchases page alone). No node-id or
 * other query. scripts/check-free-only.mjs allows exactly this address.
 */
export const FIGMA_FREE_FILE_URL = "https://www.figma.com/design/aSuvZnw85cR9tYYylSezk8/Fasla-Free" as const

/** The free agent guide's route, always built. */
export const AGENT_GUIDE_PATH = "/docs/agent-guide/" as const

/** The Blocks section's message groups that only its server pages read. */
const SERVER_ONLY = ["blocksInstall", "agentGuidePro", "installFreeBlocks", "blocksGallery", "freeBlocks", "templates"] as const

/**
 * The messages handed to the browser, without the Blocks section's own text
 * (`docs.blocksGallery`) or the switched Docs pages' (`docs.blocksInstall`,
 * `docs.agentGuidePro`, `docs.installFreeBlocks`). Those pages render on the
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

/** The dashboard (the buy and sign-in pages), once NEXT_PUBLIC_PRO_INSTALL_PAGE is on. */
export const APP_URL = "https://fasla-app.smicolon.com" as const

/** The dashboard's buy page for a plan, in the page's language. */
export const buyLink = (locale: string, plan: "pro" | "team") => `${APP_URL}/${locale}/buy?plan=${plan}`

/** The dashboard's sign-in page, in the page's language. */
export const signInLink = (locale: string) => `${APP_URL}/${locale}/sign-in`

/**
 * Where the "Blocks" links go (the docs header, the home page's header and
 * footer, "Browse all blocks"): the first block page, Navbar's family page,
 * once the Free blocks switch is on, as "Components" opens the first component
 * page; else the Coming soon page. The Free blocks page (docs/free-blocks)
 * is built but linked from nowhere until the Pro blocks are out. The caller
 * passes the switch, written out as the variable's own test, so the bundler
 * sees a constant (see seo-routes.ts).
 */
export function blocksLink(locale: string, freeBlocksOn: boolean): string {
  return `/${locale}${freeBlocksOn ? NAVBAR_PATH : "/coming-soon/"}`
}

/**
 * Where the "Templates" links go (the docs header, the home page's header and
 * footer, "See all templates"): the templates page once the Free blocks switch
 * is on, else the Coming soon page. Passed the same way as blocksLink.
 */
export function templatesLink(locale: string, freeBlocksOn: boolean): string {
  return `/${locale}${freeBlocksOn ? "/docs/templates/" : "/coming-soon/"}`
}
