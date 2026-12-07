# Careers Open Roles — Hairline List

## Component

- Component: `CareersOpenRolesHairlineList`
- Registry name: `careers-open-roles-hairline-list`
- Import: `import { CareersOpenRolesHairlineList } from "@/components/blocks/careers-open-roles-hairline-list"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `careersOpenRolesHairlineListCopy` (the default copy, English and Arabic)
- Source in the registry: `registry/blocks/careers-open-roles-hairline-list/CareersOpenRolesHairlineList.tsx`
- Description: Team chips that filter a list of roles ruled by hairlines, each row with its place, pay and a View role button.

## Install

```bash
npx @smicolon/fasla-ui@latest add careers-open-roles-hairline-list
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `button`, `careers` (the install brings them with the block)
- npm packages it needs: none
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

Content the block takes. Every `CareersOpenRolesHairlineListProps` field below marked "from the default copy" is a `CareersOpenRolesHairlineListCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy |  | Eyebrow (small label above the heading) | The small line above the heading. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The section's heading, an `h2`. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Supporting paragraph under the heading | The line under the heading. |
| `allRoles` | `string` | optional | from the default copy |  | Chip label (filter or interest) | The chip that shows every role. |
| `filterLabel` | `string` | optional | from the default copy |  |  | Names the chips for assistive technology. |
| `count` | `(shown: number) => React.ReactNode` | optional | from the default copy |  |  | The count beside the chips, given how many roles show. |
| `roles` | `CareersRole[]` | optional | from the default copy |  | Role title (beside the New badge) (`roles[].title`); Role summary (one line under the title) (`roles[].summary`); Meta item (location, department or commitment) (`roles[].location`); Meta item (location, department or commitment) (`roles[].commitment`); Meta item (location, department or commitment) (`roles[].department`); Pay (salary or range) (`roles[].pay`); Number of roles shown | The roles, in order. Their `department` makes the chips. |
| `viewRole` | `string` | optional | from the default copy |  | Button label | The label of every role's button. |
| `newLabel` | `React.ReactNode` | optional | from the default copy |  | Badge label | The New badge's text. |
| `empty` | `React.ReactNode` | optional | from the default copy |  |  | Shown in place of the list when no role matches. |
| `locale` | `CareersLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `filter` | `string` | optional |  |  |  | The team chip that is pressed, as a `department` value, or `"all"`. Pass it to control the filter. |
| `defaultFilter` | `string` | optional |  |  |  | The chip pressed on first render. |
| `onFilterChange` | `(filter: string) => void` | optional |  |  |  | Called with the team a pressed chip chose. |
| `total` | `number` | optional |  |  |  | How many open roles there are in all, when the list holds fewer. Shown as the count while no chip is pressed. |
| `onRoleSelect` | `(role: CareersRole) => void` | optional |  |  |  | Called when a role without an `href` has its button pressed. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<CareersOpenRolesHairlineListCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `eyebrow` | Eyebrow (small label above the heading) (optional) | 2–4 words · 13–20 characters | 2–4 words · 10–20 characters |
| `heading` | Heading (required) | 2–6 words · 10–29 characters | 2–6 words · 15–33 characters |
| `description` | Supporting paragraph under the heading (optional) | 12–38 words · 63–186 characters | 8–27 words · 50–149 characters |
| `roles[].title` | Role title (beside the New badge) (required) | 2–4 words · 12–27 characters | 2–4 words · 11–27 characters |
| `roles[].summary` | Role summary (one line under the title) (optional) | 13–24 words · 84–149 characters | 10–24 words · 60–159 characters |
| `roles[].location`, `roles[].commitment`, `roles[].department` | Meta item (location, department or commitment) (optional) | 1–5 words · 5–28 characters | 1–9 words · 3–35 characters |
| `roles[].pay` | Pay (salary or range) (optional) | up to 32 characters | up to 38 characters |
| `viewRole` | Button label (required) | 1–5 words · 4–24 characters | 1–4 words · 3–25 characters |
| `newLabel` | Badge label (optional) | 1–4 words · 3–16 characters | 1–3 words · 4–13 characters |
| `allRoles` | Chip label (filter or interest) (optional) | 1–3 words · 6–15 characters | 1–3 words · 6–19 characters |
| `roles` | Number of roles shown (required) | drawn as 6 roles, no cap in the code | drawn as 6 roles, no cap in the code |

Slots with no documented limit: `filterLabel`, `count`, `empty`, `filter`, `defaultFilter`, `onFilterChange`, `total`, `onRoleSelect`.

The English figures are for English text only; Arabic does not run to the same lengths in every slot (shorter supporting paragraph, role summary and role description; longer heading, meta item and pay), so the Arabic column carries its own ranges.

## Sub-parts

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

## Atoms it imports

- the shared `careers` item: `CAREERS_ALL`, `CareersHeader`, `CareersNewBadge`, `CareersRoleAction`, `CareersRoleMeta`, `CareersSection`, `arabicCount`, `distinctValues`, `filterRoles`, `useControllableValue`, `CareersLocale`, `CareersRole`
- [`button`](../atoms/button.md): `Button`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
