# Features Media Rail

## Component

- Component: `FeaturesMediaRail`
- Registry name: `features-media-rail`
- Import: `import { FeaturesMediaRail } from "@/components/blocks/features-media-rail"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `featuresMediaRailCopy` (the default copy, English and Arabic), `FeaturesMediaTile`
- Source in the registry: `registry/blocks/features-media-rail/FeaturesMediaRail.tsx`
- Description: A heading with a note over four tall photo tiles with a title and a line, a sideways rail on mobile.

## Install

```bash
npx @smicolon/fasla-ui@latest add features-media-rail
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `features` (the install brings them with the block)
- npm packages it needs: none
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

Content the block takes. Every `FeaturesMediaRailProps` field below marked "from the default copy" is a `FeaturesMediaRailCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy |  | Eyebrow | The 12px line above the heading. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The section's heading, an `h2`. |
| `note` | `React.ReactNode` | optional | from the default copy |  | Intro paragraph, applied by name | The note beside the heading. |
| `tiles` | `FeaturesMediaTile[]` | optional | from the default copy |  | Item title (`tiles[].title`); Item description (`tiles[].description`); Tiles (items) | The tiles, in order. |
| `railLabel` | `string` | optional | from the default copy |  |  | Names the scrolling rail on Mobile for assistive technology. |
| `locale` | `FeaturesLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<FeaturesMediaRailCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `eyebrow` | Eyebrow (optional) | up to 5 words · up to 30 characters | up to 5 words · up to 30 characters |
| `heading` | Heading (required) | up to 17 words · up to 90 characters | up to 15 words · up to 85 characters |
| `note` | Intro paragraph (optional, applied by name) | up to 42 words · up to 225 characters | up to 34 words · up to 185 characters |
| `tiles[].title` | Item title (required for every item) | up to 20 characters | up to 8 words · up to 40 characters |
| `tiles[].description` | Item description (optional) | up to 70 characters | up to 28 words · up to 170 characters |
| `tiles` | Tiles (items) (optional) | drawn as 4 items, no cap in the code | drawn as 4 items, no cap in the code |

Items: `tiles`: drawn as 4, no cap in the code (advisory, not a limit).

Slots with no documented limit: `railLabel`.

The English figures cover the English variants only; the Arabic variants were measured on their own and their numbers differ in nine of the ten rows (mostly lower, the panel headline higher), so the Arabic column carries its own ceilings.

## Sub-parts

### `FeaturesMediaTile`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` | Keys the tile. |
| `title` | `React.ReactNode` | The tile's title. |
| `description` | `React.ReactNode` | The line under it. |
| `image`? | `FeaturesPhoto` | The tile's photo. |

Types this file imports from the shared `features` item (defined there, not here):

### `FeaturesPhoto`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the photo. Pass "" for a purely decorative one. |

## Atoms it imports

- the shared `features` item: `FeaturesHeader`, `FeaturesPhotoSlot`, `FeaturesSection`, `FeaturesLocale`, `FeaturesPhoto`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:48rem)`: 768px, Figma's Tablet
- `@container(min-width:72rem)`: 1152px, Figma's Desktop
