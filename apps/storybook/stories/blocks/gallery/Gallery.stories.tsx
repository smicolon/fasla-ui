import type { Meta, StoryObj } from "@storybook/react"
import { GalleryCulturePhotoGrid, galleryCulturePhotoGridCopy } from "../../../../../packages/fasla-ui/registry/blocks/gallery-culture-photo-grid/GalleryCulturePhotoGrid"
import { GalleryFilterTabsGrid, galleryFilterTabsGridCopy } from "../../../../../packages/fasla-ui/registry/blocks/gallery-filter-tabs-grid/GalleryFilterTabsGrid"
import { GallerySocialFeedStrip, gallerySocialFeedStripCopy } from "../../../../../packages/fasla-ui/registry/blocks/gallery-social-feed-strip/GallerySocialFeedStrip"
import { emptyPropsOf, galleryArgTypes, galleryViewports, localeOf, photoPropsOf } from "./gallery-story-kit"

/**
 * Gallery: the 22 Types of the Figma set, one block each, from captioned grids
 * and walls to carousels and viewers with their own controls. The demo photos
 * stay with the docs previews, so these stories show each Type's muted
 * placeholders. Viewport, direction and theme come from the toolbar.
 */

/*
 * The sidebar and the Docs page list the 22 Figma Types only. Each Type's
 * two extra states, without photos (the `muted` placeholders) and empty
 * (the block's "No photos yet." line), are tagged `!dev` and `!autodocs`:
 * hidden from both, but still built, so tests and visual checks reach them
 * by id. The tags are written out on each story, as the indexer reads them
 * statically.
 */
const meta: Meta = {
  title: "Blocks/Gallery",
  parameters: { layout: "fullscreen", viewport: { viewports: galleryViewports } },
  tags: ["autodocs"],
}

export default meta

export const CulturePhotoGrid: StoryObj<typeof GalleryCulturePhotoGrid> = {
  name: "Culture Photo Grid",
  argTypes: galleryArgTypes(GalleryCulturePhotoGrid, galleryCulturePhotoGridCopy),
  render: (args, context) => <GalleryCulturePhotoGrid locale={localeOf(context)} {...photoPropsOf("culture-photo-grid", context, galleryCulturePhotoGridCopy)} {...args} />,
}

export const CulturePhotoGridWithoutPhotos: StoryObj<typeof GalleryCulturePhotoGrid> = {
  name: "Culture Photo Grid: Without Photos",
  tags: ["!dev", "!autodocs"],
  argTypes: galleryArgTypes(GalleryCulturePhotoGrid, galleryCulturePhotoGridCopy),
  render: (args, context) => <GalleryCulturePhotoGrid locale={localeOf(context)} {...args} />,
}

export const CulturePhotoGridEmpty: StoryObj<typeof GalleryCulturePhotoGrid> = {
  name: "Culture Photo Grid: Empty",
  tags: ["!dev", "!autodocs"],
  argTypes: galleryArgTypes(GalleryCulturePhotoGrid, galleryCulturePhotoGridCopy),
  render: (args, context) => <GalleryCulturePhotoGrid locale={localeOf(context)} {...emptyPropsOf(galleryCulturePhotoGridCopy)} {...args} />,
}

export const FilterTabsGrid: StoryObj<typeof GalleryFilterTabsGrid> = {
  name: "Filter Tabs + Grid",
  argTypes: galleryArgTypes(GalleryFilterTabsGrid, galleryFilterTabsGridCopy),
  render: (args, context) => <GalleryFilterTabsGrid locale={localeOf(context)} {...photoPropsOf("filter-tabs-grid", context, galleryFilterTabsGridCopy)} {...args} />,
}

export const FilterTabsGridWithoutPhotos: StoryObj<typeof GalleryFilterTabsGrid> = {
  name: "Filter Tabs + Grid: Without Photos",
  tags: ["!dev", "!autodocs"],
  argTypes: galleryArgTypes(GalleryFilterTabsGrid, galleryFilterTabsGridCopy),
  render: (args, context) => <GalleryFilterTabsGrid locale={localeOf(context)} {...args} />,
}

export const FilterTabsGridEmpty: StoryObj<typeof GalleryFilterTabsGrid> = {
  name: "Filter Tabs + Grid: Empty",
  tags: ["!dev", "!autodocs"],
  argTypes: galleryArgTypes(GalleryFilterTabsGrid, galleryFilterTabsGridCopy),
  render: (args, context) => <GalleryFilterTabsGrid locale={localeOf(context)} {...emptyPropsOf(galleryFilterTabsGridCopy)} {...args} />,
}

export const SocialFeedStrip: StoryObj<typeof GallerySocialFeedStrip> = {
  name: "Social Feed Strip",
  argTypes: galleryArgTypes(GallerySocialFeedStrip, gallerySocialFeedStripCopy, ["platform", "likesLabel", "commentsLabel"]),
  render: (args, context) => <GallerySocialFeedStrip locale={localeOf(context)} {...photoPropsOf("social-feed-strip", context, gallerySocialFeedStripCopy)} {...args} />,
}

export const SocialFeedStripWithoutPhotos: StoryObj<typeof GallerySocialFeedStrip> = {
  name: "Social Feed Strip: Without Photos",
  tags: ["!dev", "!autodocs"],
  argTypes: galleryArgTypes(GallerySocialFeedStrip, gallerySocialFeedStripCopy, ["platform", "likesLabel", "commentsLabel"]),
  render: (args, context) => <GallerySocialFeedStrip locale={localeOf(context)} {...args} />,
}

export const SocialFeedStripEmpty: StoryObj<typeof GallerySocialFeedStrip> = {
  name: "Social Feed Strip: Empty",
  tags: ["!dev", "!autodocs"],
  argTypes: galleryArgTypes(GallerySocialFeedStrip, gallerySocialFeedStripCopy, ["platform", "likesLabel", "commentsLabel"]),
  render: (args, context) => <GallerySocialFeedStrip locale={localeOf(context)} {...emptyPropsOf(gallerySocialFeedStripCopy)} {...args} />,
}

