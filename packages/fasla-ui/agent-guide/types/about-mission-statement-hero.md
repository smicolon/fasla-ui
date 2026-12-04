# About Mission Statement Hero

## Component

- Component: `AboutMissionStatementHero`
- Registry name: `about-mission-statement-hero`
- Import: `import { AboutMissionStatementHero } from "@/components/blocks/about-mission-statement-hero"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `aboutMissionStatementHeroCopy` (the default copy, English and Arabic), `AboutMissionStatementHeroAction`, `AboutMissionStatementHeroPhoto`
- Source in the registry: `registry/blocks/about-mission-statement-hero/AboutMissionStatementHero.tsx`
- Description: A centred mission statement whose headline carries three small photo chips between its words, with a supporting line and two buttons.

## Install

```bash
npx @smicolon/fasla-ui@latest add about-mission-statement-hero
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `button` (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/button.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the About family guide](../families/about.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `AboutMissionStatementHeroProps` field below marked "from the default copy" is a `AboutMissionStatementHeroCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `headline` | `string[]` | optional | from the default copy |  | Display statement (the large sentence in statement-led layouts); Headline (items) | The headline, an `h2`, as text runs. A photo chip sits between each run and the next, so four runs take the three chips. Runs past the fourth follow the last chip without one. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Supporting paragraph | The paragraph under the headline. |
| `primaryAction` | `AboutMissionStatementHeroAction` | optional | from the default copy |  | Button label (`primaryAction.label`) | The solid button. |
| `secondaryAction` | `AboutMissionStatementHeroAction \| null` | optional | from the default copy | yes | Button label (`secondaryAction.label`) | The outline button beside it. Hidden when null. |
| `expandLabel` | `string` | optional | from the default copy |  |  | Names a chip's toggle button when its photo has no `alt`. |
| `empty` | `React.ReactNode` | optional | from the default copy |  |  | Shown under the headline when `photos` is an empty list. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photos` | `AboutMissionStatementHeroPhoto[]` | optional | none: `muted` placeholders |  | Number of photographs | The three chip photos, in Figma's order: after the first run, after the second, after the third. Photos past the third are not shown. None by default: `muted` placeholder chips. An empty list drops the chips and shows the `empty` line under the headline. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<AboutMissionStatementHeroCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `headline` | Display statement (the large sentence in statement-led layouts) (required) | 7–20 words · 35–104 characters | 5–19 words · 31–104 characters |
| `description` | Supporting paragraph (optional) | 8–42 words · 45–248 characters | 8–33 words · 43–203 characters |
| `primaryAction.label`, `secondaryAction.label` | Button label (optional) | 1–4 words · 8–18 characters | 1–4 words · 6–20 characters |
| `photos` | Number of photographs (required) | 3 photos | 3 photos |
| `headline` | Headline (items) (optional) | drawn as 4 items, no cap in the code | drawn as 4 items, no cap in the code |

Count range in the limits file (`limits/about.json`): number of photographs, 1 to 3 photos for the family, this Type as drawn: 3. The row above is what this Type was drawn for. Whether it draws any count in the range (a list) or only its own (fixed) is in section 5 of the family guide.

Items: `headline`: drawn as 4, no cap in the code (advisory, not a limit).

Slots with no documented limit: `expandLabel`, `empty`.

The English figures are for English text only; Arabic does not run to the same lengths in every slot (shorter story paragraph, long statement and value description; longer button label and photo caption), so the Arabic column carries its own ranges.

## Sub-parts

### `AboutMissionStatementHeroAction`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `href` | `string` |  |

### `AboutMissionStatementHeroPhoto`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the photo. It also names the chip's toggle button. |

## Atoms it imports

- [`button`](../atoms/button.md): `buttonVariants`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop

This file also uses Tailwind's window prefixes: `md:` (2 classes), `lg:` (1 class). What they set follows the window's width, not the block's: the widths come from the project's Tailwind `screens` (rule 8).
