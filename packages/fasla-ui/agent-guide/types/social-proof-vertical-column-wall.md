# Social Proof Vertical Column Wall

## Component

- Component: `SocialProofVerticalColumnWall`
- Registry name: `social-proof-vertical-column-wall`
- Import: `import { SocialProofVerticalColumnWall } from "@/components/blocks/social-proof-vertical-column-wall"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `socialProofVerticalColumnWallCopy` (the default copy, English and Arabic), `SocialProofVerticalColumnWallItem`
- Source in the registry: `registry/blocks/social-proof-vertical-column-wall/SocialProofVerticalColumnWall.tsx`
- Description: Twelve short quotes in offset columns inside a cropped stage, revealed once as the wall enters the view.

## Install

```bash
npx @smicolon/fasla-ui@latest add social-proof-vertical-column-wall
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `social-proof` (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/social-proof.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Social Proof family guide](../families/social-proof.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **The stars are always five full stars** and their accessible label says "Rated 5 out of 5"; no prop sets a rating. Use these Types **only for real five-star praise** (the user's, or sample five-star quotes tracked under rule 16); otherwise choose **a Type without stars**, or edit the source so the stars take a value (the shared `SocialProofStars` takes `aria-label`) and say so (rule 1)
- **A stage crop** is drawn by the Type: Vertical Column Wall's 520px stage crops its edges. Nothing to do; it is the design. Do not add a card without checking the wall's crop (section 5)
- **Drift** moves the wall by itself while in view. Nothing to do; it pauses on hover and focus and is still with reduced motion. Do not use it on a page with another moving block
- **Avatars.** Where this Type shows a person without a photo, the block draws initials. On an Arabic page pass a portrait for every avatar this Type lets you fill (rule 14): the initials of a name that starts with the article "ال" come out as words ("لا"). Check the avatars in the screenshot.

## Slots

Content the block takes. Every `SocialProofVerticalColumnWallProps` field below marked "from the default copy" is a `SocialProofVerticalColumnWallCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading |  |
| `description` | `React.ReactNode` | optional | from the default copy |  | Supporting text |  |
| `items` | `SocialProofVerticalColumnWallItem[]` | optional | from the default copy |  | Wall quote (repeats) (`items[].quote`); Author name (repeats) (`items[].author.name`); Role and company (repeats) (`items[].author.role`); Item count, wall | The cards, in reading order. Twelve: the stage's crop is set for twelve. |
| `locale` | `SocialProofLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photos` | `SocialProofPhotos` | optional |  |  |  | Avatar photos by person id. Without them the avatars show initials. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<SocialProofVerticalColumnWallCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Heading (in some layouts) | 3–9 words · up to 46 characters · measured 14–37 | 2–9 words · up to 40 characters · measured 12–32 |
| `description` | Supporting text (in some layouts) | 5–20 words · up to 128 characters · measured 35–103 | 3–20 words · up to 125 characters · measured 19–100 |
| `items[].quote` | Wall quote (repeats) (Vertical Column Wall) | 1–2 lines | 1–2 lines |
| `items[].author.name` | Author name (repeats) (required) | 2–3 words · up to 19 characters · measured 9–15 | 2–3 words · up to 19 characters · measured 8–15 |
| `items[].author.role` | Role and company (repeats) (required) | 2–8 words · up to 48 characters · measured 15–38 | 3–6 words · up to 50 characters · measured 20–40 |
| `items` | Item count, wall (Vertical Column Wall) | 12 cards | 12 cards |

Slots with no documented limit: none.

The English figures cover the English variants only; Arabic runs longer in some slots and shorter in others, so the Arabic column carries its own measurements.

## Sub-parts

### `SocialProofVerticalColumnWallItem`

| Field | Type | Notes |
| --- | --- | --- |
| `quote` | `React.ReactNode` | One or two lines: up to about 63 characters in English, 68 in Arabic. |
| `author` | `SocialProofPerson` |  |

Types this file imports from the shared `social-proof` item (defined there, not here):

### `SocialProofPerson`

Someone quoted: the id their photo is keyed by, their name and their role.

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` | The key in `photos` for this person's avatar. |
| `name` | `string` | Up to 19 characters in English, 19 in Arabic. |
| `role` | `React.ReactNode` | Role and company. Up to 48 characters in English, 50 in Arabic. |

## Atoms it imports

- the shared `social-proof` item: `SocialProofAuthor`, `SocialProofHeader`, `SocialProofQuote`, `SocialProofSection`, `SocialProofStars`, `WALL_DRIFT_SPEED`, `driftDuration`, `toColumns`, `useCanDrift`, `useColumnCount`, `useDrift`, `useRevealOnce`, `SocialProofLocale`, `SocialProofPerson`, `SocialProofPhotos`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet

This file also uses Tailwind's window prefixes: `lg:` (1 class). What they set follows the window's width, not the block's: the widths come from the project's Tailwind `screens` (rule 8).
