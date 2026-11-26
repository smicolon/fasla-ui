import type { Meta, StoryObj } from "@storybook/react"
import { CareersOpenRolesHairlineList, careersOpenRolesHairlineListCopy } from "../../../../../packages/fasla-ui/registry/blocks/careers-open-roles-hairline-list/CareersOpenRolesHairlineList"
import { CareersFeaturedRoleSpotlight, careersFeaturedRoleSpotlightCopy } from "../../../../../packages/fasla-ui/registry/blocks/careers-featured-role-spotlight/CareersFeaturedRoleSpotlight"
import { CareersPerksBenefits, careersPerksBenefitsCopy } from "../../../../../packages/fasla-ui/registry/blocks/careers-perks-benefits/CareersPerksBenefits"
import { careersArgTypes, careersViewports, localeOf, photoPropsOf } from "./careers-story-kit"

/**
 * Careers: the free Types of the Figma set, one block each. The lists a reader
 * browses roles in come first: a hairline list with team chips, a grid of
 * cards with search and filters, roles grouped by team, a table with a pager,
 * an accordion that opens each role, and an About us card beside a role list.
 * Then the highlights: one featured role, the perks, and the empty state with
 * its email form. The chips, search, filters, pager, rows, Share role and the
 * email form all work. Viewport, direction and
 * theme come from the toolbar.
 */

/*
 * The sidebar and the Docs page list the Figma Types only. A Type's extra
 * states (the empty list) are tagged `!dev` and `!autodocs`: hidden from both,
 * but still built, so tests and visual checks reach them by id. The tags are
 * written out on each story, as the indexer reads them statically.
 */
const meta: Meta = {
  title: "Blocks/Careers",
  parameters: { layout: "fullscreen", viewport: { viewports: careersViewports } },
  tags: ["autodocs"],
}

export default meta

export const OpenRolesHairlineList: StoryObj<typeof CareersOpenRolesHairlineList> = {
  name: "Open Roles — Hairline List",
  argTypes: careersArgTypes(CareersOpenRolesHairlineList, careersOpenRolesHairlineListCopy, ["filterLabel"]),
  render: (args, context) => <CareersOpenRolesHairlineList locale={localeOf(context)} {...args} />,
}

export const OpenRolesHairlineListEmpty: StoryObj<typeof CareersOpenRolesHairlineList> = {
  name: "Open Roles — Hairline List: Empty",
  tags: ["!dev", "!autodocs"],
  argTypes: careersArgTypes(CareersOpenRolesHairlineList, careersOpenRolesHairlineListCopy, ["filterLabel"], ["empty"]),
  render: (args, context) => <CareersOpenRolesHairlineList locale={localeOf(context)} roles={[]} {...args} />,
}

export const FeaturedRoleSpotlight: StoryObj<typeof CareersFeaturedRoleSpotlight> = {
  name: "Featured Role Spotlight",
  argTypes: careersArgTypes(CareersFeaturedRoleSpotlight, careersFeaturedRoleSpotlightCopy, ["factLabels", "shareUrl", "copied"]),
  render: (args, context) => <CareersFeaturedRoleSpotlight locale={localeOf(context)} {...photoPropsOf("featured-role-spotlight", context)} {...args} />,
}

export const FeaturedRoleSpotlightWithoutPhoto: StoryObj<typeof CareersFeaturedRoleSpotlight> = {
  name: "Featured Role Spotlight: Without Photo",
  tags: ["!dev", "!autodocs"],
  argTypes: careersArgTypes(CareersFeaturedRoleSpotlight, careersFeaturedRoleSpotlightCopy, ["factLabels", "shareUrl", "copied"]),
  render: (args, context) => <CareersFeaturedRoleSpotlight locale={localeOf(context)} {...args} />,
}

export const PerksBenefits: StoryObj<typeof CareersPerksBenefits> = {
  name: "Perks & Benefits",
  argTypes: careersArgTypes(CareersPerksBenefits, careersPerksBenefitsCopy),
  render: (args, context) => <CareersPerksBenefits locale={localeOf(context)} {...photoPropsOf("perks-benefits", context)} {...args} />,
}

export const PerksBenefitsWithoutPhoto: StoryObj<typeof CareersPerksBenefits> = {
  name: "Perks & Benefits: Without Photo",
  tags: ["!dev", "!autodocs"],
  argTypes: careersArgTypes(CareersPerksBenefits, careersPerksBenefitsCopy),
  render: (args, context) => <CareersPerksBenefits locale={localeOf(context)} {...args} />,
}

