import * as React from "react"
import { FaslaLogo } from "../../../../../packages/fasla-ui/registry/ui/fasla-logo/fasla-logo"

/** The room under a navbar in a story: a strip of `muted` page the floating pills read against. */
export function NavbarStage({ children }: { slug?: string; short?: boolean; children: React.ReactNode }) {
  return <div className="flex min-h-40 flex-col bg-muted">{children}</div>
}

// Built once, not per render: Storybook's source panel and React both expect
// the same element each time.
const LOGO: React.ReactElement = <FaslaLogo />

const AVATAR = "/free/blocks/navbar/avatar.webp"

/** The Types that show the account's avatar. */
const WITH_AVATAR = new Set([
  "navbar-with-icon-indicator-avatar",
  "navbar-with-centered-logo",
  "navbar-with-submenu",
  "navbar-with-search-input",
  "navbar-multiple-icon",
  "navbar-e-commerce",
])

/** The example props for one Navbar block: the Fasla Logo in the logo slot, and the account's photo where the Type shows it. */
export function navbarExample(slug: string): Record<string, unknown> {
  return WITH_AVATAR.has(slug) ? { logo: LOGO, avatar: AVATAR } : { logo: LOGO }
}
