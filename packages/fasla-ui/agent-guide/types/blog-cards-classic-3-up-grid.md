# Blog Cards Classic 3-Up Grid

## Component

- Component: `BlogCardsClassic3UpGrid`
- Registry name: `blog-cards-classic-3-up-grid`
- Import: `import { BlogCardsClassic3UpGrid } from "@/components/blocks/blog-cards-classic-3-up-grid"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `blogCardsClassic3UpGridCopy` (the default copy, English and Arabic), `BlogCardsClassic3UpGridPost`
- Source in the registry: `registry/blocks/blog-cards-classic-3-up-grid/BlogCardsClassic3UpGrid.tsx`
- Description: A heading with an action button over three article cards: a cover, a category badge, the read time, a title, a summary and the author.

## Install

```bash
npx @smicolon/fasla-ui@latest add blog-cards-classic-3-up-grid
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `badge`, `avatar`, `button` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/badge.json https://fasla.smicolon.com/r/avatar.json https://fasla.smicolon.com/r/button.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Blog Cards family guide](../families/blog-cards.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **Avatars.** This Type draws the initials of a name and has **no portrait prop**: no photo can be passed, so use the block as it draws it and do not edit its source for this. The initials of a name that starts with the article "ال" come out as words ("لا"): give the people names that do not start with it, and check the avatars in the screenshot.

## Slots

Content the block takes. Every `BlogCardsClassic3UpGridProps` field below marked "from the default copy" is a `BlogCardsClassic3UpGridCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy | yes | Eyebrow | The small line over the heading. Hidden when empty. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Section title | The section heading, an `h2`. |
| `action` | `{ label: React.ReactNode; href: string }` | optional | from the default copy |  | Button label (`action.label`) | The button at the end of the header. Hidden when there is no label. |
| `posts` | `BlogCardsClassic3UpGridPost[]` | optional | from the default copy |  | Post title (`posts[].title`); Post summary (`posts[].summary`); Category label (`posts[].category`); Author name (`posts[].author`); Date (`posts[].date`); Read time (`posts[].readTime`); Posts (items) | The articles, in reading order. |
| `emptyLabel` | `React.ReactNode` | optional | from the default copy |  |  | Shown instead of the cards when `posts` is empty. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<BlogCardsClassic3UpGridCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Section title (in all 3 layouts) | 1–10 words · up to 50 characters | 1–8 words · up to 43 characters |
| `eyebrow` | Eyebrow (in all 3 layouts) | 1–6 words · up to 32 characters | 1–6 words · up to 26 characters |
| `posts[].title` | Post title (required, in all 3 layouts) | 3–11 words · up to 65 characters | 3–11 words · up to 59 characters |
| `posts[].summary` | Post summary (in all 3 layouts) | 10–34 words · up to 160 characters | 8–26 words · up to 144 characters |
| `posts[].category` | Category label (in all 3 layouts) | 1–4 words · up to 18 characters | 1–3 words · up to 19 characters |
| `posts[].author` | Author name (in some layouts) | 2 words · up to 16 characters | 2 words · up to 15 characters |
| `posts[].date` | Date (in some layouts) | up to 14 characters | up to 18 characters |
| `posts[].readTime` | Read time (in all 3 layouts) | up to 14 characters | up to 18 characters |
| `action.label` | Button label (in some layouts) | 1–5 words · up to 24 characters | 1–5 words · up to 25 characters |
| `posts` | Posts (items) (optional) | drawn as 3 items, no cap in the code | drawn as 3 items, no cap in the code |

Items: `posts`: drawn as 3, no cap in the code (advisory, not a limit).

Slots with no documented limit: `emptyLabel`.

Not carried by any Blog Cards Type: Avatar initials. Two letters in English, one or two in Arabic. No prop holds initials: the Avatar derives them from the author's name.

Not carried by any Blog Cards Type: Meta line. It runs 4 to 14 words and 58 characters (Arabic 4 to 13 and 56), for example 'Design Systems · Aug 18, 2026 · 9 min read'. No Type has one prop for the combined line: category, date and read time are separate props.

The English figures cover the English variants only; Arabic runs longer in some slots and shorter in others, so the Arabic column carries its own measurements.

## Sub-parts

### `BlogCardsClassic3UpGridPost`

| Field | Type | Notes |
| --- | --- | --- |
| `image`? | `{ src: string; alt: string }` | The cover photo. Without one the cover is a `muted` placeholder of the same size. |
| `category` | `React.ReactNode` | The category badge. |
| `readTime` | `React.ReactNode` | The read time, as written: "9 min read". |
| `title` | `React.ReactNode` | The title, an `h3`, and the card's link. |
| `summary` | `React.ReactNode` | The summary, three lines at most on Desktop. |
| `author` | `string` | The author's name. Their initials fill the avatar. |
| `date` | `React.ReactNode` | The date, as written: "Aug 18, 2026". |
| `href` | `string` | Where the card goes. |

## Atoms it imports

- [`avatar`](../atoms/avatar.md): `Avatar`
- [`badge`](../atoms/badge.md): `Badge`
- [`button`](../atoms/button.md): `buttonVariants`
- icons (lucide-react): `ArrowRightIcon`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop

This file also uses Tailwind's window prefixes: `md:` (2 classes), `lg:` (2 classes). What they set follows the window's width, not the block's: the widths come from the project's Tailwind `screens` (rule 8).
