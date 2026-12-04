# Social Proof Progress Carousel

## Component

- Component: `SocialProofProgressCarousel`
- Registry name: `social-proof-progress-carousel`
- Import: `import { SocialProofProgressCarousel } from "@/components/blocks/social-proof-progress-carousel"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `socialProofProgressCarouselCopy` (the default copy, English and Arabic), `SocialProofProgressCarouselLink`, `SocialProofProgressCarouselItem`
- Source in the registry: `registry/blocks/social-proof-progress-carousel/SocialProofProgressCarousel.tsx`
- Description: One customer story at a time on a card, with arrows, a counter and a progress bar that steps with the reader.

## Install

```bash
npx @smicolon/fasla-ui@latest add social-proof-progress-carousel
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `progress`, `social-proof` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/progress.json https://fasla.smicolon.com/r/social-proof.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Social Proof family guide](../families/social-proof.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **Link addresses go nowhere by default** (the address is `#`). Ask the user for the real addresses and pass them where the Type file says. Until you have them, the link stays visible, goes nowhere, and is listed in the closing message as not wired (rule 22). Never write a `#` yourself
- **Avatars.** Where this Type shows a person without a photo, the block draws initials. On an Arabic page pass a portrait for every avatar this Type lets you fill (rule 14): the initials of a name that starts with the article "ال" come out as words ("لا"). Check the avatars in the screenshot.

## Slots

Content the block takes. Every `SocialProofProgressCarouselProps` field below marked "from the default copy" is a `SocialProofProgressCarouselCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading |  |
| `items` | `SocialProofProgressCarouselItem[]` | optional | from the default copy |  | Story quote (`items[].quote`); Company label (`items[].company`); Button and link label (`items[].link.label`), applied by name; Item count, carousels | The stories, in order. Four, as Figma's counter counts them. |
| `locale` | `SocialProofLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photos` | `SocialProofPhotos` | optional |  |  |  | Story photos by `photoId`. Without one a story's photo slot is empty. |
| `index` | `number` | optional |  |  |  | The story shown, from 0, to control the carousel. |
| `onIndexChange` | `(index: number) => void` | optional |  |  |  | Called when the arrows, keys or a swipe change the story. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<SocialProofProgressCarouselCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Heading (in some layouts) | 3–9 words · up to 46 characters · measured 14–37 | 2–9 words · up to 40 characters · measured 12–32 |
| `items[].quote` | Story quote (in some layouts) | 26–51 words · up to 290 characters · measured 158–231 | 18–50 words · up to 284 characters · measured 109–227 |
| `items[].company` | Company label (in some layouts) | 1–3 words · up to 20 characters · measured 8–16 | 1–3 words · up to 20 characters · measured 7–16 |
| `items[].link.label` | Button and link label (in some layouts, applied by name) | 2–5 words · up to 25 characters · measured 9–20 | 2–5 words · up to 26 characters · measured 8–21 |
| `items` | Item count, carousels (Spotlight Carousel and Progress Carousel) | 4 carousel items | 4 carousel items |

Slots with no documented limit: `index`, `onIndexChange`.

The English figures cover the English variants only; Arabic runs longer in some slots and shorter in others, so the Arabic column carries its own measurements.

## Sub-parts

### `SocialProofProgressCarouselLink`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `href` | `string` |  |

### `SocialProofProgressCarouselItem`

| Field | Type | Notes |
| --- | --- | --- |
| `company` | `React.ReactNode` | The company, above the quote. Up to 20 characters. |
| `quote` | `React.ReactNode` | Up to 290 characters in English, 284 in Arabic. |
| `attribution` | `React.ReactNode` | The author and role, under the quote. Up to 48 characters in English, 50 in Arabic. |
| `photoId`? | `string` | The key in `photos` for the story's photo. Without one the slot is empty. |
| `link`? | `SocialProofProgressCarouselLink \| null` | The link to the full story. Hidden when empty. Up to 25 characters in English, 26 in Arabic. |

## Atoms it imports

- the shared `social-proof` item: `Isolated`, `SocialProofPhoto`, `SocialProofQuote`, `SocialProofSection`, `SocialProofStepper`, `stepKeys`, `useColumnCount`, `useStepper`, `useSwipeStep`, `SocialProofLocale`, `SocialProofPhotos`
- [`progress`](../atoms/progress.md): `Progress`
- icons (lucide-react): `ArrowRight`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop
