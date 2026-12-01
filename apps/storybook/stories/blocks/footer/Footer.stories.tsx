import type { Meta, StoryObj } from "@storybook/react"
import { FooterFourColumnDirectory, footerFourColumnDirectoryCopy } from "../../../../../packages/fasla-ui/registry/blocks/footer-four-column-directory/FooterFourColumnDirectory"
import { FooterWideSitemapMega, footerWideSitemapMegaCopy } from "../../../../../packages/fasla-ui/registry/blocks/footer-wide-sitemap-mega/FooterWideSitemapMega"
import { FooterNewsletterSplit, footerNewsletterSplitCopy } from "../../../../../packages/fasla-ui/registry/blocks/footer-newsletter-split/FooterNewsletterSplit"
import { FooterContactFirst, footerContactFirstCopy } from "../../../../../packages/fasla-ui/registry/blocks/footer-contact-first/FooterContactFirst"
import { footerArgTypes, footerViewports, localeOf, photoPropsOf } from "./footer-story-kit"

/**
 * Footer: the free Types of the Figma set, one block each, from sitemaps and brand-
 * led footers to call-to-action bands, minimal bars, contact layouts and app
 * footers. The demo photos stay with the docs previews, so these stories show
 * each Type's muted placeholders. Viewport, direction and theme come from the
 * toolbar.
 */

/*
 * The sidebar and the Docs page list the Figma Types only. A Type's extra
 * states, without photos (the `muted` placeholders) and the sign-up form's
 * loading, sent and error states, are tagged `!dev` and `!autodocs`: hidden
 * from both, but still built, so tests and visual checks reach them by id.
 * The tags are written out on each story, as the indexer reads them statically.
 */
const meta: Meta = {
  title: "Blocks/Footer",
  parameters: { layout: "fullscreen", viewport: { viewports: footerViewports } },
  tags: ["autodocs"],
}

export default meta

export const FourColumnDirectory: StoryObj<typeof FooterFourColumnDirectory> = {
  name: "Four-Column Directory",
  argTypes: footerArgTypes(FooterFourColumnDirectory, footerFourColumnDirectoryCopy, ["legalLabel"]),
  render: (args, context) => <FooterFourColumnDirectory locale={localeOf(context)} {...photoPropsOf("four-column-directory", context, footerFourColumnDirectoryCopy)} {...args} />,
}

export const WideSitemapMega: StoryObj<typeof FooterWideSitemapMega> = {
  name: "Wide Sitemap Mega",
  argTypes: footerArgTypes(FooterWideSitemapMega, footerWideSitemapMegaCopy, ["languageLabel", "regionLabel", "legalLabel"]),
  render: (args, context) => <FooterWideSitemapMega locale={localeOf(context)} {...photoPropsOf("wide-sitemap-mega", context, footerWideSitemapMegaCopy)} {...args} />,
}

export const NewsletterSplit: StoryObj<typeof FooterNewsletterSplit> = {
  name: "Newsletter Split",
  argTypes: footerArgTypes(FooterNewsletterSplit, footerNewsletterSplitCopy, ["emailLabel", "sentMessage", "errorMessage", "invalidMessage", "legalLabel"]),
  render: (args, context) => <FooterNewsletterSplit locale={localeOf(context)} {...photoPropsOf("newsletter-split", context, footerNewsletterSplitCopy)} {...args} />,
}

export const NewsletterSplitLoading: StoryObj<typeof FooterNewsletterSplit> = {
  name: "Newsletter Split: Loading",
  tags: ["!dev", "!autodocs"],
  argTypes: footerArgTypes(FooterNewsletterSplit, footerNewsletterSplitCopy, ["emailLabel", "sentMessage", "errorMessage", "invalidMessage", "legalLabel"]),
  render: (args, context) => <FooterNewsletterSplit locale={localeOf(context)} status="loading" {...args} />,
}

export const NewsletterSplitSent: StoryObj<typeof FooterNewsletterSplit> = {
  name: "Newsletter Split: Sent",
  tags: ["!dev", "!autodocs"],
  argTypes: footerArgTypes(FooterNewsletterSplit, footerNewsletterSplitCopy, ["emailLabel", "errorMessage", "invalidMessage", "legalLabel"]),
  render: (args, context) => <FooterNewsletterSplit locale={localeOf(context)} status="sent" {...args} />,
}

export const NewsletterSplitError: StoryObj<typeof FooterNewsletterSplit> = {
  name: "Newsletter Split: Error",
  tags: ["!dev", "!autodocs"],
  argTypes: footerArgTypes(FooterNewsletterSplit, footerNewsletterSplitCopy, ["emailLabel", "sentMessage", "invalidMessage", "legalLabel"]),
  render: (args, context) => <FooterNewsletterSplit locale={localeOf(context)} status="error" {...args} />,
}

export const ContactFirst: StoryObj<typeof FooterContactFirst> = {
  name: "Contact-First",
  argTypes: footerArgTypes(FooterContactFirst, footerContactFirstCopy, ["legalLabel", "socialLabel", "officesLabel"]),
  render: (args, context) => <FooterContactFirst locale={localeOf(context)} {...photoPropsOf("contact-first", context, footerContactFirstCopy)} {...args} />,
}

export const ContactFirstWithoutPhotos: StoryObj<typeof FooterContactFirst> = {
  name: "Contact-First: Without Photos",
  tags: ["!dev", "!autodocs"],
  argTypes: footerArgTypes(FooterContactFirst, footerContactFirstCopy, ["legalLabel", "socialLabel", "officesLabel"]),
  render: (args, context) => <FooterContactFirst locale={localeOf(context)} {...args} />,
}

