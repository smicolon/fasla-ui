# Hero Split Band Headline

## Component

- Component: `HeroSplitBandHeadline`
- Registry name: `hero-split-band-headline`
- Import: `import { HeroSplitBandHeadline } from "@/components/blocks/hero-split-band-headline"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `heroSplitBandHeadlineCopy` (the default copy, English and Arabic), `HeroSplitBandHeadlineLink`, `HeroSplitBandHeadlinePhoto`
- Source in the registry: `registry/blocks/hero-split-band-headline/HeroSplitBandHeadline.tsx`
- Description: A split band, part colour and part photo, with an inset photo and a huge word across the split, above a badge, headline and paragraph; pass your own photos.

## Install

```bash
npx @smicolon/fasla-ui@latest add hero-split-band-headline
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `badge`, `button` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): yes
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/badge.json https://fasla.smicolon.com/r/button.json https://fasla.smicolon.com/r/theme-inverse.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Hero family guide](../families/hero.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `HeroSplitBandHeadlineProps` field below marked "from the default copy" is a `HeroSplitBandHeadlineCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `badge` | `React.ReactNode` | optional | from the default copy | yes | Eyebrow | The solid badge above the headline. Hidden when empty. |
| `word` | `React.ReactNode` | optional | from the default copy | yes | Display word | The huge word across the band's split. One line: keep it short. Hidden when empty. |
| `counter` | `React.ReactNode` | optional | from the default copy | yes |  | The counter beside the arrows, such as "1 of 4". Hidden when empty. |
| `previousLink` | `HeroSplitBandHeadlineLink \| null` | optional | from the default copy | yes |  | The arrow back. Hidden when null. |
| `nextLink` | `HeroSplitBandHeadlineLink \| null` | optional | from the default copy | yes |  | The arrow forward. Hidden when null. |
| `headline` | `React.ReactNode` | optional | from the default copy |  | Headline | The headline, an `h1`. A line break in the string breaks the line. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Supporting paragraph | The paragraph under the headline. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photo` | `HeroSplitBandHeadlinePhoto` | optional | none: an inverse placeholder |  |  | The photo that fills the band's end half, and the whole band on Mobile. None by default: the half shows the inverse background, so the word stays readable. |
| `insetPhoto` | `HeroSplitBandHeadlinePhoto` | optional | none: a `muted` placeholder |  |  | The inset photo on the coloured half. Tablet and Desktop only. None by default: a `muted` placeholder of the same size. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<HeroSplitBandHeadlineCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `badge` | Eyebrow (optional) | 1–8 words · up to 54 characters · measured 12–43 | 1–7 words · up to 49 characters · measured 9–39 |
| `headline` | Headline (required) | 2–14 words · up to 68 characters · measured 9–55 | 2–10 words · up to 59 characters · measured 7–47 |
| `word` | Display word (required in 2 layouts) | 1–3 words · up to 18 characters · measured 9–14 | 1–3 words · up to 15 characters · measured 4–12 |
| `description` | Supporting paragraph (in some layouts) | 12–28 words · up to 162 characters · measured 67–130 | 8–24 words · up to 135 characters · measured 40–108 |

Slots with no documented limit: `counter`, `previousLink`, `nextLink`, `insetPhoto`.

Not carried by any Hero Type: Navigation link (repeats). No Hero Type in code carries navigation, so this limit is not joined to any Type. The agent always keeps the site header.

The English figures were measured on desktop.

## Sub-parts

### `HeroSplitBandHeadlineLink`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `string` | The link's accessible name. The button shows only its arrow. |
| `href` | `string` |  |

### `HeroSplitBandHeadlinePhoto`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the photo. Pass "" for a purely decorative one. |

## Atoms it imports

- [`badge`](../atoms/badge.md): `Badge`
- [`button`](../atoms/button.md): `buttonVariants`
- icons (lucide-react): `ArrowLeft`, `ArrowRight`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:48rem)`: 768px, Figma's Tablet
- `@container(min-width:90rem)`: 1440px, Figma's Desktop
