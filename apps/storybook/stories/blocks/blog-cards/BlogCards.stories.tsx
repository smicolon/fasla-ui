import type { Meta, StoryObj } from "@storybook/react"
import { BlogCardsClassic3UpGrid, blogCardsClassic3UpGridCopy } from "../../../../../packages/fasla-ui/registry/blocks/blog-cards-classic-3-up-grid/BlogCardsClassic3UpGrid"
import { BlogCardsFeaturedTwoUp, blogCardsFeaturedTwoUpCopy } from "../../../../../packages/fasla-ui/registry/blocks/blog-cards-featured-two-up/BlogCardsFeaturedTwoUp"
import { BlogCardsOverlayPhotoTrio, blogCardsOverlayPhotoTrioCopy } from "../../../../../packages/fasla-ui/registry/blocks/blog-cards-overlay-photo-trio/BlogCardsOverlayPhotoTrio"
import { blogCardsArgTypes, blogCardsViewports, emptyPropsOf, localeOf, photoPropsOf } from "./blog-cards-story-kit"

/**
 * Blog Cards: the free Types of the Figma set, one block each, from card grids and
 * features to lists, panels beside a post and browsing controls. The demo
 * photos stay with the docs previews, so these stories show each Type's muted
 * placeholders. Viewport, direction and theme come from the toolbar.
 */

/*
 * The sidebar and the Docs page list the Figma Types only. A Type's extra
 * states, without photos (the `muted` placeholders) and empty (the block's
 * "No articles yet." line), are tagged `!dev` and `!autodocs`: hidden from
 * both, but still built, so tests and visual checks reach them by id. The
 * tags are written out on each story, as the indexer reads them statically.
 */
const meta: Meta = {
  title: "Blocks/Blog Cards",
  parameters: { layout: "fullscreen", viewport: { viewports: blogCardsViewports } },
  tags: ["autodocs"],
}

export default meta

export const Classic3UpGrid: StoryObj<typeof BlogCardsClassic3UpGrid> = {
  name: "Classic 3-Up Grid",
  argTypes: blogCardsArgTypes(BlogCardsClassic3UpGrid, blogCardsClassic3UpGridCopy, ["emptyLabel"]),
  render: (args, context) => <BlogCardsClassic3UpGrid locale={localeOf(context)} {...photoPropsOf("classic-3-up-grid", context, blogCardsClassic3UpGridCopy)} {...args} />,
}

export const Classic3UpGridWithoutPhotos: StoryObj<typeof BlogCardsClassic3UpGrid> = {
  name: "Classic 3-Up Grid: Without Photos",
  tags: ["!dev", "!autodocs"],
  argTypes: blogCardsArgTypes(BlogCardsClassic3UpGrid, blogCardsClassic3UpGridCopy, ["emptyLabel"]),
  render: (args, context) => <BlogCardsClassic3UpGrid locale={localeOf(context)} {...args} />,
}

export const Classic3UpGridEmpty: StoryObj<typeof BlogCardsClassic3UpGrid> = {
  name: "Classic 3-Up Grid: Empty",
  tags: ["!dev", "!autodocs"],
  argTypes: blogCardsArgTypes(BlogCardsClassic3UpGrid, blogCardsClassic3UpGridCopy, [], ["emptyLabel"]),
  render: (args, context) => <BlogCardsClassic3UpGrid locale={localeOf(context)} {...emptyPropsOf(blogCardsClassic3UpGridCopy)} {...args} />,
}

export const FeaturedTwoUp: StoryObj<typeof BlogCardsFeaturedTwoUp> = {
  name: "Featured + Two-Up",
  argTypes: blogCardsArgTypes(BlogCardsFeaturedTwoUp, blogCardsFeaturedTwoUpCopy, ["emptyLabel"]),
  render: (args, context) => <BlogCardsFeaturedTwoUp locale={localeOf(context)} {...photoPropsOf("featured-two-up", context, blogCardsFeaturedTwoUpCopy)} {...args} />,
}

export const FeaturedTwoUpWithoutPhotos: StoryObj<typeof BlogCardsFeaturedTwoUp> = {
  name: "Featured + Two-Up: Without Photos",
  tags: ["!dev", "!autodocs"],
  argTypes: blogCardsArgTypes(BlogCardsFeaturedTwoUp, blogCardsFeaturedTwoUpCopy, ["emptyLabel"]),
  render: (args, context) => <BlogCardsFeaturedTwoUp locale={localeOf(context)} {...args} />,
}

export const FeaturedTwoUpEmpty: StoryObj<typeof BlogCardsFeaturedTwoUp> = {
  name: "Featured + Two-Up: Empty",
  tags: ["!dev", "!autodocs"],
  argTypes: blogCardsArgTypes(BlogCardsFeaturedTwoUp, blogCardsFeaturedTwoUpCopy, [], ["emptyLabel"]),
  render: (args, context) => <BlogCardsFeaturedTwoUp locale={localeOf(context)} {...emptyPropsOf(blogCardsFeaturedTwoUpCopy)} {...args} />,
}

export const OverlayPhotoTrio: StoryObj<typeof BlogCardsOverlayPhotoTrio> = {
  name: "Overlay Photo Trio",
  argTypes: blogCardsArgTypes(BlogCardsOverlayPhotoTrio, blogCardsOverlayPhotoTrioCopy, ["emptyLabel"]),
  render: (args, context) => <BlogCardsOverlayPhotoTrio locale={localeOf(context)} {...photoPropsOf("overlay-photo-trio", context, blogCardsOverlayPhotoTrioCopy)} {...args} />,
}

export const OverlayPhotoTrioWithoutPhotos: StoryObj<typeof BlogCardsOverlayPhotoTrio> = {
  name: "Overlay Photo Trio: Without Photos",
  tags: ["!dev", "!autodocs"],
  argTypes: blogCardsArgTypes(BlogCardsOverlayPhotoTrio, blogCardsOverlayPhotoTrioCopy, ["emptyLabel"]),
  render: (args, context) => <BlogCardsOverlayPhotoTrio locale={localeOf(context)} {...args} />,
}

export const OverlayPhotoTrioEmpty: StoryObj<typeof BlogCardsOverlayPhotoTrio> = {
  name: "Overlay Photo Trio: Empty",
  tags: ["!dev", "!autodocs"],
  argTypes: blogCardsArgTypes(BlogCardsOverlayPhotoTrio, blogCardsOverlayPhotoTrioCopy, [], ["emptyLabel"]),
  render: (args, context) => <BlogCardsOverlayPhotoTrio locale={localeOf(context)} {...emptyPropsOf(blogCardsOverlayPhotoTrioCopy)} {...args} />,
}

