# Blog Cards Overlay Photo Trio

## Component

- Component: `BlogCardsOverlayPhotoTrio`
- Registry name: `blog-cards-overlay-photo-trio`
- Import: `import { BlogCardsOverlayPhotoTrio } from "@/components/blocks/blog-cards-overlay-photo-trio"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `blogCardsOverlayPhotoTrioCopy` (the default copy, English and Arabic), `BlogCardsOverlayPhotoTrioPost`
- Source in the registry: `registry/blocks/blog-cards-overlay-photo-trio/BlogCardsOverlayPhotoTrio.tsx`
- Description: Three tall photo cards with the category, title and summary in white on a dark scrim along the bottom edge.

## Install

```bash
npx @smicolon/fasla-ui@latest add blog-cards-overlay-photo-trio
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

Read section 3 of [the Blog Cards family guide](../families/blog-cards.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `BlogCardsOverlayPhotoTrioProps` field below marked "from the default copy" is a `BlogCardsOverlayPhotoTrioCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy | yes | Eyebrow | The small line over the heading. Hidden when empty. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Section title | The section heading, an `h2`. |
| `action` | `{ label: React.ReactNode; href: string }` | optional | from the default copy |  | Button label (`action.label`) | The ghost button at the end of the header. Hidden when there is no label. |
| `posts` | `BlogCardsOverlayPhotoTrioPost[]` | optional | from the default copy |  | Post title (`posts[].title`); Post summary (`posts[].summary`); Category label (`posts[].category`); Read time (`posts[].readTime`); Posts (items) | The cards, in reading order. |
| `emptyLabel` | `React.ReactNode` | optional | from the default copy |  |  | Shown instead of the cards when `posts` is empty. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<BlogCardsOverlayPhotoTrioCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Section title (in all 3 layouts) | 1–10 words · up to 50 characters | 1–8 words · up to 43 characters |
| `eyebrow` | Eyebrow (in all 3 layouts) | 1–6 words · up to 32 characters | 1–6 words · up to 26 characters |
| `posts[].title` | Post title (required, in all 3 layouts) | 3–11 words · up to 65 characters | 3–11 words · up to 59 characters |
| `posts[].summary` | Post summary (in all 3 layouts) | 10–34 words · up to 160 characters | 8–26 words · up to 144 characters |
| `posts[].category` | Category label (in all 3 layouts) | 1–4 words · up to 18 characters | 1–3 words · up to 19 characters |
| `posts[].readTime` | Read time (in all 3 layouts) | up to 14 characters | up to 18 characters |
| `action.label` | Button label (in some layouts) | 1–5 words · up to 24 characters | 1–5 words · up to 25 characters |
| `posts` | Posts (items) (optional) | drawn as 3 items, no cap in the code | drawn as 3 items, no cap in the code |

Items: `posts`: drawn as 3, no cap in the code (advisory, not a limit).

Slots with no documented limit: `emptyLabel`.

Not carried by any Blog Cards Type: Avatar initials. Two letters in English, one or two in Arabic. No prop holds initials: the Avatar derives them from the author's name.

Not carried by any Blog Cards Type: Meta line. It runs 4 to 14 words and 58 characters (Arabic 4 to 13 and 56), for example 'Design Systems · Aug 18, 2026 · 9 min read'. No Type has one prop for the combined line: category, date and read time are separate props.

The English figures cover the English variants only; Arabic runs longer in some slots and shorter in others, so the Arabic column carries its own measurements.

## Sub-parts

### `BlogCardsOverlayPhotoTrioPost`

| Field | Type | Notes |
| --- | --- | --- |
| `image`? | `{ src: string; alt: string }` | The photo filling the card. Without one the card is a `muted` placeholder of the same size. |
| `category` | `React.ReactNode` | The category, shown in capitals in English. |
| `readTime` | `React.ReactNode` | The read time, as written: "10 min". |
| `title` | `React.ReactNode` | The title, an `h3`, and the card's link. |
| `summary` | `React.ReactNode` | The summary, on show at rest. |
| `href` | `string` | Where the card goes. |

## Atoms it imports

- [`button`](../atoms/button.md): `buttonVariants`
- icons (lucide-react): `ArrowRightIcon`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop

This file also uses Tailwind's window prefixes: `md:` (2 classes), `lg:` (2 classes). What they set follows the window's width, not the block's: the widths come from the project's Tailwind `screens` (rule 8).
