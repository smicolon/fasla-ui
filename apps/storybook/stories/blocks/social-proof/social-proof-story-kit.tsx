import type { ArgTypes } from "@storybook/react"
import { blockArgTypes, type BlockCopy } from "../block-arg-types"

/**
 * For SocialProof.stories.tsx, beside it. The blocks bring their own English
 * and Arabic copy; the stories only pick the language from the Direction
 * toolbar, so a story shows the copy Figma has for that direction. The demo
 * photos stay with the docs previews, so these stories show each Type's muted
 * placeholders.
 */

/** Figma's three breakpoints, as the viewport toolbar's choices. */
export const socialProofViewports = {
  desktop: { name: "Desktop (1440)", styles: { width: "1440px", height: "900px" }, type: "desktop" },
  tablet: { name: "Tablet (768)", styles: { width: "768px", height: "1024px" }, type: "tablet" },
  mobile: { name: "Mobile (360)", styles: { width: "360px", height: "780px" }, type: "mobile" },
} as const

type StoryContext = { globals: { direction?: string } }

/** The block's copy language, from the Direction toolbar. */
export const localeOf = (context: StoryContext): "en" | "ar" => (context.globals.direction === "rtl" ? "ar" : "en")

/** The demo photos every story passes. */
export const photos: Record<string, string> = {
  "adel-qasim": "/free/images/social-proof/adel-qasim.webp",
  "bader-al-ghamdi": "/free/images/social-proof/bader-al-ghamdi.webp",
  "fahad-salem": "/free/images/social-proof/fahad-salem.webp",
  "hani-jaber": "/free/images/social-proof/hani-jaber.webp",
  "khalid-saad": "/free/images/social-proof/khalid-saad.webp",
  "majed-nouri": "/free/images/social-proof/majed-nouri.webp",
  "omar-haddad": "/free/images/social-proof/omar-haddad.webp",
  "rashed-al-amri": "/free/images/social-proof/rashed-al-amri.webp",
  "sami-naji": "/free/images/social-proof/sami-naji.webp",
  "tariq-zaki": "/free/images/social-proof/tariq-zaki.webp",
  "yousef-amin": "/free/images/social-proof/yousef-amin.webp",
  "ziad-karam": "/free/images/social-proof/ziad-karam.webp",
  "progress-carousel-1": "/free/images/social-proof/desk-monitor-tablet-phone.webp",
  "progress-carousel-2": "/free/images/social-proof/two-men-meeting-table.webp",
  "progress-carousel-3": "/free/images/social-proof/colour-swatches-desk.webp",
  "progress-carousel-4": "/free/images/social-proof/laptop-code-cafe.webp"
}

/**
 * Props every Social Proof block may take that a Controls row can't show:
 * the set or item shown, which is state the visitor sets by pressing the
 * block, and the names only assistive tech reads. The docs site documents
 * them.
 */
const ALWAYS_HIDDEN = ["set", "index", "label", "networkLabel"]

/**
 * Controls for one block's story: the shared rules in `../block-arg-types`,
 * the same for every block family. `hide` lists this story's props that change
 * nothing on screen beyond the shared rules.
 */
export const socialProofArgTypes = (component: unknown, copy?: BlockCopy, hide: string[] = []): ArgTypes =>
  blockArgTypes(component, copy, { hide: [...ALWAYS_HIDDEN, ...hide] })
