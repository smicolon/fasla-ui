import { freeCount } from "@/lib/free-blocks"
import { GALLERY_TEMPLATES, familyKey } from "@/lib/pro-gallery"
import { blocksLink, buyLink, templatesLink } from "@/lib/pro-install-page"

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
 * The Pro section cards with a block family in code: card key → that family's
 * page in the docs' Blocks section (lib/pro-gallery.ts). Every one of them has
 * free Types, so with the Free blocks switch alone its page shows those; with
 * the Pro switch, every Type. With both switches off: the Coming soon page.
 */
export const CARD_FAMILY_PAGES = {
  hero: "/docs/blocks/hero/",
  feat: "/docs/blocks/features/",
  gallery: "/docs/blocks/gallery/",
  auth: "/docs/blocks/authentications/",
  faq: "/docs/blocks/faq/",
  err: "/docs/blocks/error-state/",
  nav: "/docs/blocks/navbar/",
  pricing: "/docs/blocks/pricing/",
  footer: "/docs/blocks/footer/",
  blog: "/docs/blocks/blog-cards/",
  careers: "/docs/blocks/careers/",
  contact: "/docs/blocks/contact-us/",
  how: "/docs/blocks/how-it-works/",
  social: "/docs/blocks/social-proof/",
  team: "/docs/blocks/team/",
  logos: "/docs/blocks/logo-cloud/",
  about: "/docs/blocks/about/",
} as const

/**
 * Video Call: code, but no free Type, so its card opens its own Coming soon
 * page (with the waitlist form) in every switch state.
 */
export const CARD_PRO_ONLY_PAGES = { video: "video-call" } as const

/**
 * The Pro section cards with a family only in Figma, no code: card key → its
 * own Coming soon page (/coming-soon/<item>/, with the waitlist form), in every
 * switch state. Their Figma-only family pages stay in the code, unlinked.
 */
export const CARD_FIGMA_PAGES = {
  ban: "banners",
  price: "billing-payments",
  checkout: "checkout",
  order: "order-summary",
  prod: "product-list",
} as const

/** Every own Coming soon page under /coming-soon/<item>/: card key → item. */
export const CARD_SOON_ITEMS = { ...CARD_SOON_PAGES, ...CARD_FIGMA_PAGES, ...CARD_PRO_ONLY_PAGES } as const

/** The two launch switches, as the callers read them (written out, so the bundler folds them). */
export type Switches = { free: boolean; pro: boolean }

/**
 * Where a Pro section card goes (every card is in exactly one of the four
 * lists above):
 * - a family in code: its family page with either switch on, else Coming soon;
 * - a family only in Figma, or no family: its own Coming soon page, always;
 * - Video Call (no free Type): its own Coming soon page, and with the Pro
 *   switch (launch day) its family page.
 */
export function cardLink(locale: string, key: string, { free, pro }: Switches): string {
  if (pro && key in CARD_PRO_ONLY_PAGES) return `/${locale}/docs/blocks/${CARD_PRO_ONLY_PAGES[key as keyof typeof CARD_PRO_ONLY_PAGES]}/`
  if (key in CARD_FAMILY_PAGES) {
    const path = CARD_FAMILY_PAGES[key as keyof typeof CARD_FAMILY_PAGES]
    return pro || (free && freeCount(familyKey(path)) > 0) ? `/${locale}${path}` : comingSoon(locale)
  }
  if (key in CARD_SOON_ITEMS) return `/${locale}/coming-soon/${CARD_SOON_ITEMS[key as keyof typeof CARD_SOON_ITEMS]}/`
  return comingSoon(locale)
}

/**
 * Where a template card goes: the free template (Mahaam) to its page with the
 * Free blocks switch; every other one, and Mahaam with the switch off, to the
 * Coming soon page. The Pro templates' own pages stay in the code, unlinked.
 */
export function templateCardLink(locale: string, key: string, { free }: Switches): string {
  const template = GALLERY_TEMPLATES.find((entry) => familyKey(entry.path) === key)
  return template?.free && free ? `/${locale}${template.path}` : comingSoon(locale)
}

/** A template rail card's page (lib/pro-gallery.ts GALLERY_TEMPLATES): its key is the page's. */
export const templatePagePath = (key: string) => `/docs/templates/${key}/`

/**
 * Every destination the landing page links to, in one place.
 *
 * - `blocks` (the header's Blocks link and "Browse all blocks"): the Free
 *   blocks page with its switch on, else the Coming soon page.
 * - `templates` (the header's Templates link and "See all templates"): the
 *   templates page with the Free blocks switch on, else Coming soon.
 * - `card` and `templateCard`: one card's page (cardLink, templateCardLink).
 * - `pro` and `team` (the plan cards' buttons): Coming soon, until launch day
 *   (NEXT_PUBLIC_PRO_INSTALL_PAGE=1), then the dashboard's buy page.
 * - `components` points at the first component page: there is no components
 *   index yet.
 * The switches are tested here, inline, so the bundler folds them (see
 * lib/pro-install-page.ts). Change them here and every link on the page follows.
 */
export const landingLinks = {
  docs: (locale: string) => `/${locale}/docs/`,
  components: (locale: string) => `/${locale}/docs/components/button/`,
  comingSoon,
  /** One card's own Coming soon page (CARD_SOON_ITEMS). */
  comingSoonItem: (locale: string, item: string) => `/${locale}/coming-soon/${item}/`,
  blocks: (locale: string) => blocksLink(locale, process.env.NEXT_PUBLIC_FREE_BLOCKS === "1"),
  card: (locale: string, key: string) =>
    cardLink(locale, key, { free: process.env.NEXT_PUBLIC_FREE_BLOCKS === "1", pro: process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" }),
  templateCard: (locale: string, key: string) =>
    templateCardLink(locale, key, { free: process.env.NEXT_PUBLIC_FREE_BLOCKS === "1", pro: process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" }),
  templates: (locale: string) => templatesLink(locale, process.env.NEXT_PUBLIC_FREE_BLOCKS === "1"),
  pro: (locale: string) => (process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? buyLink(locale, "pro") : comingSoon(locale)),
  team: (locale: string) => (process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? buyLink(locale, "team") : comingSoon(locale)),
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
