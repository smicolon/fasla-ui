import type { Meta, StoryObj } from "@storybook/react"
import { HowItWorksNumberedPhotoSteps, howItWorksNumberedPhotoStepsCopy } from "../../../../../packages/fasla-ui/registry/blocks/how-it-works-numbered-photo-steps/HowItWorksNumberedPhotoSteps"
import { HowItWorksOverlayNumeralCards, howItWorksOverlayNumeralCardsCopy } from "../../../../../packages/fasla-ui/registry/blocks/how-it-works-overlay-numeral-cards/HowItWorksOverlayNumeralCards"
import { HowItWorksPhotoRailProgress, howItWorksPhotoRailProgressCopy } from "../../../../../packages/fasla-ui/registry/blocks/how-it-works-photo-rail-progress/HowItWorksPhotoRailProgress"
import { HowItWorksCenterSpineTimeline, howItWorksCenterSpineTimelineCopy } from "../../../../../packages/fasla-ui/registry/blocks/how-it-works-center-spine-timeline/HowItWorksCenterSpineTimeline"
import { howItWorksArgTypes, howItWorksViewports, localeOf, photoPropsOf } from "./how-it-works-story-kit"

/**
 * How it Works: the free Types of the Figma set, one block each. The visual steps
 * come first: photo cards, a photo beside a step list, a panel that shows one
 * step at a time, photo cards with a numeral on them, a tilted collage, a bento,
 * cards that fan out and dissolve, and cards stacked on soft glows. Then the
 * grids and panels: six cards with a drawn picture each, three panels
 * divided by hairlines, three numbered steps, a list of numbered rows, two
 * bands beside pictures on soft glows, and three cards with a cropped phone.
 * Each plays its motion once when it comes into view, and shows its finished
 * state under reduced motion. Viewport, direction and theme come from the
 * toolbar.
 */
const meta: Meta = {
  title: "Blocks/How it Works",
  parameters: { layout: "fullscreen", viewport: { viewports: howItWorksViewports } },
  tags: ["autodocs"],
}

export default meta

export const NumberedPhotoSteps: StoryObj<typeof HowItWorksNumberedPhotoSteps> = {
  name: "Numbered Photo Steps",
  argTypes: howItWorksArgTypes(HowItWorksNumberedPhotoSteps, howItWorksNumberedPhotoStepsCopy),
  render: (args, context) => <HowItWorksNumberedPhotoSteps locale={localeOf(context)} {...photoPropsOf("numbered-photo-steps", context)} {...args} />,
}

export const OverlayNumeralCards: StoryObj<typeof HowItWorksOverlayNumeralCards> = {
  name: "Overlay Numeral Cards",
  argTypes: howItWorksArgTypes(HowItWorksOverlayNumeralCards, howItWorksOverlayNumeralCardsCopy),
  render: (args, context) => <HowItWorksOverlayNumeralCards locale={localeOf(context)} {...photoPropsOf("overlay-numeral-cards", context)} {...args} />,
}

export const PhotoRailProgress: StoryObj<typeof HowItWorksPhotoRailProgress> = {
  name: "Photo Rail + Progress",
  argTypes: howItWorksArgTypes(HowItWorksPhotoRailProgress, howItWorksPhotoRailProgressCopy),
  render: (args, context) => <HowItWorksPhotoRailProgress locale={localeOf(context)} {...photoPropsOf("photo-rail-progress", context)} {...args} />,
}

export const CenterSpineTimeline: StoryObj<typeof HowItWorksCenterSpineTimeline> = {
  name: "Center Spine Timeline",
  argTypes: howItWorksArgTypes(HowItWorksCenterSpineTimeline, howItWorksCenterSpineTimelineCopy),
  render: (args, context) => <HowItWorksCenterSpineTimeline locale={localeOf(context)} {...photoPropsOf("center-spine-timeline", context)} {...args} />,
}

