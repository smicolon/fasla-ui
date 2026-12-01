import type { Meta, StoryObj } from "@storybook/react"
import { TeamLeadershipGrid, teamLeadershipGridCopy } from "../../../../../packages/fasla-ui/registry/blocks/team-leadership-grid/TeamLeadershipGrid"
import { TeamPortraitWall, teamPortraitWallCopy } from "../../../../../packages/fasla-ui/registry/blocks/team-portrait-wall/TeamPortraitWall"
import { emptyPropsOf, localeOf, photoPropsOf, teamArgTypes, teamViewports } from "./team-story-kit"

/**
 * Team: the 14 Types of the Figma set, one block each, from leadership grids
 * and portrait walls to directories, tables and a hiring call to action. The
 * demo photos stay with the docs previews, so these stories show each Type's
 * muted placeholders. Viewport, direction and theme come from the toolbar.
 */

/*
 * The sidebar and the Docs page list the Figma Types only. A Type's extra
 * states, without photos (a neutral tile with initials stands in) and empty
 * (no people), are tagged `!dev` and `!autodocs`: hidden from both, but still
 * built, so tests and visual checks reach them by id. The tags are written
 * out on each story, as the indexer reads them statically.
 *
 * Controls: every row changes the preview. What only assistive tech reads,
 * starting and controlled state, and a list of labels that Controls would edit
 * as raw text are hidden per story.
 */
const meta: Meta = {
  title: "Blocks/Team",
  parameters: { layout: "fullscreen", viewport: { viewports: teamViewports } },
  tags: ["autodocs"],
}

export default meta

export const LeadershipGrid: StoryObj<typeof TeamLeadershipGrid> = {
  name: "Leadership Grid",
  argTypes: teamArgTypes(TeamLeadershipGrid, teamLeadershipGridCopy),
  render: (args, context) => <TeamLeadershipGrid locale={localeOf(context)} {...photoPropsOf("leadership-grid", context, teamLeadershipGridCopy)} {...args} />,
}

export const LeadershipGridWithoutPhotos: StoryObj<typeof TeamLeadershipGrid> = {
  name: "Leadership Grid: Without Photos",
  tags: ["!dev", "!autodocs"],
  argTypes: teamArgTypes(TeamLeadershipGrid, teamLeadershipGridCopy),
  render: (args, context) => <TeamLeadershipGrid locale={localeOf(context)} {...args} />,
}

export const LeadershipGridEmpty: StoryObj<typeof TeamLeadershipGrid> = {
  name: "Leadership Grid: Empty",
  tags: ["!dev", "!autodocs"],
  argTypes: teamArgTypes(TeamLeadershipGrid, teamLeadershipGridCopy),
  render: (args, context) => <TeamLeadershipGrid locale={localeOf(context)} {...emptyPropsOf(teamLeadershipGridCopy)} {...args} />,
}

export const PortraitWall: StoryObj<typeof TeamPortraitWall> = {
  name: "Portrait Wall",
  argTypes: teamArgTypes(TeamPortraitWall, teamPortraitWallCopy),
  render: (args, context) => <TeamPortraitWall locale={localeOf(context)} {...photoPropsOf("portrait-wall", context, teamPortraitWallCopy)} {...args} />,
}

export const PortraitWallWithoutPhotos: StoryObj<typeof TeamPortraitWall> = {
  name: "Portrait Wall: Without Photos",
  tags: ["!dev", "!autodocs"],
  argTypes: teamArgTypes(TeamPortraitWall, teamPortraitWallCopy),
  render: (args, context) => <TeamPortraitWall locale={localeOf(context)} {...args} />,
}

export const PortraitWallEmpty: StoryObj<typeof TeamPortraitWall> = {
  name: "Portrait Wall: Empty",
  tags: ["!dev", "!autodocs"],
  argTypes: teamArgTypes(TeamPortraitWall, teamPortraitWallCopy),
  render: (args, context) => <TeamPortraitWall locale={localeOf(context)} {...emptyPropsOf(teamPortraitWallCopy)} {...args} />,
}

