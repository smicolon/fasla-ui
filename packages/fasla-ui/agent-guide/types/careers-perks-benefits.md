# Careers Perks & Benefits

## Component

- Component: `CareersPerksBenefits`
- Registry name: `careers-perks-benefits`
- Import: `import { CareersPerksBenefits } from "@/components/blocks/careers-perks-benefits"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `careersPerksBenefitsCopy` (the default copy, English and Arabic), `CareersPerk`, `CareersPerksBenefitsPhoto`
- Source in the registry: `registry/blocks/careers-perks-benefits/CareersPerksBenefits.tsx`
- Description: A photo beside six perks, each a mark, a title and a line, with a note and a See open roles button underneath.

## Install

```bash
npx @smicolon/fasla-ui@latest add careers-perks-benefits
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `button`, `careers` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/button.json https://fasla.smicolon.com/r/careers.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Careers family guide](../families/careers.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `CareersPerksBenefitsProps` field below marked "from the default copy" is a `CareersPerksBenefitsCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy |  | Eyebrow (small label above the heading) | The small line above the heading. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The section's heading, an `h2`. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Supporting paragraph under the heading | The line under the heading. |
| `perks` | `CareersPerk[]` | optional | from the default copy |  | Benefit tile title (`perks[].title`); Benefit tile description (`perks[].description`); Perks (items) | The perks, in order. |
| `note` | `React.ReactNode` | optional | from the default copy |  |  | The note in the footer. |
| `seeRoles` | `string` | optional | from the default copy |  | Button label | The footer button's label. |
| `locale` | `CareersLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photo` | `CareersPerksBenefitsPhoto` | optional |  |  |  | The photo beside the perks. A `muted` placeholder shows without it. |
| `seeRolesHref` | `string` | optional |  |  |  | Where the footer button goes. Without it, the button calls `onSeeRoles`. |
| `onSeeRoles` | `() => void` | optional |  |  |  | Called when the footer button is pressed and has no `seeRolesHref`. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<CareersPerksBenefitsCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `eyebrow` | Eyebrow (small label above the heading) (optional) | 2–4 words · 13–20 characters | 2–4 words · 10–20 characters |
| `heading` | Heading (required) | 2–6 words · 10–29 characters | 2–6 words · 15–33 characters |
| `description` | Supporting paragraph under the heading (optional) | 12–38 words · 63–186 characters | 8–27 words · 50–149 characters |
| `seeRoles` | Button label (required) | 1–5 words · 4–24 characters | 1–4 words · 3–25 characters |
| `perks[].title` | Benefit tile title (required) | 2–5 words · 13–29 characters | 3–7 words · 16–33 characters |
| `perks[].description` | Benefit tile description (required) | 10–20 words · 65–98 characters | 10–22 words · 50–102 characters |
| `perks` | Perks (items) (optional) | drawn as 6 items, no cap in the code | drawn as 6 items, no cap in the code |

Items: `perks`: drawn as 6, no cap in the code (advisory, not a limit).

Slots with no documented limit: `note`, `seeRolesHref`, `onSeeRoles`.

The English figures are for English text only; Arabic does not run to the same lengths in every slot (shorter supporting paragraph, role summary and role description; longer heading, meta item and pay), so the Arabic column carries its own ranges.

## Sub-parts

### `CareersPerk`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` | Keys the perk. |
| `title` | `React.ReactNode` | The perk's title. |
| `description` | `React.ReactNode` | One line on it. |
| `icon`? | `React.ElementType` | The Lucide mark before it. |

### `CareersPerksBenefitsPhoto`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the photo. Pass "" for a purely decorative one. |

## Atoms it imports

- the shared `careers` item: `CareersHeader`, `CareersSection`, `Figures`, `CareersLocale`
- [`button`](../atoms/button.md): `buttonVariants`, `Button`
- icons (lucide-react): `ArrowUpRight`, `CalendarDays`, `GraduationCap`, `Globe`, `Heart`, `Laptop`, `Plane`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop
