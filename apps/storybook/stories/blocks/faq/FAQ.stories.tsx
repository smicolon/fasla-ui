import type { Meta, StoryObj } from "@storybook/react"
import { FaqClassicCentered, faqClassicCenteredCopy } from "../../../../../packages/fasla-ui/registry/blocks/faq-classic-centered/FaqClassicCentered"
import { FaqSplitSticky, faqSplitStickyCopy } from "../../../../../packages/fasla-ui/registry/blocks/faq-split-sticky/faq-split-sticky"
import { FaqGroupedSections, faqGroupedSectionsCopy } from "../../../../../packages/fasla-ui/registry/blocks/faq-grouped-sections/FaqGroupedSections"
import { FaqMediaSplit, faqMediaSplitCopy } from "../../../../../packages/fasla-ui/registry/blocks/faq-media-split/FaqMediaSplit"
import { FaqNewsletterClose, faqNewsletterCloseCopy } from "../../../../../packages/fasla-ui/registry/blocks/faq-newsletter-close/FaqNewsletterClose"
import { faqViewports, faqArgTypes, localeOf } from "./faq-story-kit"

/**
 * FAQ: the 26 Types of the Figma set, one block each. They are in Figma's
 * families: the question lists, the layouts that arrange the questions around
 * something else, the navigation and search blocks, and the ways to reach
 * support. Each Type's extra states follow it. Viewport, direction and theme
 * come from the toolbar.
 */
/*
 * The sidebar and the Docs page list the 26 Figma Types only. The extra
 * states (a theme without the inverse tokens, keyboard focus, empty, error
 * and disabled) are tagged `!dev` and `!autodocs`: hidden from both, but
 * still built, so tests and visual checks reach them by id. The tags are
 * written out on each story, as the indexer reads them statically.
 */
const meta: Meta = {
  title: "Blocks/FAQ",
  parameters: { layout: "fullscreen", viewport: { viewports: faqViewports } },
  tags: ["autodocs"],
}

export default meta

// Lists

export const ClassicCentered: StoryObj<typeof FaqClassicCentered> = {
  name: "Classic Centered",
  argTypes: faqArgTypes(FaqClassicCentered, faqClassicCenteredCopy),
  render: (args, context) => <FaqClassicCentered locale={localeOf(context)} {...args} />,
}

export const SplitSticky: StoryObj<typeof FaqSplitSticky> = {
  name: "Split Sticky",
  argTypes: faqArgTypes(FaqSplitSticky, faqSplitStickyCopy),
  render: (args, context) => <FaqSplitSticky locale={localeOf(context)} {...args} />,
}

export const GroupedSections: StoryObj<typeof FaqGroupedSections> = {
  name: "Grouped Sections",
  argTypes: faqArgTypes(FaqGroupedSections, faqGroupedSectionsCopy),
  render: (args, context) => <FaqGroupedSections locale={localeOf(context)} {...args} />,
}

/** The photo is Figma's, from apps/docs/public/free/; the block ships without one. */
export const MediaSplit: StoryObj<typeof FaqMediaSplit> = {
  name: "Media Split",
  argTypes: faqArgTypes(FaqMediaSplit, faqMediaSplitCopy),
  render: (args, context) => (
    <FaqMediaSplit
      locale={localeOf(context)}
      image={{
        src: "/free/blocks/faq/media-split.jpg",
        alt: localeOf(context) === "ar" ? "شخصان من فريق الدعم يعملان على حاسوبيهما" : "Two support specialists working at their laptops",
      }}
      {...args}
    />
  ),
}

/** Without `image`, the frame is a token-coloured placeholder of the same size. */
export const MediaSplitNoImage: StoryObj<typeof FaqMediaSplit> = {
  tags: ["!dev", "!autodocs"],
  name: "Media Split: No image",
  argTypes: faqArgTypes(FaqMediaSplit, faqMediaSplitCopy),
  render: (args, context) => <FaqMediaSplit locale={localeOf(context)} {...args} />,
}

// Navigation and search

/** Type in the field or press a chip: the questions filter as you go. */
/** Settles after a moment, so the pending state shows. */
const later = (fail = false) => () =>
  new Promise<void>((resolve, reject) => setTimeout(() => (fail ? reject(new Error("Failed")) : resolve()), 1200))

export const NewsletterClose: StoryObj<typeof FaqNewsletterClose> = {
  name: "Newsletter Close",
  argTypes: faqArgTypes(FaqNewsletterClose, faqNewsletterCloseCopy),
  render: (args, context) => <FaqNewsletterClose locale={localeOf(context)} {...args} onSubmit={later()} />,
}

/** The sign-up fails: the error line shows and the form keeps what was typed. */
export const NewsletterCloseError: StoryObj<typeof FaqNewsletterClose> = {
  tags: ["!dev", "!autodocs"],
  ...NewsletterClose,
  name: "Newsletter Close: Sign-up fails",
  render: (args, context) => <FaqNewsletterClose locale={localeOf(context)} {...args} onSubmit={later(true)} />,
}

/** The sign-up is turned off. */
export const NewsletterCloseDisabled: StoryObj<typeof FaqNewsletterClose> = {
  tags: ["!dev", "!autodocs"],
  ...NewsletterClose,
  name: "Newsletter Close: Disabled",
  args: { disabled: true },
}

