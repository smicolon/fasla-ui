import type { Meta, StoryObj } from "@storybook/react"
import { HeroFramedFullBleed, heroFramedFullBleedCopy } from "../../../../../packages/fasla-ui/registry/blocks/hero-framed-full-bleed/HeroFramedFullBleed"
import { HeroSplitBandHeadline, heroSplitBandHeadlineCopy } from "../../../../../packages/fasla-ui/registry/blocks/hero-split-band-headline/HeroSplitBandHeadline"
import { HeroFramedStudioCard, heroFramedStudioCardCopy } from "../../../../../packages/fasla-ui/registry/blocks/hero-framed-studio-card/HeroFramedStudioCard"
import { HeroMaskedTypeReveal, heroMaskedTypeRevealCopy } from "../../../../../packages/fasla-ui/registry/blocks/hero-masked-type-reveal/HeroMaskedTypeReveal"
import { HeroVideoSpotlight, heroVideoSpotlightCopy } from "../../../../../packages/fasla-ui/registry/blocks/hero-video-spotlight/HeroVideoSpotlight"
import { HeroScrambleDecode, heroScrambleDecodeCopy } from "../../../../../packages/fasla-ui/registry/blocks/hero-scramble-decode/HeroScrambleDecode"
import { heroArgTypes, heroViewports, localeOf, photoPropsOf } from "./hero-story-kit"

/**
 * Hero: the free Types of the Figma set, one block each. The demo photos stay with
 * the docs previews, so these stories show each Type's muted placeholders.
 * Viewport, direction and theme come from the toolbar.
 */

/*
 * The sidebar and the Docs page list the Figma Types only. Each Type's
 * without-photos state (its placeholders) is tagged `!dev` and `!autodocs`:
 * hidden from both, but still built, so tests and visual checks reach it by
 * id. The tags are written out on each story, as the indexer reads them
 * statically.
 */
const meta: Meta = {
  title: "Blocks/Hero",
  parameters: { layout: "fullscreen", viewport: { viewports: heroViewports } },
  tags: ["autodocs"],
}

export default meta

export const FramedFullBleed: StoryObj<typeof HeroFramedFullBleed> = {
  name: "Framed Full-Bleed",
  argTypes: heroArgTypes(HeroFramedFullBleed, heroFramedFullBleedCopy),
  render: (args, context) => <HeroFramedFullBleed locale={localeOf(context)} {...photoPropsOf("framed-full-bleed", context)} {...args} />,
}

export const FramedFullBleedWithoutPhotos: StoryObj<typeof HeroFramedFullBleed> = {
  name: "Framed Full-Bleed: Without Photos",
  tags: ["!dev", "!autodocs"],
  argTypes: heroArgTypes(HeroFramedFullBleed, heroFramedFullBleedCopy),
  render: (args, context) => <HeroFramedFullBleed locale={localeOf(context)} {...args} />,
}

export const SplitBandHeadline: StoryObj<typeof HeroSplitBandHeadline> = {
  name: "Split Band Headline",
  argTypes: heroArgTypes(HeroSplitBandHeadline, heroSplitBandHeadlineCopy),
  render: (args, context) => <HeroSplitBandHeadline locale={localeOf(context)} {...photoPropsOf("split-band-headline", context)} {...args} />,
}

export const SplitBandHeadlineWithoutPhotos: StoryObj<typeof HeroSplitBandHeadline> = {
  name: "Split Band Headline: Without Photos",
  tags: ["!dev", "!autodocs"],
  argTypes: heroArgTypes(HeroSplitBandHeadline, heroSplitBandHeadlineCopy),
  render: (args, context) => <HeroSplitBandHeadline locale={localeOf(context)} {...args} />,
}

export const FramedStudioCard: StoryObj<typeof HeroFramedStudioCard> = {
  name: "Framed Studio Card",
  argTypes: heroArgTypes(HeroFramedStudioCard, heroFramedStudioCardCopy),
  render: (args, context) => <HeroFramedStudioCard locale={localeOf(context)} {...photoPropsOf("framed-studio-card", context)} {...args} />,
}

export const FramedStudioCardWithoutPhotos: StoryObj<typeof HeroFramedStudioCard> = {
  name: "Framed Studio Card: Without Photos",
  tags: ["!dev", "!autodocs"],
  argTypes: heroArgTypes(HeroFramedStudioCard, heroFramedStudioCardCopy),
  render: (args, context) => <HeroFramedStudioCard locale={localeOf(context)} {...args} />,
}

export const MaskedTypeReveal: StoryObj<typeof HeroMaskedTypeReveal> = {
  name: "Masked Type Reveal",
  argTypes: heroArgTypes(HeroMaskedTypeReveal, heroMaskedTypeRevealCopy),
  render: (args, context) => <HeroMaskedTypeReveal locale={localeOf(context)} {...photoPropsOf("masked-type-reveal", context)} {...args} />,
}

export const MaskedTypeRevealWithoutPhotos: StoryObj<typeof HeroMaskedTypeReveal> = {
  name: "Masked Type Reveal: Without Photos",
  tags: ["!dev", "!autodocs"],
  argTypes: heroArgTypes(HeroMaskedTypeReveal, heroMaskedTypeRevealCopy),
  render: (args, context) => <HeroMaskedTypeReveal locale={localeOf(context)} {...args} />,
}

export const VideoSpotlight: StoryObj<typeof HeroVideoSpotlight> = {
  name: "Video Spotlight",
  argTypes: heroArgTypes(HeroVideoSpotlight, heroVideoSpotlightCopy, ["playLabel"]),
  render: (args, context) => <HeroVideoSpotlight locale={localeOf(context)} {...photoPropsOf("video-spotlight", context)} {...args} />,
}

export const VideoSpotlightWithoutPhotos: StoryObj<typeof HeroVideoSpotlight> = {
  name: "Video Spotlight: Without Photos",
  tags: ["!dev", "!autodocs"],
  argTypes: heroArgTypes(HeroVideoSpotlight, heroVideoSpotlightCopy, ["playLabel"]),
  render: (args, context) => <HeroVideoSpotlight locale={localeOf(context)} {...args} />,
}

export const ScrambleDecode: StoryObj<typeof HeroScrambleDecode> = {
  name: "Scramble Decode",
  argTypes: heroArgTypes(HeroScrambleDecode, heroScrambleDecodeCopy, ["decodingLabel"]),
  render: (args, context) => <HeroScrambleDecode locale={localeOf(context)} {...photoPropsOf("scramble-decode", context)} {...args} />,
}

