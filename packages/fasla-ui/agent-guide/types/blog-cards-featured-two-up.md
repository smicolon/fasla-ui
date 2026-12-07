# Blog Cards Featured + Two-Up

## Component

- Component: `BlogCardsFeaturedTwoUp`
- Registry name: `blog-cards-featured-two-up`
- Import: `import { BlogCardsFeaturedTwoUp } from "@/components/blocks/blog-cards-featured-two-up"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `blogCardsFeaturedTwoUpCopy` (the default copy, English and Arabic), `BlogCardsFeaturedTwoUpPost`
- Source in the registry: `registry/blocks/blog-cards-featured-two-up/BlogCardsFeaturedTwoUp.tsx`
- Description: A heading on a muted band over one large featured article and two smaller ones beside it, each with a cover, a category badge and an author.

## Install

```bash
npx @smicolon/fasla-ui@latest add blog-cards-featured-two-up
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `badge`, `avatar` (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/badge.json https://fasla.smicolon.com/r/avatar.json`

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

Content the block takes. Every `BlogCardsFeaturedTwoUpProps` field below marked "from the default copy" is a `BlogCardsFeaturedTwoUpCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy | yes | Eyebrow | The small line over the heading. Hidden when empty. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Section title | The section heading, an `h2`. |
| `description` | `React.ReactNode` | optional | from the default copy | yes | Section description, applied by name | The line under the heading. Hidden when empty. |
| `posts` | `BlogCardsFeaturedTwoUpPost[]` | optional | from the default copy |  | Post title (`posts[].title`); Post summary (`posts[].summary`); Category label (`posts[].category`); Author name (`posts[].author`); Date (`posts[].date`); Read time (`posts[].readTime`); Posts (items) | The featured article first, then the side articles. |
| `emptyLabel` | `React.ReactNode` | optional | from the default copy |  |  | Shown instead of the cards when `posts` is empty. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<BlogCardsFeaturedTwoUpCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Section title (in all 3 layouts) | 1–10 words · up to 50 characters | 1–8 words · up to 43 characters |
| `eyebrow` | Eyebrow (in all 3 layouts) | 1–6 words · up to 32 characters | 1–6 words · up to 26 characters |
| `description` | Section description (in some layouts, applied by name) | 8–18 words · up to 115 characters | 7–14 words · up to 94 characters |
| `posts[].title` | Post title (required, in all 3 layouts) | 3–11 words · up to 65 characters | 3–11 words · up to 59 characters |
| `posts[].summary` | Post summary (in all 3 layouts) | 10–34 words · up to 160 characters | 8–26 words · up to 144 characters |
| `posts[].category` | Category label (in all 3 layouts) | 1–4 words · up to 18 characters | 1–3 words · up to 19 characters |
| `posts[].author` | Author name (in some layouts) | 2 words · up to 16 characters | 2 words · up to 15 characters |
| `posts[].date` | Date (in some layouts) | up to 14 characters | up to 18 characters |
| `posts[].readTime` | Read time (in all 3 layouts) | up to 14 characters | up to 18 characters |
| `posts` | Posts (items) (optional) | drawn as 3 items, no cap in the code, at least 1 | drawn as 3 items, no cap in the code, at least 1 |

Items: `posts`: drawn as 3 (at least 1), no cap in the code (advisory, not a limit).

Slots with no documented limit: `emptyLabel`.

Not carried by any Blog Cards Type: Avatar initials. Two letters in English, one or two in Arabic. No prop holds initials: the Avatar derives them from the author's name.

Not carried by any Blog Cards Type: Meta line. It runs 4 to 14 words and 58 characters (Arabic 4 to 13 and 56), for example 'Design Systems · Aug 18, 2026 · 9 min read'. No Type has one prop for the combined line: category, date and read time are separate props.

The English figures cover the English variants only; Arabic runs longer in some slots and shorter in others, so the Arabic column carries its own measurements.

## Sub-parts

### `BlogCardsFeaturedTwoUpPost`

| Field | Type | Notes |
| --- | --- | --- |
| `image`? | `{ src: string; alt: string }` | The cover photo. Without one the cover is a `muted` placeholder of the same size. |
| `category` | `React.ReactNode` | The category badge. |
| `readTime` | `React.ReactNode` | The read time, as written: "8 min read". |
| `title` | `React.ReactNode` | The title, an `h3`, and the card's link. |
| `summary`? | `React.ReactNode` | The summary. Only the featured card, the first, shows one. |
| `author` | `string` | The author's name. Their initials fill the avatar. |
| `date` | `React.ReactNode` | The date, as written: "Jul 28, 2026". |
| `href` | `string` | Where the card goes. |

Internal components (not exported unless noted):

- `Byline` takes `{ author: string; date: React.ReactNode; size: "32" \| "20" }`

## Atoms it imports

- [`avatar`](../atoms/avatar.md): `Avatar`
- [`badge`](../atoms/badge.md): `Badge`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop

This file also uses Tailwind's window prefixes: `md:` (2 classes), `lg:` (2 classes). What they set follows the window's width, not the block's: the widths come from the project's Tailwind `screens` (rule 8).
