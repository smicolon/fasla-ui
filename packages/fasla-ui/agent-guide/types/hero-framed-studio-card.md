# Hero Framed Studio Card

## Component

- Component: `HeroFramedStudioCard`
- Registry name: `hero-framed-studio-card`
- Import: `import { HeroFramedStudioCard } from "@/components/blocks/hero-framed-studio-card"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `heroFramedStudioCardCopy` (the default copy, English and Arabic), `HeroFramedStudioCardAction`, `HeroFramedStudioCardPhoto`
- Source in the registry: `registry/blocks/hero-framed-studio-card/HeroFramedStudioCard.tsx`
- Description: A framed studio card with a client testimonial, two calls to action, a photo and a strip of client wordmarks; pass your own photos.

## Install

```bash
npx @smicolon/fasla-ui@latest add hero-framed-studio-card
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `avatar`, `badge`, `button` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/avatar.json https://fasla.smicolon.com/r/badge.json https://fasla.smicolon.com/r/button.json`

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

Content the block takes. Every `HeroFramedStudioCardProps` field below marked "from the default copy" is a `HeroFramedStudioCardCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `badge` | `React.ReactNode` | optional | from the default copy | yes | Eyebrow | The outline badge above the headline, after its dot. Hidden when empty. |
| `headline` | `React.ReactNode` | optional | from the default copy |  | Headline | The headline, an `h1`. A line break in the string breaks the line. |
| `client` | `React.ReactNode` | optional | from the default copy |  |  | The client whose words follow, set as a wordmark. |
| `storyAction` | `HeroFramedStudioCardAction \| null` | optional | from the default copy | yes | Button label (`storyAction.label`) | The link beside the client's name, with an arrow. Hidden when null. |
| `quote` | `React.ReactNode` | optional | from the default copy |  |  | The client's words, quotation marks included. |
| `authorName` | `React.ReactNode` | optional | from the default copy |  |  | Who said it. |
| `authorRole` | `React.ReactNode` | optional | from the default copy |  |  | Their role, under the name. |
| `primaryAction` | `HeroFramedStudioCardAction` | optional | from the default copy |  | Button label (`primaryAction.label`) | The solid button. |
| `secondaryAction` | `HeroFramedStudioCardAction \| null` | optional | from the default copy | yes | Button label (`secondaryAction.label`) | The soft button beside it. Hidden when null. |
| `clientsLabel` | `React.ReactNode` | optional | from the default copy |  |  | The label that leads the strip. A line break in the string breaks the line, from Tablet up. |
| `clients` | `React.ReactNode[]` | optional | from the default copy |  | Clients (items) | The client wordmarks in the strip, set as text. Figma shows five. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photo` | `HeroFramedStudioCardPhoto` | optional | none: a `muted` placeholder |  |  | The photo beside the copy. None by default: a `muted` placeholder of the same size. |
| `authorPhoto` | `HeroFramedStudioCardPhoto` | optional | none: the avatar's icon |  |  | The face beside the quote's author. Its `alt` can be "": the name beside it already says who it is. None by default: the avatar shows its icon. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<HeroFramedStudioCardCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `badge` | Eyebrow (optional) | 1–8 words · up to 54 characters · measured 12–43 | 1–7 words · up to 49 characters · measured 9–39 |
| `headline` | Headline (required) | 2–14 words · up to 68 characters · measured 9–55 | 2–10 words · up to 59 characters · measured 7–47 |
| `primaryAction.label`, `secondaryAction.label` | Button label (required) | 1–6 words · up to 31 characters · measured 7–25 | 1–5 words · up to 28 characters · measured 7–22 |
| `storyAction.label` | Button label (required) | 1–6 words · up to 31 characters · measured 7–25 | 1–5 words · up to 28 characters · measured 7–22 |
| `clients` | Clients (items) (optional) | drawn as 5 items, no cap in the code | drawn as 5 items, no cap in the code |

Items: `clients`: drawn as 5, no cap in the code (advisory, not a limit).

Slots with no documented limit: `client`, `quote`, `authorName`, `authorRole`, `clientsLabel`, `authorPhoto`.

Not carried by any Hero Type: Navigation link (repeats). No Hero Type in code carries navigation, so this limit is not joined to any Type. The agent always keeps the site header.

The English figures were measured on desktop.

## Sub-parts

### `HeroFramedStudioCardAction`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `href` | `string` |  |

### `HeroFramedStudioCardPhoto`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the photo. Pass "" for a purely decorative one. |

## Atoms it imports

- [`avatar`](../atoms/avatar.md): `Avatar`
- [`badge`](../atoms/badge.md): `Badge`
- [`button`](../atoms/button.md): `buttonVariants`
- icons (lucide-react): `ArrowUpRight`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:48rem)`: 768px, Figma's Tablet
- `@container(min-width:90rem)`: 1440px, Figma's Desktop
