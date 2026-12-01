/**
 * The docs' four sections, one per header link: Docs (Introduction and
 * Installation), Components, Blocks and Templates. The sidebar shows only the
 * section the page belongs to, decided by its address, so a family page
 * reached from a home page card shows the Blocks list, and a template page the
 * Templates list.
 */
export type DocsSection = "docs" | "components" | "blocks" | "templates"

/** The section of a docs address, with or without its locale prefix (/en/docs/blocks/hero/ → "blocks"). */
export function docsSection(pathname: string): DocsSection {
  const path = pathname.replace(/^\/(en|ar)(?=\/|$)/, "")
  if (/^\/docs\/components(\/|$)/.test(path)) return "components"
  if (/^\/docs\/(blocks|free-blocks)(\/|$)/.test(path)) return "blocks"
  if (/^\/docs\/templates(\/|$)/.test(path)) return "templates"
  return "docs"
}
