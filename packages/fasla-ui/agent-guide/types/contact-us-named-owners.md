# Contact Us Named Owners

## Component

- Component: `ContactUsNamedOwners`
- Registry name: `contact-us-named-owners`
- Import: `import { ContactUsNamedOwners } from "@/components/blocks/contact-us-named-owners"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `contactUsNamedOwnersCopy` (the default copy, English and Arabic), `ContactUsOwner`
- Source in the registry: `registry/blocks/contact-us-named-owners/ContactUsNamedOwners.tsx`
- Description: A directory of named owners with their emails, where to find and call the studio, and a dark form card.

## Install

```bash
npx @smicolon/fasla-ui@latest add contact-us-named-owners
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `avatar`, `contact-us` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/avatar.json https://fasla.smicolon.com/r/contact-us.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Contact Us family guide](../families/contact-us.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **With no handler the form shows "Thank you. Your message is on its way to the team."** and sends nothing. These screens' purpose is the backend: place the Type as it is, **say clearly in your closing message that the form is not wired and that it shows a thank-you although nothing is sent**, name each handler left empty (`onSubmit`), and **never write a handler that only pretends to succeed** (rule 22). Say it **in one sentence**; do not edit the block to remove the thank-you (rule 22). Wire `onSubmit` to the user's mail or CRM when the user gave one
- **Avatars.** This Type draws the initials of a name and has **no portrait prop**: no photo can be passed, so use the block as it draws it and do not edit its source for this. The initials of a name that starts with the article "ال" come out as words ("لا"): give the people names that do not start with it, and check the avatars in the screenshot.

## Slots

Content the block takes. Every `ContactUsNamedOwnersProps` field below marked "from the default copy" is a `ContactUsNamedOwnersCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `heading` | `string` | optional | from the default copy |  | Heading | The form card's heading, an `h2`. |
| `thanksHeading` | `string` | optional | from the default copy |  |  | The heading once the form is sent. |
| `owners` | `ContactUsOwner[]` | optional | from the default copy |  | Owners (items) | The owners, in reading order. |
| `findLabel` | `string` | optional | from the default copy |  |  | "Find us" label. |
| `findLines` | `string[]` | optional | from the default copy |  | Find lines (items) | The address, one line per item. |
| `talkLabel` | `string` | optional | from the default copy |  |  | "Talk to us" label. |
| `talkLines` | `string[]` | optional | from the default copy |  | Talk lines (items) | The phone and hours, one line per item. |
| `fullName` | `string` | optional | from the default copy |  | Field label, applied by name |  |
| `fullNamePlaceholder` | `string` | optional | from the default copy |  | Field placeholder, applied by name |  |
| `email` | `string` | optional | from the default copy |  | Field label, applied by name |  |
| `emailPlaceholder` | `string` | optional | from the default copy |  | Field placeholder, applied by name |  |
| `company` | `string` | optional | from the default copy |  | Field label, applied by name |  |
| `companyPlaceholder` | `string` | optional | from the default copy |  | Field placeholder, applied by name |  |
| `enquiry` | `string` | optional | from the default copy |  | Field label, applied by name |  |
| `enquiryPlaceholder` | `string` | optional | from the default copy |  | Field placeholder, applied by name |  |
| `enquiryOptions` | `ContactUsOption[]` | optional | from the default copy |  | Enquiry options (items) | The enquiry types. Each `value` is a key of `enquiryOwners`. |
| `message` | `string` | optional | from the default copy |  | Field label, applied by name |  |
| `messagePlaceholder` | `string` | optional | from the default copy |  | Field placeholder, applied by name |  |
| `privacy` | `string` | optional | from the default copy |  |  |  |
| `submit` | `string` | optional | from the default copy |  | Button label, applied by name |  |
| `replyTemplate` | `string` | optional | from the default copy |  |  | The confirmation. `{name}` is replaced with the owner's first name. |
| `replyFallback` | `string` | optional | from the default copy |  |  | The confirmation when no owner matches. |
| `pendingLabel` | `string` | optional | from the default copy |  |  | Shown on the submit button while the message sends. |
| `success` | `React.ReactNode` | optional | from the default copy |  |  | Said once the message is sent. |
| `error` | `React.ReactNode` | optional | from the default copy |  |  | Said when sending failed. |
| `requiredError` | `string` | optional | from the default copy |  |  | Said under a required field left empty. |
| `emailError` | `string` | optional | from the default copy |  |  | Said under an email field that is not an address. |
| `consentError` | `string` | optional | from the default copy |  |  | Said under a required checkbox left clear. |
| `requiredLabel` | `string` | optional | from the default copy |  |  | The word at the end of a required field's label row, in the atom's Top Right label slot. |
| `againLabel` | `string` | optional | from the default copy |  |  | The thank-you panel's button, which brings the form back. |
| `enquiryOwners` | `Record<string, string>` | optional |  |  |  | Which owner answers each enquiry type: the type's `value` to an owner's `id`. The default pairs each type with the owner of the same id. |

Props `extends ContactUsFormBlockProps, Partial<ContactUsNamedOwnersCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Heading (required) | up to 46 characters | up to 46 characters |
| `fullName`, `email`, `company`, `enquiry`, `message` | Field label (required, applied by name) | up to 3 words · up to 20 characters | up to 3 words · up to 20 characters |
| `fullNamePlaceholder`, `emailPlaceholder`, `companyPlaceholder`, `enquiryPlaceholder`, `messagePlaceholder` | Field placeholder (optional, applied by name) | up to 8 words · up to 38 characters | up to 8 words · up to 38 characters |
| `submit` | Button label (required, applied by name) | up to 5 words · up to 25 characters | up to 5 words · up to 25 characters |
| `owners` | Owners (items) (optional) | drawn as 4 items, no cap in the code | drawn as 4 items, no cap in the code |
| `findLines` | Find lines (items) (optional) | drawn as 2 items, no cap in the code | drawn as 2 items, no cap in the code |
| `talkLines` | Talk lines (items) (optional) | drawn as 2 items, no cap in the code | drawn as 2 items, no cap in the code |
| `enquiryOptions` | Enquiry options (items) (optional) | drawn as 4 items, no cap in the code | drawn as 4 items, no cap in the code |

