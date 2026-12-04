# How it Works Numbered Photo Steps

## Component

- Component: `HowItWorksNumberedPhotoSteps`
- Registry name: `how-it-works-numbered-photo-steps`
- Import: `import { HowItWorksNumberedPhotoSteps } from "@/components/blocks/how-it-works-numbered-photo-steps"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `howItWorksNumberedPhotoStepsCopy` (the default copy, English and Arabic), `HowItWorksNumberedPhotoStep`
- Source in the registry: `registry/blocks/how-it-works-numbered-photo-steps/HowItWorksNumberedPhotoSteps.tsx`
- Description: A header over four step cards, each a photo with a number badge, a title and a line, four across on Desktop and two by two on Tablet.

## Install

```bash
npx @smicolon/fasla-ui@latest add how-it-works-numbered-photo-steps
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `badge`, `how-it-works` (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/badge.json https://fasla.smicolon.com/r/how-it-works.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the How it Works family guide](../families/how-it-works.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `HowItWorksNumberedPhotoStepsProps` field below marked "from the default copy" is a `HowItWorksNumberedPhotoStepsCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy |  | Eyebrow (small label above the heading) | The small line above the heading. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The heading, an `h2`. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Intro | The line under the heading. |
| `steps` | `HowItWorksNumberedPhotoStep[]` | optional | from the default copy |  | Step title (`steps[].title`); Step description (`steps[].description`); Number of steps | The steps, in order. The numbers are drawn from 01. |
| `locale` | `HowItWorksLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photos` | `HowItWorksPhoto[]` | optional | none: `muted` placeholders |  |  | One photo per step, in order. A step without one shows a `muted` box. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<HowItWorksNumberedPhotoStepsCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `eyebrow` | Eyebrow (small label above the heading) (optional) | 1–4 words · 8–26 characters | 2–4 words · 8–26 characters |
| `heading` | Heading (required) | up to 56 characters | 1–11 words · 8–52 characters |
| `description` | Intro (optional) | 10–32 words · 58–170 characters | 8–28 words · 45–150 characters |
| `steps[].title` | Step title (required) | 1–5 words · 5–30 characters | 1–6 words · 5–40 characters |
| `steps[].description` | Step description (required) | up to 110 characters | 3–20 words · 18–140 characters |
| `steps` | Number of steps (required) | drawn as 4 steps, no cap in the code | drawn as 4 steps, no cap in the code |

Slots with no documented limit: none.

The English figures are for English text only; Arabic does not run to the same lengths (shorter intro, step description and heading maximum; longer step title), so the Arabic column carries its own ranges.

## Sub-parts

### `HowItWorksNumberedPhotoStep`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` | Keys the step. |
| `title` | `React.ReactNode` |  |
| `description` | `React.ReactNode` |  |

Types this file imports from the shared `how-it-works` item (defined there, not here):

### `HowItWorksPhoto`

A photo a block shows: its file and what it shows. Pass `alt=""` for a purely decorative one.

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` |  |

## Atoms it imports

- the shared `how-it-works` item: `enter`, `HowItWorksHeader`, `HowItWorksImage`, `HowItWorksLtr`, `HowItWorksSection`, `revealTargets`, `useRevealOnEnter`, `HowItWorksLocale`, `HowItWorksPhoto`
- [`badge`](../atoms/badge.md): `Badge`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop
