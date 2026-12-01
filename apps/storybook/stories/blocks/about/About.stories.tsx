import type { Meta, StoryObj } from "@storybook/react"
import { AboutMissionStatementHero, aboutMissionStatementHeroCopy } from "../../../../../packages/fasla-ui/registry/blocks/about-mission-statement-hero/AboutMissionStatementHero"
import { AboutValuesSpotlight, aboutValuesSpotlightCopy } from "../../../../../packages/fasla-ui/registry/blocks/about-values-spotlight/AboutValuesSpotlight"
import { AboutApproachStackCards, aboutApproachStackCardsCopy } from "../../../../../packages/fasla-ui/registry/blocks/about-approach-stack-cards/AboutApproachStackCards"
import { AboutBento, aboutBentoCopy } from "../../../../../packages/fasla-ui/registry/blocks/about-bento/AboutBento"
import { aboutArgTypes, aboutViewports, emptyPropsOf, localeOf, photoPropsOf } from "./about-story-kit"

/**
 * About: the 19 Types of the Figma set, one block each, from statement heroes
 * and photo collages to values, letters, culture walls and figures. The demo
 * photos stay with the docs previews, so these stories show each Type's muted
 * placeholders. Viewport, direction and theme come from the toolbar.
 */

/*
 * The sidebar and the Docs page list the Figma Types only. A Type's extra
 * states, without photos (the `muted` placeholders) and empty (the block's
 * "No … yet." line), are tagged `!dev` and `!autodocs`: hidden from both,
 * but still built, so tests and visual checks reach them by id. The tags are
 * written out on each story, as the indexer reads them statically.
 */
const meta: Meta = {
  title: "Blocks/About",
  parameters: { layout: "fullscreen", viewport: { viewports: aboutViewports } },
  tags: ["autodocs"],
}

export default meta

export const MissionStatementHero: StoryObj<typeof AboutMissionStatementHero> = {
  name: "Mission Statement Hero",
  argTypes: aboutArgTypes(AboutMissionStatementHero, aboutMissionStatementHeroCopy, ["expandLabel"]),
  render: (args, context) => <AboutMissionStatementHero locale={localeOf(context)} {...photoPropsOf("mission-statement-hero", context, aboutMissionStatementHeroCopy)} {...args} />,
}

export const MissionStatementHeroWithoutPhotos: StoryObj<typeof AboutMissionStatementHero> = {
  name: "Mission Statement Hero: Without Photos",
  tags: ["!dev", "!autodocs"],
  argTypes: aboutArgTypes(AboutMissionStatementHero, aboutMissionStatementHeroCopy, ["expandLabel"]),
  render: (args, context) => <AboutMissionStatementHero locale={localeOf(context)} {...args} />,
}

export const MissionStatementHeroEmpty: StoryObj<typeof AboutMissionStatementHero> = {
  name: "Mission Statement Hero: Empty",
  tags: ["!dev", "!autodocs"],
  argTypes: aboutArgTypes(AboutMissionStatementHero, aboutMissionStatementHeroCopy, ["expandLabel"]),
  render: (args, context) => <AboutMissionStatementHero locale={localeOf(context)} {...emptyPropsOf(aboutMissionStatementHeroCopy)} {...args} />,
}

export const ValuesSpotlight: StoryObj<typeof AboutValuesSpotlight> = {
  name: "Values Spotlight",
  argTypes: aboutArgTypes(AboutValuesSpotlight, aboutValuesSpotlightCopy, ["emptyPhoto"]),
  render: (args, context) => <AboutValuesSpotlight locale={localeOf(context)} {...photoPropsOf("values-spotlight", context, aboutValuesSpotlightCopy)} {...args} />,
}

export const ValuesSpotlightWithoutPhotos: StoryObj<typeof AboutValuesSpotlight> = {
  name: "Values Spotlight: Without Photos",
  tags: ["!dev", "!autodocs"],
  argTypes: aboutArgTypes(AboutValuesSpotlight, aboutValuesSpotlightCopy, ["emptyPhoto"]),
  render: (args, context) => <AboutValuesSpotlight locale={localeOf(context)} {...args} />,
}

export const ValuesSpotlightEmpty: StoryObj<typeof AboutValuesSpotlight> = {
  name: "Values Spotlight: Empty",
  tags: ["!dev", "!autodocs"],
  argTypes: aboutArgTypes(AboutValuesSpotlight, aboutValuesSpotlightCopy, ["emptyPhoto"]),
  render: (args, context) => <AboutValuesSpotlight locale={localeOf(context)} {...emptyPropsOf(aboutValuesSpotlightCopy)} {...args} />,
}

export const ApproachStackCards: StoryObj<typeof AboutApproachStackCards> = {
  name: "Approach Stack Cards",
  argTypes: aboutArgTypes(AboutApproachStackCards, aboutApproachStackCardsCopy, ["heading", "socialsLabel"]),
  render: (args, context) => <AboutApproachStackCards locale={localeOf(context)} {...photoPropsOf("approach-stack-cards", context, aboutApproachStackCardsCopy)} {...args} />,
}

export const ApproachStackCardsWithoutPhotos: StoryObj<typeof AboutApproachStackCards> = {
  name: "Approach Stack Cards: Without Photos",
  tags: ["!dev", "!autodocs"],
  argTypes: aboutArgTypes(AboutApproachStackCards, aboutApproachStackCardsCopy, ["heading", "socialsLabel"]),
  render: (args, context) => <AboutApproachStackCards locale={localeOf(context)} {...args} />,
}

export const ApproachStackCardsEmpty: StoryObj<typeof AboutApproachStackCards> = {
  name: "Approach Stack Cards: Empty",
  tags: ["!dev", "!autodocs"],
  argTypes: aboutArgTypes(AboutApproachStackCards, aboutApproachStackCardsCopy, ["heading", "socialsLabel"]),
  render: (args, context) => <AboutApproachStackCards locale={localeOf(context)} {...emptyPropsOf(aboutApproachStackCardsCopy)} {...args} />,
}

export const Bento: StoryObj<typeof AboutBento> = {
  name: "Bento",
  argTypes: aboutArgTypes(AboutBento, aboutBentoCopy),
  render: (args, context) => <AboutBento locale={localeOf(context)} {...photoPropsOf("bento", context, aboutBentoCopy)} {...args} />,
}

export const BentoWithoutPhotos: StoryObj<typeof AboutBento> = {
  name: "Bento: Without Photos",
  tags: ["!dev", "!autodocs"],
  argTypes: aboutArgTypes(AboutBento, aboutBentoCopy),
  render: (args, context) => <AboutBento locale={localeOf(context)} {...args} />,
}

export const BentoEmpty: StoryObj<typeof AboutBento> = {
  name: "Bento: Empty",
  tags: ["!dev", "!autodocs"],
  argTypes: aboutArgTypes(AboutBento, aboutBentoCopy),
  // The tags are text, which emptyPropsOf leaves alone, so the tile's empty line is asked for here.
  render: (args, context) => <AboutBento locale={localeOf(context)} {...emptyPropsOf(aboutBentoCopy)} capabilities={[]} {...args} />,
}

