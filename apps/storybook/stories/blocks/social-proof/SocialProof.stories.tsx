import type { Meta, StoryObj } from "@storybook/react"
import { SocialProofClassicTrioGrid, socialProofClassicTrioGridCopy } from "../../../../../packages/fasla-ui/registry/blocks/social-proof-classic-trio-grid/SocialProofClassicTrioGrid"
import { SocialProofVerticalColumnWall, socialProofVerticalColumnWallCopy } from "../../../../../packages/fasla-ui/registry/blocks/social-proof-vertical-column-wall/SocialProofVerticalColumnWall"
import { SocialProofAppReviewRow, socialProofAppReviewRowCopy } from "../../../../../packages/fasla-ui/registry/blocks/social-proof-app-review-row/SocialProofAppReviewRow"
import { SocialProofDarkEditorialSplit, socialProofDarkEditorialSplitCopy } from "../../../../../packages/fasla-ui/registry/blocks/social-proof-dark-editorial-split/SocialProofDarkEditorialSplit"
import { SocialProofSpotlightCarousel, socialProofSpotlightCarouselCopy } from "../../../../../packages/fasla-ui/registry/blocks/social-proof-spotlight-carousel/SocialProofSpotlightCarousel"
import { SocialProofProgressCarousel, socialProofProgressCarouselCopy } from "../../../../../packages/fasla-ui/registry/blocks/social-proof-progress-carousel/SocialProofProgressCarousel"
import { localeOf, photos, socialProofArgTypes, socialProofViewports } from "./social-proof-story-kit"

/**
 * Social Proof: the free Types of the Figma set, one block each. Vertical
 * Column Wall drifts on its own while it is in view, at a reading speed of
 * about 40px per second, pausing on hover and focus and standing still with
 * reduced motion. The carousels move only when the reader acts. Viewport,
 * direction and theme come from the toolbar.
 */
const meta: Meta = {
  title: "Blocks/Social Proof",
  parameters: { layout: "fullscreen", viewport: { viewports: socialProofViewports } },
  tags: ["autodocs"],
}

export default meta

export const ClassicTrioGrid: StoryObj<typeof SocialProofClassicTrioGrid> = {
  name: "Classic Trio Grid",
  argTypes: socialProofArgTypes(SocialProofClassicTrioGrid, socialProofClassicTrioGridCopy),
  render: (args, context) => <SocialProofClassicTrioGrid locale={localeOf(context)} photos={photos} {...args} />,
}

export const VerticalColumnWall: StoryObj<typeof SocialProofVerticalColumnWall> = {
  name: "Vertical Column Wall",
  argTypes: socialProofArgTypes(SocialProofVerticalColumnWall, socialProofVerticalColumnWallCopy),
  render: (args, context) => <SocialProofVerticalColumnWall locale={localeOf(context)} photos={photos} {...args} />,
}

export const AppReviewRow: StoryObj<typeof SocialProofAppReviewRow> = {
  name: "App Review Row",
  argTypes: socialProofArgTypes(SocialProofAppReviewRow, socialProofAppReviewRowCopy),
  render: (args, context) => <SocialProofAppReviewRow locale={localeOf(context)} {...args} />,
}

export const DarkEditorialSplit: StoryObj<typeof SocialProofDarkEditorialSplit> = {
  name: "Dark Editorial Split",
  argTypes: socialProofArgTypes(SocialProofDarkEditorialSplit, socialProofDarkEditorialSplitCopy),
  render: (args, context) => <SocialProofDarkEditorialSplit locale={localeOf(context)} photos={photos} {...args} />,
}

export const SpotlightCarousel: StoryObj<typeof SocialProofSpotlightCarousel> = {
  name: "Spotlight Carousel",
  argTypes: socialProofArgTypes(SocialProofSpotlightCarousel, socialProofSpotlightCarouselCopy),
  render: (args, context) => <SocialProofSpotlightCarousel locale={localeOf(context)} photos={photos} {...args} />,
}

export const ProgressCarousel: StoryObj<typeof SocialProofProgressCarousel> = {
  name: "Progress Carousel",
  argTypes: socialProofArgTypes(SocialProofProgressCarousel, socialProofProgressCarouselCopy),
  render: (args, context) => <SocialProofProgressCarousel locale={localeOf(context)} photos={photos} {...args} />,
}

