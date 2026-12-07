# How it Works Center Spine Timeline

## Component

- Component: `HowItWorksCenterSpineTimeline`
- Registry name: `how-it-works-center-spine-timeline`
- Import: `import { HowItWorksCenterSpineTimeline } from "@/components/blocks/how-it-works-center-spine-timeline"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `howItWorksCenterSpineTimelineCopy` (the default copy, English and Arabic), `HowItWorksSpineStep`
- Source in the registry: `registry/blocks/how-it-works-center-spine-timeline/HowItWorksCenterSpineTimeline.tsx`
- Description: Four weeks along a centre spine, copy on one side and a photo on the other, alternating; the spine draws once and each node pops as it reaches it, and on Tablet and Mobile it moves to a rail at the start.

## Install

```bash
npx @smicolon/fasla-ui@latest add how-it-works-center-spine-timeline
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `how-it-works` (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/how-it-works.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the How it Works family guide](../families/how-it-works.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `HowItWorksCenterSpineTimelineProps` field below marked "from the default copy" is a `HowItWorksCenterSpineTimelineCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy |  | Eyebrow (small label above the heading) |  |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The heading, an `h2`. |
| `steps` | `HowItWorksSpineStep[]` | optional | from the default copy |  | Step title (`steps[].title`); Step description (`steps[].body`); Number of steps |  |
| `locale` | `HowItWorksLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photos` | `HowItWorksPhoto[]` | optional | none: `muted` placeholders |  |  | One photo per week, in order. A week without one shows a quiet `muted` box. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title" \| "onChange">, Partial<HowItWorksCenterSpineTimelineCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `eyebrow` | Eyebrow (small label above the heading) (optional) | 1–4 words · 8–26 characters | 2–4 words · 8–26 characters |
| `heading` | Heading (required) | up to 56 characters | 1–11 words · 8–52 characters |
| `steps[].title` | Step title (required) | 1–5 words · 5–30 characters | 1–6 words · 5–40 characters |
| `steps[].body` | Step description (required) | up to 120 characters | 3–20 words · 18–140 characters |
| `steps` | Number of steps (required) | 2–6 steps | 2–6 steps |

Slots with no documented limit: none.

The English figures are for English text only; Arabic does not run to the same lengths (shorter intro, step description and heading maximum; longer step title), so the Arabic column carries its own ranges.

## Sub-parts

### `HowItWorksSpineStep`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` | Keys the week. |
| `eyebrow` | `string` | The small line above the title, such as "Week 1". |
| `title` | `React.ReactNode` |  |
| `body` | `React.ReactNode` |  |

Types this file imports from the shared `how-it-works` item (defined there, not here):

### `HowItWorksPhoto`

A photo a block shows: its file and what it shows. Pass `alt=""` for a purely decorative one.

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` |  |

## Atoms it imports

- the shared `how-it-works` item: `enter`, `HowItWorksEyebrow`, `HowItWorksFigures`, `HowItWorksHeader`, `HowItWorksImage`, `HowItWorksSection`, `revealTargets`, `useRevealOnEnter`, `HowItWorksLocale`, `HowItWorksPhoto`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop
