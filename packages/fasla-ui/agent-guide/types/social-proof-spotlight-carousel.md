# Social Proof Spotlight Carousel

## Component

- Component: `SocialProofSpotlightCarousel`
- Registry name: `social-proof-spotlight-carousel`
- Import: `import { SocialProofSpotlightCarousel } from "@/components/blocks/social-proof-spotlight-carousel"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `socialProofSpotlightCarouselCopy` (the default copy, English and Arabic), `SocialProofSpotlightCarouselItem`
- Source in the registry: `registry/blocks/social-proof-spotlight-carousel/SocialProofSpotlightCarousel.tsx`
- Description: One quote at a time with its author, stepped by arrows, dots, the arrow keys and a swipe on phones.

## Install

```bash
npx @smicolon/fasla-ui@latest add social-proof-spotlight-carousel
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `avatar`, `carousel`, `social-proof` (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/avatar.json https://fasla.smicolon.com/r/carousel.json https://fasla.smicolon.com/r/social-proof.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Social Proof family guide](../families/social-proof.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **Avatars.** Where this Type shows a person without a photo, the block draws initials. On an Arabic page pass a portrait for every avatar this Type lets you fill (rule 14): the initials of a name that starts with the article "ال" come out as words ("لا"). Check the avatars in the screenshot.

## Slots

Content the block takes. Every `SocialProofSpotlightCarouselProps` field below marked "from the default copy" is a `SocialProofSpotlightCarouselCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `label` | `string` | optional | from the default copy |  |  | Names the carousel for assistive tech. |
| `items` | `SocialProofSpotlightCarouselItem[]` | optional | from the default copy |  | Spotlight quote (`items[].quote`); Author name (repeats) (`items[].author.name`); Role and company (repeats) (`items[].author.role`); Item count, carousels | The quotes, in order. Four, as Figma's dots count them. |
| `locale` | `SocialProofLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photos` | `SocialProofPhotos` | optional |  |  |  | Avatar photos by person id. Without them the avatars show initials. |
| `index` | `number` | optional |  |  |  | The quote shown, from 0, to control the carousel. |
| `onIndexChange` | `(index: number) => void` | optional |  |  |  | Called when the arrows, dots, keys or a swipe change the quote. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<SocialProofSpotlightCarouselCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `items[].quote` | Spotlight quote (in some layouts) | 16–29 words · up to 164 characters · measured 88–131 | 9–21 words · up to 133 characters · measured 54–106 |
| `items[].author.name` | Author name (repeats) (required) | 2–3 words · up to 19 characters · measured 9–15 | 2–3 words · up to 19 characters · measured 8–15 |
| `items[].author.role` | Role and company (repeats) (required) | 2–8 words · up to 48 characters · measured 15–38 | 3–6 words · up to 50 characters · measured 20–40 |
| `items` | Item count, carousels (Spotlight Carousel and Progress Carousel) | 4 carousel items | 4 carousel items |

Slots with no documented limit: `label`, `index`, `onIndexChange`.

The English figures cover the English variants only; Arabic runs longer in some slots and shorter in others, so the Arabic column carries its own measurements.

## Sub-parts

### `SocialProofSpotlightCarouselItem`

| Field | Type | Notes |
| --- | --- | --- |
| `quote` | `React.ReactNode` | Up to 164 characters in English, 133 in Arabic. |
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

- the shared `social-proof` item: `Isolated`, `SocialProofQuote`, `SocialProofSection`, `SocialProofStepper`, `stepKeys`, `useStepper`, `useSwipeStep`, `SocialProofLocale`, `SocialProofPerson`, `SocialProofPhotos`
- [`avatar`](../atoms/avatar.md): `Avatar`
- [`carousel`](../atoms/carousel.md): `CarouselDots`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop

This file also uses Tailwind's window prefixes: `lg:` (1 class). What they set follows the window's width, not the block's: the widths come from the project's Tailwind `screens` (rule 8).
