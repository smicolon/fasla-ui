import type { Meta, StoryObj } from "@storybook/react"
import { fn } from "@storybook/test"
import { ErrorStateCenteredMinimal, errorStateCenteredMinimalCopy } from "../../../../../packages/fasla-ui/registry/blocks/error-state-centered-minimal/ErrorStateCenteredMinimal"
import { ErrorStateSearchRecovery, errorStateSearchRecoveryCopy } from "../../../../../packages/fasla-ui/registry/blocks/error-state-search-recovery/ErrorStateSearchRecovery"
import { ErrorStateLightEditorial, errorStateLightEditorialCopy } from "../../../../../packages/fasla-ui/registry/blocks/error-state-light-editorial/ErrorStateLightEditorial"
import { ErrorStateLayeredBadgeCentered, errorStateLayeredBadgeCenteredCopy } from "../../../../../packages/fasla-ui/registry/blocks/error-state-layered-badge-centered/ErrorStateLayeredBadgeCentered"
import { errorStateViewports, errorStateArgTypes, localeOf } from "./error-state-story-kit"

/**
 * Error State: the 28 Types of the Figma set, one block each. Twenty-two are
 * 404 pages; the other six cover the states next to them: a server error,
 * no access, offline, maintenance, an empty search and a timed redirect.
 * Viewport, direction and theme come from the toolbar.
 */

/*
 * The sidebar and the Docs page list the 28 Figma Types only. The extra
 * states (no photo, empty lists, pending, failure, disabled, keyboard focus)
 * are tagged `!dev` and `!autodocs`: hidden from both, but still built, so
 * tests and visual checks reach them by id. The tags are written out on each
 * story, as the indexer reads them statically.
 */
const meta: Meta = {
  title: "Blocks/Error State",
  parameters: { layout: "fullscreen", viewport: { viewports: errorStateViewports } },
  tags: ["autodocs"],
}

export default meta

// 404 pages

export const CenteredMinimal: StoryObj<typeof ErrorStateCenteredMinimal> = {
  name: "Centered Minimal",
  argTypes: errorStateArgTypes(ErrorStateCenteredMinimal, errorStateCenteredMinimalCopy),
  render: (args, context) => <ErrorStateCenteredMinimal locale={localeOf(context)} {...args} />,
}

/** Type in the field and press Enter: the query goes to `onSearch`. */
export const SearchRecovery: StoryObj<typeof ErrorStateSearchRecovery> = {
  name: "Search Recovery",
  argTypes: errorStateArgTypes(ErrorStateSearchRecovery, errorStateSearchRecoveryCopy, ["searchLabel"]),
  args: { onSearch: fn() },
  render: (args, context) => <ErrorStateSearchRecovery locale={localeOf(context)} {...args} />,
}

export const LightEditorial: StoryObj<typeof ErrorStateLightEditorial> = {
  name: "Light Editorial",
  argTypes: errorStateArgTypes(ErrorStateLightEditorial, errorStateLightEditorialCopy),
  render: (args, context) => <ErrorStateLightEditorial locale={localeOf(context)} {...args} />,
}

/** Try again calls `onRetry`; without it, the button reloads the page. */
export const LayeredBadgeCentered: StoryObj<typeof ErrorStateLayeredBadgeCentered> = {
  name: "Layered Badge Centered",
  argTypes: errorStateArgTypes(ErrorStateLayeredBadgeCentered, errorStateLayeredBadgeCenteredCopy),
  args: { onRetry: fn() },
  render: (args, context) => <ErrorStateLayeredBadgeCentered locale={localeOf(context)} {...args} />,
}

/** Type in the search tile and press Enter: the query goes to `onSearch`. */
