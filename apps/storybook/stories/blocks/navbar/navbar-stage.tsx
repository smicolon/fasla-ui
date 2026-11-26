import * as React from "react"
import { FaslaLogo } from "../../../../../packages/fasla-ui/registry/ui/fasla-logo/fasla-logo"

/** The room under a navbar in a story: a strip of `muted` page the floating pills read against. */
export function NavbarStage({ children }: { slug?: string; short?: boolean; children: React.ReactNode }) {
  return <div className="flex min-h-40 flex-col bg-muted">{children}</div>
}

// Built once, not per render: Storybook's source panel and React both expect
// the same element each time.
const LOGO: React.ReactElement = <FaslaLogo />

/** The example props for one Navbar block: the Fasla Logo in the logo slot. The account photo stays with the docs previews. */
export function navbarExample(_slug: string): Record<string, unknown> {
  return { logo: LOGO }
}
