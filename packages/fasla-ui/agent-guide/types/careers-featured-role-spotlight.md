# Careers Featured Role Spotlight

## Component

- Component: `CareersFeaturedRoleSpotlight`
- Registry name: `careers-featured-role-spotlight`
- Import: `import { CareersFeaturedRoleSpotlight } from "@/components/blocks/careers-featured-role-spotlight"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `careersFeaturedRoleSpotlightCopy` (the default copy, English and Arabic), `CareersFeaturedRole`, `CareersFeaturedRoleSpotlightPhoto`
- Source in the registry: `registry/blocks/careers-featured-role-spotlight/CareersFeaturedRoleSpotlight.tsx`
- Description: One role given the room: its title, team and summary, four fact tiles, Apply and Share buttons beside a photo, and the team's other roles as linked cards.

## Install

```bash
npx @smicolon/fasla-ui@latest add careers-featured-role-spotlight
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

Content the block takes. Every `CareersFeaturedRoleSpotlightProps` field below marked "from the default copy" is a `CareersFeaturedRoleSpotlightCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy |  | Eyebrow (small label above the heading) | The small line above the title. |
| `featured` | `CareersFeaturedRole` | optional | from the default copy |  |  | The role in the spotlight: its title, summary, pay, place, commitment, team and link. |
| `teamLine` | `React.ReactNode` | optional | from the default copy |  | Supporting paragraph under the heading, applied by name | The line under the title, such as "Design Systems team". |
| `factLabels` | `[string, string, string, string]` | optional | from the default copy |  | Meta item (location, department or commitment), applied by name; Fact labels (items) | The four tiles' labels: salary, place, commitment, team. |
| `apply` | `string` | optional | from the default copy |  | Button label | The solid button's label. |
| `share` | `string` | optional | from the default copy |  | Button label | The outline button's label. |
| `copied` | `string` | optional | from the default copy |  |  | Said once the link has been copied. |
| `alsoHiring` | `React.ReactNode` | optional | from the default copy |  |  | The line before the other roles, such as "Also hiring in Design". |
| `others` | `CareersRole[]` | optional | from the default copy |  | Role title (beside the New badge) (`others[].title`); Pay (salary or range) (`others[].pay`); Number of roles shown | The team's other roles. |
| `separator` | `string` | optional | from the default copy |  |  | What separates a card's place from its commitment. |
| `locale` | `CareersLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photo` | `CareersFeaturedRoleSpotlightPhoto` | optional |  |  |  | The photo beside the text. A `muted` placeholder shows without it. |
| `shareUrl` | `string` | optional |  |  |  | The link Share role shares. Defaults to the page's own address. |
| `onShare` | `(role: CareersRole) => void` | optional |  |  |  | Called when Share role is pressed, besides sharing. |
| `onRoleSelect` | `(role: CareersRole) => void` | optional |  |  |  | Called when a role without an `href` has its button or card pressed. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<CareersFeaturedRoleSpotlightCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `eyebrow` | Eyebrow (small label above the heading) (optional) | 2–4 words · 13–20 characters | 2–4 words · 10–20 characters |
| `teamLine` | Supporting paragraph under the heading (optional, applied by name) | 12–38 words · 63–186 characters | 8–27 words · 50–149 characters |
| `others[].title` | Role title (beside the New badge) (required) | 2–4 words · 12–27 characters | 2–4 words · 11–27 characters |
| `factLabels` | Meta item (location, department or commitment) (optional, applied by name) | 1–5 words · 5–28 characters | 1–9 words · 3–35 characters |
| `others[].pay` | Pay (salary or range) (optional) | up to 14 characters | up to 19 characters |
| `apply`, `share` | Button label (required) | 1–5 words · 4–24 characters | 1–4 words · 3–25 characters |
| `others` | Number of roles shown (required) | drawn as 2 roles, no cap in the code | drawn as 2 roles, no cap in the code |
| `factLabels` | Fact labels (items) (optional) | 4 items | 4 items |

Items: `factLabels`: 4, from the code.

Slots with no documented limit: `featured`, `copied`, `alsoHiring`, `separator`, `shareUrl`, `onShare`, `onRoleSelect`.

The English figures are for English text only; Arabic does not run to the same lengths in every slot (shorter supporting paragraph, role summary and role description; longer heading, meta item and pay), so the Arabic column carries its own ranges.

## Sub-parts

### `CareersFeaturedRole`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` | Keys the role, and names it for filters and callbacks. |
| `title` | `React.ReactNode` | The role's title. |
| `department`? | `string` | The team, such as "Design". Filters on this value, so write it the way the filter shows it. |
| `summary`? | `React.ReactNode` | One line on what the role does. |
| `location`? | `string` | Where the role is, such as "Remote (EU)". Filters on this value. |
| `commitment`? | `string` | How the role is worked, such as "Full-time". Filters on this value. |
| `pay`? | `React.ReactNode` | The pay, such as `$95K–$120K`. |
| `isNew`? | `boolean` | Shows the New badge beside the title. |
| `posted`? | `React.ReactNode` | When the role was posted, such as "Posted 2 days ago". |
| `href`? | `string` | Where the role's page is. A role without one calls the block's `onRoleSelect`. |
| `team`? | `string` | The team's name in the tile, such as "Design Systems". |

### `CareersFeaturedRoleSpotlightPhoto`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the photo. Pass "" for a purely decorative one. |

Types this file imports from the shared `careers` item (defined there, not here):

### `CareersRole`

One open role. Blocks take a list of these; the fields a block does not draw are simply left out.

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` | Keys the role, and names it for filters and callbacks. |
| `title` | `React.ReactNode` | The role's title. |
| `department`? | `string` | The team, such as "Design". Filters on this value, so write it the way the filter shows it. |
| `summary`? | `React.ReactNode` | One line on what the role does. |
| `location`? | `string` | Where the role is, such as "Remote (EU)". Filters on this value. |
| `commitment`? | `string` | How the role is worked, such as "Full-time". Filters on this value. |
| `pay`? | `React.ReactNode` | The pay, such as `$95K–$120K`. |
| `isNew`? | `boolean` | Shows the New badge beside the title. |
| `posted`? | `React.ReactNode` | When the role was posted, such as "Posted 2 days ago". |
| `href`? | `string` | Where the role's page is. A role without one calls the block's `onRoleSelect`. |

Internal components (not exported unless noted):

- `Fact` takes `{ label: string; children: React.ReactNode }`

## Atoms it imports

- the shared `careers` item: `CareersRoleAction`, `CareersRule`, `CareersSection`, `Figures`, `CareersLocale`, `CareersRole`
- [`button`](../atoms/button.md): `Button`
- icons (lucide-react): `ArrowUpRight`, `Share2`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop
