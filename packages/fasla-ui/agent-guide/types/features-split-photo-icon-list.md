# Features Split Photo + Icon List

## Component

- Component: `FeaturesSplitPhotoIconList`
- Registry name: `features-split-photo-icon-list`
- Import: `import { FeaturesSplitPhotoIconList } from "@/components/blocks/features-split-photo-icon-list"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `featuresSplitPhotoIconListCopy` (the default copy, English and Arabic), `FeaturesSplitPhotoIconListItem`
- Source in the registry: `registry/blocks/features-split-photo-icon-list/FeaturesSplitPhotoIconList.tsx`
- Description: Copy beside a square photo: a heading and a line over three items, each an icon chip, a title and a line.

## Install

```bash
npx @smicolon/fasla-ui@latest add features-split-photo-icon-list
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `features` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/features.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Features family guide](../families/features.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `FeaturesSplitPhotoIconListProps` field below marked "from the default copy" is a `FeaturesSplitPhotoIconListCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy |  | Eyebrow | The 12px line above the heading. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The section's heading, an `h2`. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Intro paragraph | The line under the heading. |
| `items` | `FeaturesSplitPhotoIconListItem[]` | optional | from the default copy |  | Item title (`items[].title`); Item description (`items[].description`); Items (items) | The items, in order. |
| `locale` | `FeaturesLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photo` | `FeaturesPhoto` | optional |  |  |  | The photo beside the copy. A `muted` placeholder shows without it. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<FeaturesSplitPhotoIconListCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `eyebrow` | Eyebrow (optional) | up to 5 words · up to 30 characters | up to 5 words · up to 30 characters |
| `heading` | Heading (required) | up to 17 words · up to 90 characters | up to 15 words · up to 85 characters |
| `description` | Intro paragraph (optional) | up to 42 words · up to 225 characters | up to 34 words · up to 185 characters |
| `items[].title` | Item title (required for every item) | up to 40 characters | up to 8 words · up to 40 characters |
| `items[].description` | Item description (optional) | up to 110 characters | up to 28 words · up to 170 characters |
| `items` | Items (items) (optional) | drawn as 3 items, no cap in the code | drawn as 3 items, no cap in the code |

Items: `items`: drawn as 3, no cap in the code (advisory, not a limit).

Slots with no documented limit: none.

The English figures cover the English variants only; the Arabic variants were measured on their own and their numbers differ in nine of the ten rows (mostly lower, the panel headline higher), so the Arabic column carries its own ceilings.

## Sub-parts

### `FeaturesSplitPhotoIconListItem`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` | Keys the item. |
| `title` | `React.ReactNode` | The item's title. |
| `description` | `React.ReactNode` | One line on it. |
| `icon`? | `React.ElementType` | The Lucide mark in the chip. |

Types this file imports from the shared `features` item (defined there, not here):

### `FeaturesPhoto`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the photo. Pass "" for a purely decorative one. |

## Atoms it imports

- the shared `features` item: `FeaturesHeader`, `FeaturesPhotoSlot`, `FeaturesSection`, `FeaturesLocale`, `FeaturesPhoto`
- icons (lucide-react): `Plug`, `ShieldCheck`, `Workflow`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:72rem)`: 1152px, Figma's Desktop
