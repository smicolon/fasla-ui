# Hero Masked Type Reveal

## Component

- Component: `HeroMaskedTypeReveal`
- Registry name: `hero-masked-type-reveal`
- Import: `import { HeroMaskedTypeReveal } from "@/components/blocks/hero-masked-type-reveal"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `heroMaskedTypeRevealCopy` (the default copy, English and Arabic), `HeroMaskedTypeRevealAction`, `HeroMaskedTypeRevealPlayAction`, `HeroMaskedTypeRevealPhoto`
- Source in the registry: `registry/blocks/hero-masked-type-reveal/HeroMaskedTypeReveal.tsx`
- Description: A huge two-line word with a photo sweeping into its letters, a film-still card with a play link, and one button; pass your own photos.

## Install

```bash
npx @smicolon/fasla-ui@latest add hero-masked-type-reveal
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `button` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): yes
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/button.json https://fasla.smicolon.com/r/theme-inverse.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Hero family guide](../families/hero.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `HeroMaskedTypeRevealProps` field below marked "from the default copy" is a `HeroMaskedTypeRevealCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy | yes | Eyebrow | The line above the word. Hidden when empty. |
| `headline` | `React.ReactNode` | optional | from the default copy |  | Display word | The word, an `h1`, with the photo inside its letters. A line break in the string breaks the line. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Supporting paragraph | The paragraph along the foot. |
| `primaryAction` | `HeroMaskedTypeRevealAction` | optional | from the default copy |  | Button label (`primaryAction.label`) | The solid button beside it. |
| `playAction` | `HeroMaskedTypeRevealPlayAction \| null` | optional | from the default copy | yes | Button label (`playAction.label`) | The round play button on the still: a link to the film, not a player. Hidden when null. |
| `caption` | `React.ReactNode` | optional | from the default copy | yes |  | The plate at the still's foot: the film's title and running time. Hidden when empty. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photo` | `HeroMaskedTypeRevealPhoto` | optional | none: `foreground` letters |  |  | The photo inside the letters. It is painted as the word's background, so its `alt` is never read: the word itself is the heading, and the photo is decorative. None by default: the letters fill with the `foreground` colour instead, and still sweep in. |
| `stillPhoto` | `HeroMaskedTypeRevealPhoto` | optional | none: a `muted` placeholder |  |  | The film still on the card. None by default: the card shows the `muted` colour in its place. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<HeroMaskedTypeRevealCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `eyebrow` | Eyebrow (optional) | 1–8 words · up to 54 characters · measured 12–43 | 1–7 words · up to 49 characters · measured 9–39 |
| `headline` | Display word (required in 2 layouts) | 1–3 words · up to 18 characters · measured 9–14 | 1–3 words · up to 15 characters · measured 4–12 |
| `description` | Supporting paragraph (in some layouts) | 12–28 words · up to 162 characters · measured 67–130 | 8–24 words · up to 135 characters · measured 40–108 |
| `primaryAction.label` | Button label (required) | 1–6 words · up to 31 characters · measured 7–25 | 1–5 words · up to 28 characters · measured 7–22 |
| `playAction.label` | Button label (required) | 1–6 words · up to 31 characters · measured 7–25 | 1–5 words · up to 28 characters · measured 7–22 |

Slots with no documented limit: `caption`, `stillPhoto`.

Not carried by any Hero Type: Navigation link (repeats). No Hero Type in code carries navigation, so this limit is not joined to any Type. The agent always keeps the site header.

The English figures were measured on desktop.

## Sub-parts

### `HeroMaskedTypeRevealAction`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `href` | `string` |  |

### `HeroMaskedTypeRevealPlayAction`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `string` | The link's accessible name: it shows only a play glyph. |
| `href` | `string` |  |

### `HeroMaskedTypeRevealPhoto`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the photo. Pass "" for a purely decorative one. |

## Atoms it imports

- [`button`](../atoms/button.md): `buttonVariants`
- icons (lucide-react): `Play`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:48rem)`: 768px, Figma's Tablet
- `@container(min-width:90rem)`: 1440px, Figma's Desktop
