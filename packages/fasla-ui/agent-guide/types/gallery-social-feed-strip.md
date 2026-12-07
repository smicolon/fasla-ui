# Gallery Social Feed Strip

## Component

- Component: `GallerySocialFeedStrip`
- Registry name: `gallery-social-feed-strip`
- Import: `import { GallerySocialFeedStrip } from "@/components/blocks/gallery-social-feed-strip"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `gallerySocialFeedStripCopy` (the default copy, English and Arabic), `GallerySocialFeedStripPhoto`, `GallerySocialFeedStripPost`
- Source in the registry: `registry/blocks/gallery-social-feed-strip/GallerySocialFeedStrip.tsx`
- Description: A social profile row (avatar, handle, follower count, Follow) over a strip of six post tiles that show likes and comments on hover; pass your own photos.

## Install

```bash
npx @smicolon/fasla-ui@latest add gallery-social-feed-strip
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `avatar`, `button`, `social-icons` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): yes
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/avatar.json https://fasla.smicolon.com/r/button.json https://fasla.smicolon.com/r/social-icons.json https://fasla.smicolon.com/r/theme-inverse.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Gallery family guide](../families/gallery.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **The Instagram mark is always drawn** and "Follow" links to `#follow` and cannot be hidden. Use it for an Instagram feed: pass the user's handle, counts and Follow address; with none, write a fictional handle, fictional people and modest counts as tracked sample content (rule 16) and say in the closing message that they are sample data, and that Follow goes nowhere (`#follow`) until the user gives the address (rule 22). For any other platform, choose another Type.
- **Avatars.** Where this Type shows a person without a photo, the block draws initials. On an Arabic page pass a portrait for every avatar this Type lets you fill (rule 14): the initials of a name that starts with the article "ال" come out as words ("لا"). Check the avatars in the screenshot.

## Slots

Content the block takes. Every `GallerySocialFeedStripProps` field below marked "from the default copy" is a `GallerySocialFeedStripCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `handle` | `React.ReactNode` | optional | from the default copy |  |  | The account's handle, the section's `h2`. |
| `platform` | `string` | optional | from the default copy |  |  | The network's name: the accessible name of the mark beside the handle. |
| `stats` | `React.ReactNode[]` | optional | from the default copy |  | Stats (items) | The parts of the line under the handle (followers, posts), joined by middle dots. |
| `followAction` | `{ label: React.ReactNode; href: string }` | optional | from the default copy |  | Action label (`followAction.label`), applied by name | The Follow button: a link to the profile. |
| `posts` | `GallerySocialFeedStripPost[]` | optional | from the default copy |  | Number of photographs, applied by name | The posts, in order. Each has its `likes` and `comments` and an optional `href`. |
| `likesLabel` | `(count: number) => string` | optional | from the default copy |  |  | Read after a post's like count by screen readers, given the count: "likes". A function, because Arabic changes the noun's form with the number. |
| `commentsLabel` | `(count: number) => string` | optional | from the default copy |  |  | Read after a post's comment count by screen readers, given the count: "comments". |
| `empty` | `React.ReactNode` | optional | from the default copy |  |  | Shown in place of the tiles when `posts` is empty. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photos` | `GallerySocialFeedStripPhoto[]` | optional | none: `muted` placeholders |  | Number of photographs | The photos, in Figma's order: the profile's avatar first, then one per post, in the order of `posts`. None by default: each tile shows a `muted` placeholder and the avatar its own fallback. The avatar's `alt` is read as the account's name; pass "" when the handle beside it says enough. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<GallerySocialFeedStripCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `followAction.label` | Action label (optional, applied by name) | 1–4 words · 4–24 characters | 1–5 words · 3–36 characters |
| `photos` | Number of photographs (required) | drawn as 6 photos, no cap in the code | drawn as 6 photos, no cap in the code |
| `posts` | Number of photographs (required, applied by name) | drawn as 6 photos, no cap in the code | drawn as 6 photos, no cap in the code |
| `stats` | Stats (items) (optional) | drawn as 2 items, no cap in the code | drawn as 2 items, no cap in the code |

Items: `stats`: drawn as 2, no cap in the code (advisory, not a limit).

Slots with no documented limit: `handle`, `platform`, `likesLabel`, `commentsLabel`, `empty`.

The English figures are for English text only; Arabic does not run to the same lengths, so the Arabic column carries its own ranges.

## Sub-parts

### `GallerySocialFeedStripPhoto`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the photo. Pass "" for a purely decorative one. |

### `GallerySocialFeedStripPost`

| Field | Type | Notes |
| --- | --- | --- |
| `likes` | `number` | How many likes the post has. Shown on hover and focus, with thousands separated ("2,140"). |
| `comments` | `number` | How many comments the post has. Shown on hover and focus. |
| `href`? | `string` | Where the tile links to. Defaults to `followAction.href`, the profile. |

## Atoms it imports

- [`avatar`](../atoms/avatar.md): `Avatar`
- [`button`](../atoms/button.md): `buttonVariants`
- [`social-icons`](../atoms/social-icons.md): `SocialIcon`
- icons (lucide-react): `HeartIcon`, `MessageCircleIcon`, `PlusIcon`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop

This file also uses Tailwind's window prefixes: `md:` (1 class), `lg:` (1 class). What they set follows the window's width, not the block's: the widths come from the project's Tailwind `screens` (rule 8).
