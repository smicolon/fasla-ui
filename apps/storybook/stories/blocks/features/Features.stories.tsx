import type { Meta, StoryObj } from "@storybook/react"
import { FeaturesIconCardGrid, featuresIconCardGridCopy } from "../../../../../packages/fasla-ui/registry/blocks/features-icon-card-grid/FeaturesIconCardGrid"
import { FeaturesSplitPhotoIconList, featuresSplitPhotoIconListCopy } from "../../../../../packages/fasla-ui/registry/blocks/features-split-photo-icon-list/FeaturesSplitPhotoIconList"
import { FeaturesMediaRail, featuresMediaRailCopy } from "../../../../../packages/fasla-ui/registry/blocks/features-media-rail/FeaturesMediaRail"
import { featuresArgTypes, featuresViewports, localeOf, photoPropsOf } from "./features-story-kit"

/**
 * Features: the free Types of the Figma set, one block each, in the order of its
 * documentation. Viewport, direction and theme come from the toolbar; each
 * story shows the copy Figma has for that direction. A Type's extra state (no
 * cards, or no photos) is tagged `!dev` and `!autodocs`: hidden from the sidebar
 * and the Docs page, still built, so tests and visual checks reach it by id.
 */

const meta: Meta = {
  title: "Blocks/Features",
  parameters: { layout: "fullscreen", viewport: { viewports: featuresViewports } },
  tags: ["autodocs"],
}

export default meta

export const IconCardGrid: StoryObj<typeof FeaturesIconCardGrid> = {
  name: "Icon Card Grid",
  argTypes: featuresArgTypes(FeaturesIconCardGrid, featuresIconCardGridCopy, []),
  render: (args, context) => <FeaturesIconCardGrid locale={localeOf(context)} {...args} />,
}

export const IconCardGridEmpty: StoryObj<typeof FeaturesIconCardGrid> = {
  name: "Icon Card Grid: Empty",
  tags: ["!dev", "!autodocs"],
  argTypes: featuresArgTypes(FeaturesIconCardGrid, featuresIconCardGridCopy, []),
  render: (args, context) => <FeaturesIconCardGrid locale={localeOf(context)} cards={[]} {...args} />,
}

export const SplitPhotoIconList: StoryObj<typeof FeaturesSplitPhotoIconList> = {
  name: "Split Photo + Icon List",
  argTypes: featuresArgTypes(FeaturesSplitPhotoIconList, featuresSplitPhotoIconListCopy, []),
  render: (args, context) => <FeaturesSplitPhotoIconList locale={localeOf(context)} {...photoPropsOf("split-photo-icon-list", context, featuresSplitPhotoIconListCopy)} {...args} />,
}

export const SplitPhotoIconListEmpty: StoryObj<typeof FeaturesSplitPhotoIconList> = {
  name: "Split Photo + Icon List: Without photos",
  tags: ["!dev", "!autodocs"],
  argTypes: featuresArgTypes(FeaturesSplitPhotoIconList, featuresSplitPhotoIconListCopy, []),
  render: (args, context) => <FeaturesSplitPhotoIconList locale={localeOf(context)}  {...args} />,
}

export const MediaRail: StoryObj<typeof FeaturesMediaRail> = {
  name: "Media Rail",
  argTypes: featuresArgTypes(FeaturesMediaRail, featuresMediaRailCopy, ["railLabel"]),
  render: (args, context) => <FeaturesMediaRail locale={localeOf(context)} {...photoPropsOf("media-rail", context, featuresMediaRailCopy)} {...args} />,
}

export const MediaRailEmpty: StoryObj<typeof FeaturesMediaRail> = {
  name: "Media Rail: Without photos",
  tags: ["!dev", "!autodocs"],
  argTypes: featuresArgTypes(FeaturesMediaRail, featuresMediaRailCopy, ["railLabel"]),
  render: (args, context) => <FeaturesMediaRail locale={localeOf(context)}  {...args} />,
}

