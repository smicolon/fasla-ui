# Hero Video Spotlight

## Component

- Component: `HeroVideoSpotlight`
- Registry name: `hero-video-spotlight`
- Import: `import { HeroVideoSpotlight } from "@/components/blocks/hero-video-spotlight"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `heroVideoSpotlightCopy` (the default copy, English and Arabic), `HeroVideoSpotlightVideo`, `HeroVideoSpotlightPoster`, `HeroVideoSpotlightCaptions`
- Source in the registry: `registry/blocks/hero-video-spotlight/HeroVideoSpotlight.tsx`
- Description: A centred headline over a large film card that plays with native controls; pass your own video and poster.

## Install

```bash
npx @smicolon/fasla-ui@latest add hero-video-spotlight
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: none (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): yes
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-inverse.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Hero family guide](../families/hero.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `HeroVideoSpotlightProps` field below marked "from the default copy" is a `HeroVideoSpotlightCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `headline` | `React.ReactNode` | optional | from the default copy |  | Headline | The headline, an `h1`. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Supporting paragraph | The line under the headline. |
| `videoTitle` | `React.ReactNode` | optional | from the default copy | yes |  | The film's title, in the panel at the card's bottom start. Also the player's name. Hidden when empty. |
| `videoDescription` | `React.ReactNode` | optional | from the default copy | yes |  | The line under the title. Hidden when empty. |
| `duration` | `React.ReactNode` | optional | from the default copy | yes |  | The running time, in the chip at the card's bottom end. Shown left to right. Hidden when empty. |
| `playLabel` | `string` | optional | from the default copy |  |  | The play button's accessible name. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `video` | `HeroVideoSpotlightVideo` | optional | none: a still card |  |  | The film. None by default: the card is a still, with no play button. |
| `poster` | `HeroVideoSpotlightPoster` | optional | none: a `muted` placeholder |  |  | The still shown before the film plays, usually its first frame. None by default: the card shows the `muted` colour in its place. |
| `captions` | `HeroVideoSpotlightCaptions[]` | optional | none |  |  | Caption tracks, one per language, offered in the player's captions menu. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<HeroVideoSpotlightCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `headline` | Headline (required) | 2–14 words · up to 68 characters · measured 9–55 | 2–10 words · up to 59 characters · measured 7–47 |
| `description` | Supporting paragraph (in some layouts) | 12–28 words · up to 162 characters · measured 67–130 | 8–24 words · up to 135 characters · measured 40–108 |

Slots with no documented limit: `videoTitle`, `videoDescription`, `duration`, `playLabel`, `video`, `poster`, `captions`.

Not carried by any Hero Type: Navigation link (repeats). No Hero Type in code carries navigation, so this limit is not joined to any Type. The agent always keeps the site header.

The English figures were measured on desktop.

## Sub-parts

### `HeroVideoSpotlightVideo`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `type`? | `string` | The file's media type, such as "video/webm". Lets the browser skip a format it cannot play. |
| `crossOrigin`? | `"anonymous" \| "use-credentials"` | The video's CORS mode. Set it when the captions come from another origin: a browser loads a cross-origin caption track only when the video asks for CORS, and the video's own server then has to allow it too. |

### `HeroVideoSpotlightPoster`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the still. Pass "" for a purely decorative one. |

### `HeroVideoSpotlightCaptions`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` | A WebVTT file. From another origin it needs CORS headers, and the video's `crossOrigin` set. |
| `srcLang` | `string` | The captions' language, such as "en" or "ar". |
| `label` | `string` | The name the player's captions menu shows. |
| `default`? | `boolean` | Turns these captions on from the start. |

## Atoms it imports

None.

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:48rem)`: 768px, Figma's Tablet
- `@container(min-width:90rem)`: 1440px, Figma's Desktop
