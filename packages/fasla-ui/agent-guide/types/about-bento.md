# About Bento

## Component

- Component: `AboutBento`
- Registry name: `about-bento`
- Import: `import { AboutBento } from "@/components/blocks/about-bento"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `aboutBentoCopy` (the default copy, English and Arabic), `AboutBentoPhoto`, `AboutBentoMetric`, `AboutBentoTestimonial`
- Source in the registry: `registry/blocks/about-bento/AboutBento.tsx`
- Description: A bento of five tiles: a statement with a hiring line, three counting figures, the team's capabilities as tags, a culture photo and a rated testimonial.

## Install

```bash
npx @smicolon/fasla-ui@latest add about-bento
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `badge`, `avatar` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/badge.json https://fasla.smicolon.com/r/avatar.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the About family guide](../families/about.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **A hiring dot and a "since" footer**. `hiring: null` hides the dot and its label; `since: ""` hides the year when `hiring` is also empty. "HIRING NOW" is a sample status: track it, and say in the closing message that it must follow the user's real vacancies.
- **A quote tile with stars**. The default is a fictional named person with five stars (the default has no `rating`): pass the user's quote and `rating`, or `testimonial: null` to hide the tile. Quote, name and company are sample content (rule 4): never a real person; the closing message ends with the warning of rule 4.
- **Avatars.** Where this Type shows a person without a photo, the block draws initials. On an Arabic page pass a portrait for every avatar this Type lets you fill (rule 14): the initials of a name that starts with the article "ال" come out as words ("لا"). Check the avatars in the screenshot.

## Slots

Content the block takes. Every `AboutBentoProps` field below marked "from the default copy" is a `AboutBentoCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The statement, the section's heading, an `h2`. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Supporting paragraph | The paragraph under the statement. |
| `since` | `React.ReactNode` | optional | from the default copy | yes | Eyebrow (small label above the heading), applied by name | The quiet line at the start of the statement's footer. Hidden when empty. |
| `hiring` | `React.ReactNode \| null` | optional | from the default copy | yes | Eyebrow (small label above the heading), applied by name | The highlighted status at the end of the footer, after its dot. Hidden when null. |
| `metricsLabel` | `React.ReactNode` | optional | from the default copy |  |  | The label at the top of the metrics tile. |
| `metrics` | `AboutBentoMetric[]` | optional | from the default copy |  | Figure (the number) (`metrics[].value`); Figure label (`metrics[].label`); Number of values, rows, tags or figures | The figures. Figma draws three. |
| `capabilitiesLabel` | `React.ReactNode` | optional | from the default copy |  |  | The label at the top of the capabilities tile. |
| `capabilities` | `React.ReactNode[]` | optional | from the default copy |  | Tag or value label; Capabilities (items) | The team tags, shown as outline Badges. |
| `testimonial` | `AboutBentoTestimonial \| null` | optional | from the default copy | yes |  | The testimonial tile. Hidden when null. |
| `ratingLabel` | `(rating: number) => string` | optional | from the default copy |  |  | The stars' accessible name, from the rating. |
| `empty` | `React.ReactNode` | optional | from the default copy |  |  | Shown in place of a list (figures, tags) or the photo when it is empty. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photos` | `AboutBentoPhoto[]` | optional | none: a `muted` placeholder |  | Number of photographs | The culture photo, the one slot: the tile between the capabilities and the testimonial. Photos past the first are not shown. None by default: a `muted` placeholder. An empty list shows the `empty` line in the tile. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<AboutBentoCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `since`, `hiring` | Eyebrow (small label above the heading) (optional, applied by name) | 1–4 words · 5–24 characters | 1–5 words · 5–25 characters |
| `heading` | Heading (required) | 1–14 words · 5–64 characters | 1–11 words · 5–64 characters |
| `description` | Supporting paragraph (optional) | 8–42 words · 45–248 characters | 8–33 words · 43–203 characters |
| `capabilities` | Tag or value label (optional) | 1–4 words · 4–22 characters | 1–3 words · 5–19 characters |
| `metrics[].value` | Figure (the number) (required) | up to 7 characters | up to 7 characters |
| `metrics[].label` | Figure label (required) | 1–6 words · up to 31 characters | 1–5 words · up to 30 characters |
| `photos` | Number of photographs (required) | 1 photos | 1 photos |
| `metrics` | Number of values, rows, tags or figures (required) | drawn as 3 items, no cap in the code | drawn as 3 items, no cap in the code |
| `capabilities` | Capabilities (items) (optional) | drawn as 6 items, no cap in the code | drawn as 6 items, no cap in the code |

Count range in the limits file (`limits/about.json`): number of photographs, 1 to 3 photos for the family, this Type as drawn: 1. The row above is what this Type was drawn for. Whether it draws any count in the range (a list) or only its own (fixed) is in section 5 of the family guide.

Items: `capabilities`: drawn as 6, no cap in the code (advisory, not a limit).

Slots with no documented limit: `metricsLabel`, `capabilitiesLabel`, `testimonial`, `ratingLabel`, `empty`.

The English figures are for English text only; Arabic does not run to the same lengths in every slot (shorter story paragraph, long statement and value description; longer button label and photo caption), so the Arabic column carries its own ranges.

## Sub-parts

### `AboutBentoPhoto`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the photo. Pass "" for a purely decorative one. |

### `AboutBentoMetric`

| Field | Type | Notes |
| --- | --- | --- |
| `value` | `string` | The figure, as it should read when the count ends, such as "8,200+" or "99.9%". Its number counts up from 0; the text around it stays. |
| `label` | `React.ReactNode` | The line under the figure. |

### `AboutBentoTestimonial`

| Field | Type | Notes |
| --- | --- | --- |
| `quote` | `React.ReactNode` | The quote, with its quotation marks. |
| `name` | `string` | Who said it. Also the source of the avatar's initials. |
| `role` | `React.ReactNode` | Their role and company. |
| `avatar`? | `string` | A photo for the avatar. Initials when missing. |
| `rating`? | `number` | Stars out of five. |

## Atoms it imports

- [`avatar`](../atoms/avatar.md): `Avatar`
- [`badge`](../atoms/badge.md): `Badge`
- icons (lucide-react): `Quote`, `Star`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop

This file also uses Tailwind's window prefixes: `md:` (2 classes), `lg:` (1 class). What they set follows the window's width, not the block's: the widths come from the project's Tailwind `screens` (rule 8).
