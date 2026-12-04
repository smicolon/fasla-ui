# Social Proof App Review Row

## Component

- Component: `SocialProofAppReviewRow`
- Registry name: `social-proof-app-review-row`
- Import: `import { SocialProofAppReviewRow } from "@/components/blocks/social-proof-app-review-row"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `socialProofAppReviewRowCopy` (the default copy, English and Arabic), `SocialProofAppReviewRowItem`
- Source in the registry: `registry/blocks/social-proof-app-review-row/SocialProofAppReviewRow.tsx`
- Description: App store reviews three to a set, with previous and next arrows that page through further sets.

## Install

```bash
npx @smicolon/fasla-ui@latest add social-proof-app-review-row
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `social-icons`, `social-proof` (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/social-icons.json https://fasla.smicolon.com/r/social-proof.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Social Proof family guide](../families/social-proof.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **The stars are always five full stars** and their accessible label says "Rated 5 out of 5"; no prop sets a rating. Use these Types **only for real five-star praise** (the user's, or sample five-star quotes tracked under rule 16); otherwise choose **a Type without stars**, or edit the source so the stars take a value (the shared `SocialProofStars` takes `aria-label`) and say so (rule 1)
- **The Apple mark and an App Store line are always drawn**. Use the user's real reviews when given. With none, write reviews as tracked sample content with fictional names (no real person or company), and say in the closing message that they are sample data (rules 4 and 16). Do not use it for a platform the user is not on: choose another Type
- **Avatars.** Where this Type shows a person without a photo, the block draws initials. On an Arabic page pass a portrait for every avatar this Type lets you fill (rule 14): the initials of a name that starts with the article "ال" come out as words ("لا"). Check the avatars in the screenshot.

## Slots

Content the block takes. Every `SocialProofAppReviewRowProps` field below marked "from the default copy" is a `SocialProofAppReviewRowCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading |  |
| `items` | `SocialProofAppReviewRowItem[]` | optional | from the default copy |  | Quote in a card (repeats) (`items[].quote`); Items (items) | The reviews, in reading order; the arrows page through them three at a time. |
| `locale` | `SocialProofLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `set` | `number` | optional |  |  |  | The set shown, from 0, to control the arrows. |
| `onSetChange` | `(set: number) => void` | optional |  |  |  | Called when the arrows or a swipe change the set. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<SocialProofAppReviewRowCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Heading (in some layouts) | 3–9 words · up to 46 characters · measured 14–37 | 2–9 words · up to 40 characters · measured 12–32 |
| `items[].quote` | Quote in a card (repeats) (required) | 9–26 words · up to 154 characters · measured 56–123 | 8–21 words · up to 136 characters · measured 50–109 |
| `items` | Items (items) (optional) | drawn as 3 items, no cap in the code | drawn as 3 items, no cap in the code |

Items: `items`: drawn as 3, no cap in the code (advisory, not a limit).

Slots with no documented limit: `set`, `onSetChange`.

The English figures cover the English variants only; Arabic runs longer in some slots and shorter in others, so the Arabic column carries its own measurements.

## Sub-parts

### `SocialProofAppReviewRowItem`

| Field | Type | Notes |
| --- | --- | --- |
| `quote` | `React.ReactNode` | Up to 154 characters in English, 136 in Arabic. |
| `store` | `string` | The store, as Figma sets it beside the Apple mark: "App Store" in English, "App Store،" in Arabic. |
| `handle` | `string` | The reviewer's handle, after the store: "· chicago_pm" in English, "chicago_pm" in Arabic. |

## Atoms it imports

- the shared `social-proof` item: `Isolated`, `SocialProofQuote`, `SocialProofSection`, `SocialProofStars`, `SocialProofStepper`, `useStepper`, `useSwipeStep`, `SocialProofLocale`
- [`social-icons`](../atoms/social-icons.md): `SocialIcon`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop
