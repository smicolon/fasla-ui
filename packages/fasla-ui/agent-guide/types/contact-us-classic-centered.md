# Contact Us Classic Centered

## Component

- Component: `ContactUsClassicCentered`
- Registry name: `contact-us-classic-centered`
- Import: `import { ContactUsClassicCentered } from "@/components/blocks/contact-us-classic-centered"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `contactUsClassicCenteredCopy` (the default copy, English and Arabic)
- Source in the registry: `registry/blocks/contact-us-classic-centered/ContactUsClassicCentered.tsx`
- Description: A centred header over a bordered card: first and last name, work email, a topic select, the message and a privacy checkbox, with a reply promise beside the Send message button and the email address underneath.

## Install

```bash
npx @smicolon/fasla-ui@latest add contact-us-classic-centered
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `contact-us` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/contact-us.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Contact Us family guide](../families/contact-us.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **With no handler the form shows "Thank you. Your message is on its way to the team."** and sends nothing. These screens' purpose is the backend: place the Type as it is, **say clearly in your closing message that the form is not wired and that it shows a thank-you although nothing is sent**, name each handler left empty (`onSubmit`), and **never write a handler that only pretends to succeed** (rule 22). Say it **in one sentence**; do not edit the block to remove the thank-you (rule 22). Wire `onSubmit` to the user's mail or CRM when the user gave one
- **A consent or privacy line the block cannot link**. A checkbox label is a string and cannot hold a link. Ask the user for their privacy-policy wording and address; never write a consent, confidentiality, opt-out or unsubscribe statement (rule 23): pass the user's text or a neutral label, and ask. Where the user has no policy, remove the required checkbox (edit the source and say so) and tell the user

## Slots

Content the block takes. Every `ContactUsClassicCenteredProps` field below marked "from the default copy" is a `ContactUsClassicCenteredCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `string` | optional | from the default copy |  | Eyebrow | The small line above the heading. |
| `heading` | `string` | optional | from the default copy |  | Heading | The section's heading, an `h2`. |
| `description` | `string` | optional | from the default copy |  | Intro | What happens after sending. |
| `firstName` | `string` | optional | from the default copy |  | Field label, applied by name | The first name field's label. |
| `firstNamePlaceholder` | `string` | optional | from the default copy |  | Field placeholder, applied by name | The first name field's placeholder. |
| `lastName` | `string` | optional | from the default copy |  | Field label, applied by name | The last name field's label. |
| `lastNamePlaceholder` | `string` | optional | from the default copy |  | Field placeholder, applied by name | The last name field's placeholder. |
| `email` | `string` | optional | from the default copy |  | Field label, applied by name | The email field's label. |
| `emailPlaceholder` | `string` | optional | from the default copy |  | Field placeholder, applied by name | The email field's placeholder. |
| `topic` | `string` | optional | from the default copy |  | Field label, applied by name | The topic select's label. |
| `topicPlaceholder` | `string` | optional | from the default copy |  | Field placeholder, applied by name | The topic select's placeholder. |
| `topics` | `string[]` | optional | from the default copy |  | Topics (items) | The topics to choose from. |
| `message` | `string` | optional | from the default copy |  | Field label, applied by name | The message field's label. |
| `messagePlaceholder` | `string` | optional | from the default copy |  | Field placeholder, applied by name | The message field's placeholder. |
| `consent` | `string` | optional | from the default copy |  |  | The checkbox's label. |
| `replyNote` | `string` | optional | from the default copy |  |  | The reply promise beside the button. |
| `send` | `string` | optional | from the default copy |  | Button label, applied by name | The button's label. |
| `alternative` | `string` | optional | from the default copy |  |  | The line under the card, before the address. |
| `pendingLabel` | `string` | optional | from the default copy |  |  | Shown on the submit button while the message sends. |
| `success` | `React.ReactNode` | optional | from the default copy |  |  | Said once the message is sent. |
| `error` | `React.ReactNode` | optional | from the default copy |  |  | Said when sending failed. |
| `requiredError` | `string` | optional | from the default copy |  |  | Said under a required field left empty. |
| `emailError` | `string` | optional | from the default copy |  |  | Said under an email field that is not an address. |
| `consentError` | `string` | optional | from the default copy |  |  | Said under a required checkbox left clear. |
| `requiredLabel` | `string` | optional | from the default copy |  |  | The word at the end of a required field's label row, in the atom's Top Right label slot. |
| `againLabel` | `string` | optional | from the default copy |  |  | The thank-you panel's button, which brings the form back. |
| `emailAddress` | `string` | optional |  |  |  | The address offered under the card. |

Props `extends ContactUsFormBlockProps, Partial<ContactUsClassicCenteredCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `eyebrow` | Eyebrow (optional) | up to 4 words · up to 26 characters | up to 4 words · up to 26 characters |
| `heading` | Heading (required) | up to 31 characters | up to 31 characters |
| `description` | Intro (optional) | up to 40 words · up to 203 characters | up to 40 words · up to 203 characters |
| `firstName`, `lastName`, `email`, `topic`, `message` | Field label (required, applied by name) | up to 3 words · up to 20 characters | up to 3 words · up to 20 characters |
| `firstNamePlaceholder`, `lastNamePlaceholder`, `emailPlaceholder`, `topicPlaceholder`, `messagePlaceholder` | Field placeholder (optional, applied by name) | up to 8 words · up to 38 characters | up to 8 words · up to 38 characters |
| `send` | Button label (required, applied by name) | up to 5 words · up to 25 characters | up to 5 words · up to 25 characters |
| `topics` | Topics (items) (optional) | drawn as 4 items, no cap in the code | drawn as 4 items, no cap in the code |

Items: `topics`: drawn as 4, no cap in the code (advisory, not a limit).

Slots with no documented limit: `consent`, `replyNote`, `alternative`, `pendingLabel`, `success`, `error`, `requiredError`, `emailError`, `consentError`, `requiredLabel`, `againLabel`, `emailAddress`.

The Arabic figures are the English ones (they were measured on the English layouts); check an Arabic text against its limit and look at the result.

## Sub-parts

Types this file imports from the shared `contact-us` item (defined there, not here):

### `ContactUsFormBlockProps`

The props every form block takes, besides its copy.

| Field | Type | Notes |
| --- | --- | --- |
| `locale`? | `ContactUsLocale` | Which language the default copy is in. The page's `dir` sets the direction. |
| `onSubmit`? | `(values: ContactUsValues) => void \| Promise<void>` | Called with the checked fields, by name. Resolve to show the thank-you panel; reject, or throw, to show the send error. The block sends nothing itself. |
| `disabled`? | `boolean` | Turns every field and the button off. |

### `ContactUsFieldDef`

| Field | Type | Notes |
| --- | --- | --- |
| `name` | `string` | The key in `onSubmit`'s values. |
| `kind` | `"text" \| "email" \| "tel" \| "date" \| "select" \| "textarea" \| "checkbox"` |  |
| `label` | `string` | The label, as Figma writes it. A required field gets no asterisk: the atom shows the word `requiredLabel` at the end of its label row. |
| `hideLabel`? | `boolean` | Keeps the label for assistive technology but draws none, for fields whose design shows no label. |
| `placeholder`? | `string` |  |
| `required`? | `boolean` |  |
| `autoComplete`? | `string` |  |
| `options`? | `readonly ContactUsOption[]` | A select's choices. |
| `size`? | `"sm" \| "md" \| "lg"` | Size of the field or checkbox: `sm`, `md` (the default) or `lg`. Fields are 32, 36 and 40px tall. |
| `radius`? | `"standard" \| "rounded"` | Corner shape of a text field or select: Figma's 8px `standard` (the default), or a `rounded` pill. |
| `endIcon`? | `React.ReactNode` | An icon after a text field's value. Sized to 16px by the atom. |
| `groupClassName`? | `string` | Classes for the field group, such as the min height Figma gives a Textarea. |
| `maxLength`? | `number` | A textarea's limit. The counter shows from 80% of it. |

### `ContactUsFormMessages`

What a block says about the outcomes of a send. Default copy comes from `contactUsFormMessages`.

| Field | Type | Notes |
| --- | --- | --- |
| `pendingLabel` | `string` | Shown on the submit button while the message sends. |
| `success` | `React.ReactNode` | Said once the message is sent. |
| `error` | `React.ReactNode` | Said when sending failed. |
| `requiredError` | `string` | Said under a required field left empty. |
| `emailError` | `string` | Said under an email field that is not an address. |
| `consentError` | `string` | Said under a required checkbox left clear. |
| `requiredLabel` | `string` | The word at the end of a required field's label row, in the atom's Top Right label slot. |
| `againLabel` | `string` | The thank-you panel's button, which brings the form back. |

## Atoms it imports

- the shared `contact-us` item: `ContactUsField`, `ContactUsForm`, `ContactUsHeader`, `ContactUsSection`, `ContactUsSubmit`, `contactUsFormMessages`, `splitCopy`, `useContactUsForm`, `ContactUsFieldDef`, `ContactUsFormBlockProps`, `ContactUsFormMessages`, `ContactUsLocale`
- icons (lucide-react): `Send`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop
