# Contact Us Map Split

## Component

- Component: `ContactUsMapSplit`
- Registry name: `contact-us-map-split`
- Import: `import { ContactUsMapSplit } from "@/components/blocks/contact-us-map-split"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `contactUsMapSplitCopy` (the default copy, English and Arabic)
- Source in the registry: `registry/blocks/contact-us-map-split/ContactUsMapSplit.tsx`
- Description: A photo slot with a pin card on top, beside the address rows, a Get directions link and an Email the studio link.

## Install

```bash
npx @smicolon/fasla-ui@latest add contact-us-map-split
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `button`, `contact-us` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/button.json https://fasla.smicolon.com/r/contact-us.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Contact Us family guide](../families/contact-us.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **No map**. Ask the user for an image of the real place (rules 3 and 14 allow a stock photo, but a stock photo of a generic map misleads: say in the closing message that it is a stand-in). Never present the photo as a live map

## Slots

Content the block takes. Every `ContactUsMapSplitProps` field below marked "from the default copy" is a `ContactUsMapSplitCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `pinName` | `string` | optional | from the default copy |  |  | The Map Pin Card's name. |
| `pinAddress` | `string` | optional | from the default copy |  |  | The Map Pin Card's address line. |
| `eyebrow` | `string` | optional | from the default copy |  | Eyebrow | The small line above the heading. |
| `heading` | `string` | optional | from the default copy |  | Heading | The heading, an `h2`. |
| `description` | `string` | optional | from the default copy |  | Intro | The line under the heading. |
| `addressLabel` | `string` | optional | from the default copy |  |  | The address row's label. |
| `addressValue` | `string` | optional | from the default copy |  |  | The address row's value. |
| `hoursLabel` | `string` | optional | from the default copy |  |  | The hours row's label. |
| `hoursValue` | `string` | optional | from the default copy |  |  | The hours row's value. |
| `phoneLabel` | `string` | optional | from the default copy |  |  | The phone row's label. |
| `phoneValue` | `string` | optional | from the default copy |  |  | The phone row's value, as shown. |
| `directionsLabel` | `string` | optional | from the default copy |  | Button label, applied by name | "Get directions". |
| `emailLabel` | `string` | optional | from the default copy |  |  | "Email the studio". |
| `locale` | `ContactUsLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photo` | `ContactUsPhoto` | optional |  |  |  | The photo in the map slot. A `muted` ground shows without one. |
| `directionsHref` | `string` | optional |  |  |  | Where "Get directions" goes. |
| `emailAddress` | `string` | optional |  |  |  | The address "Email the studio" writes to. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, keyof ContactUsMapSplitCopy>, Partial<ContactUsMapSplitCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `eyebrow` | Eyebrow (optional) | up to 4 words · up to 26 characters | up to 4 words · up to 26 characters |
| `heading` | Heading (required) | up to 28 characters | up to 28 characters |
| `description` | Intro (optional) | up to 40 words · up to 203 characters | up to 40 words · up to 203 characters |
| `directionsLabel` | Button label (required, applied by name) | up to 5 words · up to 25 characters | up to 5 words · up to 25 characters |

Slots with no documented limit: `pinName`, `pinAddress`, `addressLabel`, `addressValue`, `hoursLabel`, `hoursValue`, `phoneLabel`, `phoneValue`, `emailLabel`, `directionsHref`, `emailAddress`.

The Arabic figures are the English ones (they were measured on the English layouts); check an Arabic text against its limit and look at the result.

## Sub-parts

Types this file imports from the shared `contact-us` item (defined there, not here):

### `ContactUsPhoto`

A photo a block shows. No block ships with one: pass your own. Alt is empty ("") for a decorative photo. The slot crops the photo to fill it, around its middle; `focus` moves that middle, as Figma's image crops do.

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` |  |
| `focus`? | `{ base?: string; tablet?: string; desktop?: string }` | Where the slot's crop is centred, as CSS `object-position` values such as "50% 81%": on a phone (`base`), from Tablet (`tablet`) and from Desktop (`desktop`). Each falls back to the one before, and all to the middle. |

Internal components (not exported unless noted):

- `Row` takes `{ icon: React.ReactNode; label: string; children: React.ReactNode }`

## Atoms it imports

- the shared `contact-us` item: `ContactUsPhotoSlot`, `ContactUsSection`, `splitCopy`, `useReveal`, `ContactUsLocale`, `ContactUsPhoto`
- [`button`](../atoms/button.md): `buttonVariants`
- icons (lucide-react): `Clock`, `MapPin`, `Phone`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop
