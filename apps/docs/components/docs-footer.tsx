import { LegalLinks } from "./legal-links"

/** A quiet footer under the docs: the legal links, at the docs' width. */
export function DocsFooter() {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="site-container py-8 text-sm">
        <LegalLinks />
      </div>
    </footer>
  )
}
