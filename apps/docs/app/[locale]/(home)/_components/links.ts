import { blocksLink, proSectionLink } from "@/lib/pro-install-page"

/** The Coming soon page, for what is announced but not out yet. */
const comingSoon = (locale: string) => `/${locale}/coming-soon/`

/**
 * The Pro section cards that have no block family behind them, neither in
 * code nor in Figma, each with its own Coming soon page at
 * /<locale>/coming-soon/<item>/: card key (landing.blocks.families) → item.
 */
export const CARD_SOON_PAGES = {
  dash: "dashboard",
  chat: "messages",
  ai: "ai-assistant",
  cal: "date-pickers",
  toast: "notifications",
} as const

/**
 * The Pro section cards with a block family behind them, in code or only in
 * Figma: card key (landing.blocks.families) → that family's page in the docs'
 * Blocks section (lib/pro-gallery.ts). The page shows the family's live
 * previews, or Coming soon while it is "soon" or exists only in Figma. Every
 * card is either here or in CARD_SOON_PAGES.
 */
export const CARD_FAMILY_PAGES = {
  hero: "/docs/blocks/hero/",
  feat: "/docs/blocks/features/",
  gallery: "/docs/blocks/gallery/",
  ban: "/docs/blocks/banners/",
  auth: "/docs/blocks/authentications/",
  price: "/docs/blocks/billing-payments/",
  checkout: "/docs/blocks/checkout/",
  order: "/docs/blocks/order-summary/",
  prod: "/docs/blocks/product-list/",
  faq: "/docs/blocks/faq/",
  err: "/docs/blocks/error-state/",
} as const

/** A template rail card's page (lib/pro-gallery.ts GALLERY_TEMPLATES): its key is the page's. */
export const templatePagePath = (key: string) => `/docs/templates/${key}/`

/**
 * Every destination the landing page links to, in one place.
 *
 * `templates`, `pro` and `team` go to the Coming soon page: the templates are
 * part of Fasla Pro, and there is no checkout yet. `blocks` goes there too
 * until the Install blocks page's launch switch is on, then to that page.
 * `proPage` (a family card, a template card) does the same with its own page.
 * `components` points at the first component page: there is no components
 * index yet.
 * Change them here and every link on the page follows.
 */
export const landingLinks = {
  docs: (locale: string) => `/${locale}/docs/`,
  components: (locale: string) => `/${locale}/docs/components/button/`,
  comingSoon,
  /** One card's own Coming soon page (CARD_SOON_PAGES). */
  comingSoonItem: (locale: string, item: string) => `/${locale}/coming-soon/${item}/`,
  // The switch is tested here, inline, so the bundler folds it (see
  // lib/pro-install-page.ts).
  blocks: (locale: string) => blocksLink(locale, process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1"),
  /** One page of the Blocks or Templates section: CARD_FAMILY_PAGES, templatePagePath. */
  proPage: (locale: string, path: string) => proSectionLink(locale, path, process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1"),
  templates: comingSoon,
  pro: comingSoon,
  team: comingSoon,
  // Relative, so it opens the Storybook built and deployed with this site
  // (build:pages serves it at /components/), on whichever host serves the page.
  storybook: "/components/?path=/docs/ui-button--docs",
  github: "https://github.com/smicolon/fasla-ui",
} as const

export const installCommand = "npx @smicolon/fasla-ui@latest init"

/** Smicolon's support address, written here and nowhere else in the site. */
export const supportEmail = "support@smicolon.com"

/**
 * A new email to support asking to hear when Fasla Pro opens, with the subject
 * in the page's language. The subject is percent-encoded (spaces as %20, Arabic
 * as UTF-8), as mailto URLs require. No form and no tracking: the reader's own
 * email program sends it.
 */
export const notifyProMailto = (subject: string) => `mailto:${supportEmail}?subject=${encodeURIComponent(subject)}`
