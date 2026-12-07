# Logo Cloud Heading Grid

## Component

- Component: `LogoCloudHeadingGrid`
- Registry name: `logo-cloud-heading-grid`
- Import: `import { LogoCloudHeadingGrid } from "@/components/blocks/logo-cloud-heading-grid"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `logoCloudHeadingGridCopy` (the default copy, English and Arabic), `LogoCloudHeadingGridLogo`
- Source in the registry: `registry/blocks/logo-cloud-heading-grid/LogoCloudHeadingGrid.tsx`
- Description: A centred heading and supporting line over an even grid of marks, four, three or two to a row.

## Install

```bash
npx @smicolon/fasla-ui@latest add logo-cloud-heading-grid
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: none (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route: nothing to install first

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Logo Cloud family guide](../families/logo-cloud.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `LogoCloudHeadingGridProps` field below marked "from the default copy" is a `LogoCloudHeadingGridCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The section's heading, an `h2`. |
| `description` | `React.ReactNode` | optional | from the default copy | yes | Supporting sentence | The line of text under the heading. Hidden when null. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `logos` | `LogoCloudHeadingGridLogo[]` | optional | none: `muted` placeholders |  | Number of marks | The marks, in reading order. Each has the company's `name` and its `logo`. None by default: each cell shows a `muted` placeholder. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<LogoCloudHeadingGridCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Heading (required (in all 2 layouts)) | 1–11 words · 4–64 characters | 1–9 words · 7–68 characters |
| `description` | Supporting sentence (optional) | 6–27 words · 45–200 characters | 7–20 words · 37–148 characters |
| `logos` | Number of marks (required) | drawn as 8 marks, no cap in the code | drawn as 8 marks, no cap in the code |

Slots with no documented limit: none.

The English figures are for English text only; Arabic does not run to the same lengths (a longer heading and a shorter supporting sentence), so the Arabic column carries its own ranges.

## Sub-parts

### `LogoCloudHeadingGridLogo`

| Field | Type | Notes |
| --- | --- | --- |
| `name` | `string` | The company's name. Screen readers read it; the mark itself is hidden from them. |
| `logo` | `React.ReactNode` | The mark: an `svg` or an `img`. The block sizes it to its slot, keeping its proportions. |

## Atoms it imports

None.

## Breakpoints

No container breakpoints in the source.

The block follows the window's width, not its own, through Tailwind's responsive prefixes: `md:` (9 classes), `lg:` (8 classes). The widths come from the project's Tailwind `screens`; Tailwind's defaults are sm 640px, md 768px, lg 1024px, xl 1280px and 2xl 1536px.

The source's own comment: "Mobile first: the base classes are Figma's Mobile (360), `md:` its Tablet (768) and `lg:` its Desktop (1440)."
