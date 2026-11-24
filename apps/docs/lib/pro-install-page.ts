/**
 * The launch-day switch for the docs' Blocks section and its one page,
 * "Install blocks" (the Fasla Pro install guide).
 *
 * On in `next dev`, so the page can be reviewed. In a build it is on only when
 * NEXT_PUBLIC_PRO_INSTALL_PAGE is "1": otherwise the page file is not built
 * (next.config.mjs leaves its extension out), and the route is left out of the
 * sidebar, the sitemap and the route catalogue, so the address answers 404.
 *
 * next.config.mjs applies the same rule, from its own copy in
 * `proInstallPageEnabled` below; keep the two in step.
 */
export const PRO_INSTALL_PAGE =
  process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" || process.env.NODE_ENV === "development"

/** The page's route, locale-agnostic like every catalogue path. */
export const PRO_INSTALL_PATH = "/docs/blocks/install/" as const

/**
 * The messages handed to the browser, without the page's own text
 * (`docs.blocksInstall`). The page renders on the server and needs none of it
 * in the client; with the switch off it would otherwise sit in the HTML of
 * every page of the site.
 */
export function clientMessages<T extends Record<string, unknown>>(messages: T): T {
  const docs = messages.docs
  if (!docs || typeof docs !== "object" || !("blocksInstall" in docs)) return messages
  const { blocksInstall: _serverOnly, ...rest } = docs as Record<string, unknown>
  return { ...messages, docs: rest }
}