Items: `owners`: drawn as 4, no cap in the code (advisory, not a limit).

Items: `findLines`: drawn as 2, no cap in the code (advisory, not a limit).

Items: `talkLines`: drawn as 2, no cap in the code (advisory, not a limit).

Items: `enquiryOptions`: drawn as 4, no cap in the code (advisory, not a limit).

Slots with no documented limit: `thanksHeading`, `findLabel`, `talkLabel`, `privacy`, `replyTemplate`, `replyFallback`, `pendingLabel`, `success`, `error`, `requiredError`, `emailError`, `consentError`, `requiredLabel`, `againLabel`, `enquiryOwners`.

The Arabic figures are the English ones (they were measured on the English layouts); check an Arabic text against its limit and look at the result.

## Sub-parts

### `ContactUsOwner`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` | What `enquiryOwners` points at. |
| `roleLabel` | `string` | The muted line above the owner: what they handle. |
| `name` | `string` | The owner's first name, shown, and used in the confirmation. |
| `email` | `string` |  |
| `initials`? | `string` | Two letters for the avatar. Defaults to the first two letters of `name`. |

Types this file imports from the shared `contact-us` item (defined there, not here):

### `ContactUsFormBlockProps`

The props every form block takes, besides its copy.

| Field | Type | Notes |
| --- | --- | --- |
| `locale`? | `ContactUsLocale` | Which language the default copy is in. The page's `dir` sets the direction. |
| `onSubmit`? | `(values: ContactUsValues) => void \| Promise<void>` | Called with the checked fields, by name. Resolve to show the thank-you panel; reject, or throw, to show the send error. The block sends nothing itself. |
| `disabled`? | `boolean` | Turns every field and the button off. |

### `ContactUsOption`

| Field | Type | Notes |
| --- | --- | --- |
| `value` | `string` |  |
| `label` | `string` |  |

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

- the shared `contact-us` item: `ContactUsField`, `ContactUsForm`, `ContactUsInverseBand`, `ContactUsSection`, `ContactUsSubmit`, `contactUsFormMessages`, `splitCopy`, `useContactUsForm`, `useReveal`, `ContactUsFieldDef`, `ContactUsFormBlockProps`, `ContactUsFormMessages`, `ContactUsLocale`, `ContactUsOption`
- [`avatar`](../atoms/avatar.md): `Avatar`
- icons (lucide-react): `ArrowRight`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop
