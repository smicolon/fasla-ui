# About Values Spotlight

## Component

- Component: `AboutValuesSpotlight`
- Registry name: `about-values-spotlight`
- Import: `import { AboutValuesSpotlight } from "@/components/blocks/about-values-spotlight"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `aboutValuesSpotlightCopy` (the default copy, English and Arabic), `AboutValuesSpotlightValue`, `AboutValuesSpotlightPhoto`
- Source in the registry: `registry/blocks/about-values-spotlight/AboutValuesSpotlight.tsx`
- Description: A framed photo with plus-tick corners beside a list of three values, one highlighted as it reaches the middle of the screen.

## Install

```bash
npx @smicolon/fasla-ui@latest add about-values-spotlight
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: none (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route: nothing to install first

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the About family guide](../families/about.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `AboutValuesSpotlightProps` field below marked "from the default copy" is a `AboutValuesSpotlightCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The section's heading, an `h2`. |
| `values` | `AboutValuesSpotlightValue[]` | optional | from the default copy |  | Tag or value label (`values[].label`); Value or row description (`values[].statement`); Number of values, rows, tags or figures | The values, in order. Figma has three. |
| `empty` | `React.ReactNode` | optional | from the default copy |  |  | Shown in place of the list when `values` is an empty list. |
| `emptyPhoto` | `React.ReactNode` | optional | from the default copy |  |  | Shown in place of the frame when `photos` is an empty list. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `defaultActive` | `number` | optional | 1 |  |  | The value that is active before any scrolling or clicking. Figma's is the second, CRAFT. |
| `photos` | `AboutValuesSpotlightPhoto[]` | optional | none: a `muted` placeholder |  | Number of photographs | The one photo in the frame (Figma's Value Image). Photos past the first are not shown. None by default: a `muted` placeholder. An empty list shows the `emptyPhoto` line instead of the frame. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<AboutValuesSpotlightCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Heading (required) | 1–14 words · 5–64 characters | 1–11 words · 5–64 characters |
| `values[].label` | Tag or value label (optional) | 1–4 words · 4–22 characters | 1–3 words · 5–19 characters |
| `values[].statement` | Value or row description (required) | 7–34 words · 45–183 characters | 5–29 words · 32–165 characters |
| `photos` | Number of photographs (required) | 1 photos | 1 photos |
| `values` | Number of values, rows, tags or figures (required) | drawn as 3 items, no cap in the code | drawn as 3 items, no cap in the code |

Count range in the limits file (`limits/about.json`): number of photographs, 1 to 3 photos for the family, this Type as drawn: 1. The row above is what this Type was drawn for. Whether it draws any count in the range (a list) or only its own (fixed) is in section 5 of the family guide.

Slots with no documented limit: `empty`, `emptyPhoto`, `defaultActive`.

The English figures are for English text only; Arabic does not run to the same lengths in every slot (shorter story paragraph, long statement and value description; longer button label and photo caption), so the Arabic column carries its own ranges.

## Sub-parts

### `AboutValuesSpotlightValue`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` | The short uppercase label, such as "CRAFT". |
| `statement` | `React.ReactNode` | The one-sentence statement under it. |

### `AboutValuesSpotlightPhoto`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the photo. Pass "" for a purely decorative one. |

## Atoms it imports

- icons (lucide-react): `Plus`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop

This file also uses Tailwind's window prefixes: `md:` (2 classes), `lg:` (1 class). What they set follows the window's width, not the block's: the widths come from the project's Tailwind `screens` (rule 8).
