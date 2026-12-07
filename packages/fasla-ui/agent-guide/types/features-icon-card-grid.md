# Features Icon Card Grid

## Component

- Component: `FeaturesIconCardGrid`
- Registry name: `features-icon-card-grid`
- Import: `import { FeaturesIconCardGrid } from "@/components/blocks/features-icon-card-grid"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `featuresIconCardGridCopy` (the default copy, English and Arabic), `FeaturesIconCardGridCard`
- Source in the registry: `registry/blocks/features-icon-card-grid/FeaturesIconCardGrid.tsx`
- Description: A heading and a line over six bordered cards, each with an icon chip, a title and a line, three across on desktop.

## Install

```bash
npx @smicolon/fasla-ui@latest add features-icon-card-grid
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `features` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/features.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Features family guide](../families/features.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `FeaturesIconCardGridProps` field below marked "from the default copy" is a `FeaturesIconCardGridCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy |  | Eyebrow | The 12px line above the heading. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The section's heading, an `h2`. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Intro paragraph | The line under the heading. |
| `cards` | `FeaturesIconCardGridCard[]` | optional | from the default copy |  | Item title (`cards[].title`); Item description (`cards[].description`); Cards (items) | The cards, in order. |
| `locale` | `FeaturesLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<FeaturesIconCardGridCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `eyebrow` | Eyebrow (optional) | up to 5 words · up to 30 characters | up to 5 words · up to 30 characters |
| `heading` | Heading (required) | up to 17 words · up to 90 characters | up to 15 words · up to 85 characters |
| `description` | Intro paragraph (optional) | up to 42 words · up to 225 characters | up to 34 words · up to 185 characters |
| `cards[].title` | Item title (required for every item) | up to 24 characters | up to 8 words · up to 40 characters |
| `cards[].description` | Item description (optional) | up to 110 characters | up to 28 words · up to 170 characters |
| `cards` | Cards (items) (optional) | drawn as 6 items, no cap in the code | drawn as 6 items, no cap in the code |

Items: `cards`: drawn as 6, no cap in the code (advisory, not a limit).

Slots with no documented limit: none.

The English figures cover the English variants only; the Arabic variants were measured on their own and their numbers differ in nine of the ten rows (mostly lower, the panel headline higher), so the Arabic column carries its own ceilings.

## Sub-parts

### `FeaturesIconCardGridCard`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` | Keys the card. |
| `title` | `React.ReactNode` | The card's title. |
| `description` | `React.ReactNode` | One line on it. |
| `icon`? | `React.ElementType` | The Lucide mark in the chip. |

## Atoms it imports

- the shared `features` item: `FeaturesHeader`, `FeaturesSection`, `FeaturesLocale`
- icons (lucide-react): `Clock`, `GitBranch`, `Lock`, `Search`, `TrendingUp`, `Users`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:48rem)`: 768px, Figma's Tablet
- `@container(min-width:72rem)`: 1152px, Figma's Desktop
