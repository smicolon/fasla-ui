# Gallery Culture Photo Grid

## Component

- Component: `GalleryCulturePhotoGrid`
- Registry name: `gallery-culture-photo-grid`
- Import: `import { GalleryCulturePhotoGrid } from "@/components/blocks/gallery-culture-photo-grid"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `galleryCulturePhotoGridCopy` (the default copy, English and Arabic), `GalleryCulturePhotoGridPhoto`, `GalleryCulturePhotoGridItem`
- Source in the registry: `registry/blocks/gallery-culture-photo-grid/GalleryCulturePhotoGrid.tsx`
- Description: A grid of captioned photos, a title and a date under each, three across on desktop; pass your own photos.

## Install

```bash
npx @smicolon/fasla-ui@latest add gallery-culture-photo-grid
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: none (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route: nothing to install first

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Gallery family guide](../families/gallery.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `GalleryCulturePhotoGridProps` field below marked "from the default copy" is a `GalleryCulturePhotoGridCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy |  | Eyebrow | The short label above the heading. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The section's heading, an `h2`. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Supporting line | The line of text under the heading. |
| `items` | `GalleryCulturePhotoGridItem[]` | optional | from the default copy |  | Card caption (`items[].title`); Caption meta (date, count or place) (`items[].meta`); Number of photographs, applied by name | The cards, in order. Each has a `title`, a `meta` and an optional `image`. |
| `empty` | `React.ReactNode` | optional | from the default copy |  |  | Shown in place of the grid when `items` is empty. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<GalleryCulturePhotoGridCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `eyebrow` | Eyebrow (optional) | 1–4 words · 4–22 characters | 1–4 words · 4–24 characters |
| `heading` | Heading (required) | 2–8 words · 14–60 characters | 2–7 words · 10–54 characters |
| `description` | Supporting line (optional) | 8–26 words · 50–160 characters | 6–18 words · 40–115 characters |
| `items[].title` | Card caption (optional) | 1–6 words · 6–40 characters | 2–7 words · 8–38 characters |
| `items[].meta` | Caption meta (date, count or place) (optional) | 2–5 words · 6–28 characters | 1–7 words · 6–34 characters |
| `items` | Number of photographs (required, applied by name) | drawn as 6 photos, no cap in the code | drawn as 6 photos, no cap in the code |

Slots with no documented limit: `empty`.

The English figures are for English text only; Arabic does not run to the same lengths, so the Arabic column carries its own ranges.

## Sub-parts

### `GalleryCulturePhotoGridPhoto`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the photo. Pass "" for a purely decorative one. |

### `GalleryCulturePhotoGridItem`

| Field | Type | Notes |
| --- | --- | --- |
| `title` | `React.ReactNode` | The caption's title, at the start. One line; trims when too long. |
| `meta` | `React.ReactNode` | The short note at the caption's end: a month, a cadence. One line. |
| `image`? | `GalleryCulturePhotoGridPhoto` | The card's photo. None by default: the card shows a `muted` placeholder. |

## Atoms it imports

None.

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop

This file also uses Tailwind's window prefixes: `md:` (1 class), `lg:` (1 class). What they set follows the window's width, not the block's: the widths come from the project's Tailwind `screens` (rule 8).
