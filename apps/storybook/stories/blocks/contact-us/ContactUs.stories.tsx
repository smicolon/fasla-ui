import type { Meta, StoryObj } from "@storybook/react"
import { ContactUsClassicCentered, contactUsClassicCenteredCopy } from "../../../../../packages/fasla-ui/registry/blocks/contact-us-classic-centered/ContactUsClassicCentered"
import { ContactUsRuledSplitForm, contactUsRuledSplitFormCopy } from "../../../../../packages/fasla-ui/registry/blocks/contact-us-ruled-split-form/ContactUsRuledSplitForm"
import { ContactUsMapSplit, contactUsMapSplitCopy } from "../../../../../packages/fasla-ui/registry/blocks/contact-us-map-split/ContactUsMapSplit"
import { ContactUsNamedOwners, contactUsNamedOwnersCopy } from "../../../../../packages/fasla-ui/registry/blocks/contact-us-named-owners/ContactUsNamedOwners"
import { contactUsArgTypes, contactUsViewports, fail, localeOf, photoPropsOf, settle } from "./contact-us-story-kit"

/**
 * Contact Us: the free Types of the Figma set, one block each. The forms come
 * first, the ones that carry the page with type alone: a centred card, a
 * statement beside a form, an oversized wordmark, an editorial statement, two
 * columns on a rule, a grand headline over a bordered form, and a pitch beside
 * an inquiry. Then the forms with photos: a form card with three contact
 * methods, a split with a full-height photo, a photo beside a panel in a
 * chart-4 frame, and a form card beside a photo and an address card. The demo
 * photos stay with the docs previews, so these stories show each Type's muted
 * placeholders. Every form checks its fields, then sends: the stories settle
 * after a moment, so the button's pending state and the thank-you panel show.
 * Viewport, direction and theme come from the toolbar.
 */

/*
 * The sidebar and the Docs page list the Figma Types only. A Type's extra
 * states (the send that fails, the form turned off) are tagged `!dev` and
 * `!autodocs`: hidden from both, but still built, so tests and visual checks
 * reach them by id. The tags are written out on each story, as the indexer
 * reads them statically.
 */
const meta: Meta = {
  title: "Blocks/Contact Us",
  parameters: { layout: "fullscreen", viewport: { viewports: contactUsViewports } },
  tags: ["autodocs"],
}

export default meta

export const ClassicCentered: StoryObj<typeof ContactUsClassicCentered> = {
  name: "Classic Centered",
  argTypes: contactUsArgTypes(ContactUsClassicCentered, contactUsClassicCenteredCopy),
  render: (args, context) => <ContactUsClassicCentered locale={localeOf(context)} {...args} onSubmit={async (values) => { args.onSubmit?.(values); await settle() }} />,
}

export const ClassicCenteredSendFails: StoryObj<typeof ContactUsClassicCentered> = {
  name: "Classic Centered: Send fails",
  tags: ["!dev", "!autodocs"],
  argTypes: contactUsArgTypes(ContactUsClassicCentered, contactUsClassicCenteredCopy, [], ["error"]),
  render: (args, context) => <ContactUsClassicCentered locale={localeOf(context)} {...args} onSubmit={() => fail()} />,
}

export const ClassicCenteredDisabled: StoryObj<typeof ContactUsClassicCentered> = {
  name: "Classic Centered: Disabled",
  tags: ["!dev", "!autodocs"],
  argTypes: contactUsArgTypes(ContactUsClassicCentered, contactUsClassicCenteredCopy),
  render: (args, context) => <ContactUsClassicCentered locale={localeOf(context)} {...args} disabled />,
}

export const RuledSplitForm: StoryObj<typeof ContactUsRuledSplitForm> = {
  name: "Ruled Split Form",
  argTypes: contactUsArgTypes(ContactUsRuledSplitForm, contactUsRuledSplitFormCopy, ["messageLimit"]),
  render: (args, context) => <ContactUsRuledSplitForm locale={localeOf(context)} {...args} onSubmit={async (values) => { args.onSubmit?.(values); await settle() }} />,
}

export const MapSplit: StoryObj<typeof ContactUsMapSplit> = {
  name: "Map Split",
  argTypes: contactUsArgTypes(ContactUsMapSplit, contactUsMapSplitCopy),
  render: (args, context) => <ContactUsMapSplit locale={localeOf(context)} {...photoPropsOf("map-split", context)} {...args} />,
}

export const NamedOwners: StoryObj<typeof ContactUsNamedOwners> = {
  name: "Named Owners",
  argTypes: contactUsArgTypes(ContactUsNamedOwners, contactUsNamedOwnersCopy),
  render: (args, context) => <ContactUsNamedOwners locale={localeOf(context)} {...photoPropsOf("named-owners", context)} {...args} onSubmit={async (values) => { args.onSubmit?.(values); await settle() }} />,
}

