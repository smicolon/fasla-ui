# Gallery Filter Tabs + Grid

## Component

- Component: `GalleryFilterTabsGrid`
- Registry name: `gallery-filter-tabs-grid`
- Import: `import { GalleryFilterTabsGrid } from "@/components/blocks/gallery-filter-tabs-grid"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `galleryFilterTabsGridCopy` (the default copy, English and Arabic), `GalleryFilterTabsGridPhoto`, `GalleryFilterTabsGridCategory`, `GalleryFilterTabsGridItem`
- Source in the registry: `registry/blocks/gallery-filter-tabs-grid/GalleryFilterTabsGrid.tsx`
- Description: A portfolio grid of project cards under tabs that filter it by category, with a live result count; pass your own photos.

## Install

```bash
npx @smicolon/fasla-ui@latest add gallery-filter-tabs-grid
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `badge`, `tabs` (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/badge.json https://fasla.smicolon.com/r/tabs.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Gallery family guide](../families/gallery.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `GalleryFilterTabsGridProps` field below marked "from the default copy" is a `GalleryFilterTabsGridCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy | yes | Eyebrow | The small line above the heading. Hidden when empty. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The section's heading, an `h2`. |
| `description` | `React.ReactNode` | optional | from the default copy | yes | Supporting line | The text beside (Desktop) or under (Tablet, Mobile) the heading. Hidden when empty. |
| `all` | `React.ReactNode` | optional | from the default copy |  |  | The first tab's label: the tab that shows every card. |
| `categories` | `GalleryFilterTabsGridCategory[]` | optional | from the default copy |  | Categories (items) | The other tabs, in order. Each has a `value` and a `label`. |
| `count` | `(count: number) => React.ReactNode` | optional | from the default copy |  |  | The result count at the end of the tab row, from the number of projects the active tab holds. |
| `items` | `GalleryFilterTabsGridItem[]` | optional | from the default copy |  | Card caption (`items[].title`); Number of photographs, applied by name | The cards, in order: a `title`, its `category` and an optional `href`. |
| `empty` | `React.ReactNode` | optional | from the default copy |  |  | Shown in place of the grid when there are no cards, or none in the active tab. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photos` | `GalleryFilterTabsGridPhoto[]` | optional | none: `muted` placeholders |  | Number of photographs | One photo per card, in the order of `items`: a photo stays with its card when the tabs filter the grid. The photos follow the cards in this order: Atrium refit, Brass table lamp, Studio portraits, Launch evening, Riverside offices, Ceramic series, Founders 2026, Summer meet-up. None by default: each card shows a `muted` placeholder. |
| `defaultCategory` | `string` | optional | "all" |  |  | The tab shown at first, by category `value`; `"all"` is the tab that shows every card. |
| `counts` | `Partial<Record<string, number>>` | optional | { all: 48 }, Figma's count |  |  | How many projects each tab holds, by category `value` and `"all"`, when the grid shows only some of them. A tab left out counts its own cards. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<GalleryFilterTabsGridCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `eyebrow` | Eyebrow (optional) | 1–4 words · 4–22 characters | 1–4 words · 4–24 characters |
| `heading` | Heading (required) | 2–8 words · 14–60 characters | 2–7 words · 10–54 characters |
| `description` | Supporting line (optional) | 8–26 words · 50–160 characters | 6–18 words · 40–115 characters |
| `items[].title` | Card caption (optional) | 1–6 words · 6–40 characters | 2–7 words · 8–38 characters |
| `photos` | Number of photographs (required) | drawn as 8 photos, no cap in the code | drawn as 8 photos, no cap in the code |
| `items` | Number of photographs (required, applied by name) | drawn as 8 photos, no cap in the code | drawn as 8 photos, no cap in the code |
| `categories` | Categories (items) (optional) | drawn as 4 items, no cap in the code | drawn as 4 items, no cap in the code |

Items: `categories`: drawn as 4, no cap in the code (advisory, not a limit).

Slots with no documented limit: `all`, `count`, `empty`, `defaultCategory`, `counts`.

The English figures are for English text only; Arabic does not run to the same lengths, so the Arabic column carries its own ranges.

## Sub-parts

### `GalleryFilterTabsGridPhoto`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the photo. Pass "" for a purely decorative one. |

### `GalleryFilterTabsGridCategory`

| Field | Type | Notes |
| --- | --- | --- |
| `value` | `string` | Identifies the category: a tab's value and an item's `category`. |
| `label` | `React.ReactNode` | The tab's label, and the badge on every card in the category. |

### `GalleryFilterTabsGridItem`

| Field | Type | Notes |
| --- | --- | --- |
| `title` | `React.ReactNode` | The project's name, under its photo. |
| `category` | `string` | The `value` of the category it belongs to. |
| `href`? | `string` | Where the card leads. Without it the card is not a link. |

Internal components (not exported unless noted):

- `Card` takes `{ item: GalleryFilterTabsGridItem photo: GalleryFilterTabsGridPhoto \| undefined badge: React.ReactNode }`

## Atoms it imports

- [`badge`](../atoms/badge.md): `Badge`
- [`tabs`](../atoms/tabs.md): `Tabs`, `TabsContent`, `TabsList`, `TabsTrigger`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop

This file also uses Tailwind's window prefixes: `md:` (1 class), `lg:` (1 class). What they set follows the window's width, not the block's: the widths come from the project's Tailwind `screens` (rule 8).
