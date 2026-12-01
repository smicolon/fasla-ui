import type { Meta, StoryObj } from "@storybook/react"
import { LogoCloudCenteredCaptionRow, logoCloudCenteredCaptionRowCopy } from "../../../../../packages/fasla-ui/registry/blocks/logo-cloud-centered-caption-row/LogoCloudCenteredCaptionRow"
import { LogoCloudHeadingGrid, logoCloudHeadingGridCopy } from "../../../../../packages/fasla-ui/registry/blocks/logo-cloud-heading-grid/LogoCloudHeadingGrid"
import { localeOf, logoCloudArgTypes, logoCloudViewports } from "./logo-cloud-story-kit"
import { LOGO_CLOUD_EXAMPLES } from "./logo-cloud-examples"

/**
 * Logo Cloud: the 22 Types of the Figma set, one block each. Sixteen pair the
 * marks with a heading or a caption; six add proof beside them: a testimonial,
 * figures, or a sector filter. The logos no block ships stay with the docs
 * previews, so these stories show the copy without logos. Viewport, direction
 * and theme come from the toolbar.
 */

/*
 * The sidebar and the Docs page list the 22 Figma Types only. The extra
 * states (no logos, an empty list) are tagged `!dev` and `!autodocs`: hidden
 * from both, but still built, so tests and visual checks reach them by id.
 * The tags are written out on each story, as the indexer reads them
 * statically.
 *
 * The Docs page shows each story's own code: the logos are React elements in
 * a prop, and Storybook's generated JSX snippet recurses through them until
 * the stack overflows.
 */
const meta: Meta = {
  title: "Blocks/Logo Cloud",
  parameters: { layout: "fullscreen", viewport: { viewports: logoCloudViewports }, docs: { source: { type: "code" } } },
  tags: ["autodocs"],
}

export default meta

export const CenteredCaptionRow: StoryObj<typeof LogoCloudCenteredCaptionRow> = {
  name: "Centered Caption Row",
  argTypes: logoCloudArgTypes(LogoCloudCenteredCaptionRow, logoCloudCenteredCaptionRowCopy),
  render: (args, context) => (
    <LogoCloudCenteredCaptionRow locale={localeOf(context)} {...LOGO_CLOUD_EXAMPLES[localeOf(context)]["logo-cloud-centered-caption-row"]} {...args} />
  ),
}

export const CenteredCaptionRowNoLogos: StoryObj<typeof LogoCloudCenteredCaptionRow> = {
  tags: ["!dev", "!autodocs"],
  name: "Centered Caption Row: No logos",
  argTypes: logoCloudArgTypes(LogoCloudCenteredCaptionRow, logoCloudCenteredCaptionRowCopy),
  render: (args, context) => <LogoCloudCenteredCaptionRow locale={localeOf(context)} {...LOGO_CLOUD_EXAMPLES[localeOf(context)]["logo-cloud-centered-caption-row"]} {...args} />,
}

export const HeadingGrid: StoryObj<typeof LogoCloudHeadingGrid> = {
  name: "Heading Grid",
  argTypes: logoCloudArgTypes(LogoCloudHeadingGrid, logoCloudHeadingGridCopy),
  render: (args, context) => <LogoCloudHeadingGrid locale={localeOf(context)} {...LOGO_CLOUD_EXAMPLES[localeOf(context)]["logo-cloud-heading-grid"]} {...args} />,
}

export const HeadingGridNoLogos: StoryObj<typeof LogoCloudHeadingGrid> = {
  tags: ["!dev", "!autodocs"],
  name: "Heading Grid: No logos",
  argTypes: logoCloudArgTypes(LogoCloudHeadingGrid, logoCloudHeadingGridCopy),
  render: (args, context) => <LogoCloudHeadingGrid locale={localeOf(context)} {...LOGO_CLOUD_EXAMPLES[localeOf(context)]["logo-cloud-heading-grid"]} {...args} />,
}

