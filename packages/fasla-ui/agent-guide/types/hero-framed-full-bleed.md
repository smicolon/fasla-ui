# Hero Framed Full-Bleed

## Component

- Component: `HeroFramedFullBleed`
- Registry name: `hero-framed-full-bleed`
- Import: `import { HeroFramedFullBleed } from "@/components/blocks/hero-framed-full-bleed"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `heroFramedFullBleedCopy` (the default copy, English and Arabic), `HeroFramedFullBleedAction`, `HeroFramedFullBleedPhoto`, `HeroFramedFullBleedPerson`
- Source in the registry: `registry/blocks/hero-framed-full-bleed/HeroFramedFullBleed.tsx`
- Description: One large photo in a rounded frame with the pitch laid over it and a frosted proof card; pass your own photo and faces.

## Install

```bash
npx @smicolon/fasla-ui@latest add hero-framed-full-bleed
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `avatar`, `button` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): yes
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/avatar.json https://fasla.smicolon.com/r/button.json https://fasla.smicolon.com/r/theme-inverse.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Hero family guide](../families/hero.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **Avatars.** Where this Type shows a person without a photo, the block draws initials. On an Arabic page pass a portrait for every avatar this Type lets you fill (rule 14): the initials of a name that starts with the article "ال" come out as words ("لا"). Check the avatars in the screenshot.

## Slots

Content the block takes. Every `HeroFramedFullBleedProps` field below marked "from the default copy" is a `HeroFramedFullBleedCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `label` | `React.ReactNode` | optional | from the default copy | yes | Eyebrow | The pill above the headline, on the backdrop overlay. Hidden when empty. |
| `headline` | `React.ReactNode` | optional | from the default copy |  | Headline | The headline, an `h1`. A line break in the string breaks the line. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Supporting paragraph | The paragraph under the headline. |
| `primaryAction` | `HeroFramedFullBleedAction` | optional | from the default copy |  | Button label (`primaryAction.label`) | The light button. |
| `secondaryAction` | `HeroFramedFullBleedAction \| null` | optional | from the default copy | yes | Button label (`secondaryAction.label`) | The text link beside it, with an arrow. Hidden when null. |
| `statValue` | `React.ReactNode` | optional | from the default copy |  | Stat value (repeats) | The card's figure. Shown left to right in either language. |
| `statLabel` | `React.ReactNode` | optional | from the default copy |  |  | The line under the figure. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photo` | `HeroFramedFullBleedPhoto` | optional | none: an inverse placeholder |  |  | The photo that fills the frame. None by default: the frame shows the inverse background under the overlay, so the copy stays readable. |
| `people` | `HeroFramedFullBleedPerson[]` | optional | none |  |  | The faces on the card. Figma shows three. None by default: the row is left out. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<HeroFramedFullBleedCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `label` | Eyebrow (optional) | 1–8 words · up to 54 characters · measured 12–43 | 1–7 words · up to 49 characters · measured 9–39 |
| `headline` | Headline (required) | 2–14 words · up to 68 characters · measured 9–55 | 2–10 words · up to 59 characters · measured 7–47 |
| `description` | Supporting paragraph (in some layouts) | 12–28 words · up to 162 characters · measured 67–130 | 8–24 words · up to 135 characters · measured 40–108 |
| `primaryAction.label`, `secondaryAction.label` | Button label (required) | 1–6 words · up to 31 characters · measured 7–25 | 1–5 words · up to 28 characters · measured 7–22 |
| `statValue` | Stat value (repeats) (optional) | up to 8 characters · measured 1–6 | up to 8 characters · measured 1–6 |

Slots with no documented limit: `statLabel`, `people`.

Not carried by any Hero Type: Navigation link (repeats). No Hero Type in code carries navigation, so this limit is not joined to any Type. The agent always keeps the site header.

The English figures were measured on desktop.

## Sub-parts

### `HeroFramedFullBleedAction`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `href` | `string` |  |

### `HeroFramedFullBleedPhoto`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the photo. Pass "" for a purely decorative one. |

### `HeroFramedFullBleedPerson`

| Field | Type | Notes |
| --- | --- | --- |
| `src`? | `string` | The face. Without it the avatar shows the name's initials. |
| `name` | `string` | The person's name: the photo's `alt` and the source of the initials. |

## Atoms it imports

- [`avatar`](../atoms/avatar.md): `Avatar`
- [`button`](../atoms/button.md): `buttonVariants`
- icons (lucide-react): `ArrowRight`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:48rem)`: 768px, Figma's Tablet
- `@container(min-width:90rem)`: 1440px, Figma's Desktop
