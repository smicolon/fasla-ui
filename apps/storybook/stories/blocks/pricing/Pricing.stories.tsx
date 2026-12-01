import type { Meta, StoryObj } from "@storybook/react"
import { PricingTiers as PricingTiersBlock, pricingTiersCopy } from "../../../../../packages/fasla-ui/registry/blocks/pricing-tiers/PricingTiers"
import { localeOf, pricingArgTypes, pricingViewports } from "./pricing-story-kit"

/**
 * Pricing: the 5 Types of the Figma set, one block each. Three compare plans
 * (tier cards, two plans side by side, a full matrix); two are built around a
 * choice (one plan's billing options, and a plan list beside an order
 * summary). Viewport, direction and theme come from the toolbar.
 */
const meta: Meta = {
  title: "Blocks/Pricing",
  parameters: { layout: "fullscreen", viewport: { viewports: pricingViewports } },
  tags: ["autodocs"],
}

export default meta

export const PricingTiers: StoryObj<typeof PricingTiersBlock> = {
  name: "Pricing Tiers",
  argTypes: pricingArgTypes(PricingTiersBlock, pricingTiersCopy),
  render: (args, context) => <PricingTiersBlock locale={localeOf(context)} {...args} />,
}

