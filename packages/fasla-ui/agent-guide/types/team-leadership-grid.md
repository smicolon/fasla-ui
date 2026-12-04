# Team Leadership Grid

## Component

- Component: `TeamLeadershipGrid`
- Registry name: `team-leadership-grid`
- Import: `import { TeamLeadershipGrid } from "@/components/blocks/team-leadership-grid"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `teamLeadershipGridCopy` (the default copy, English and Arabic), `TeamLeader`
- Source in the registry: `registry/blocks/team-leadership-grid/TeamLeadershipGrid.tsx`
- Description: Three leadership cards under a heading, each with a portrait, name, role, a short bio and a Read full bio button. Three across on Desktop, two on Tablet with the third alone at half width, stacked on phones.

## Install

```bash
npx @smicolon/fasla-ui@latest add team-leadership-grid
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `button`, `team` (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/button.json https://fasla.smicolon.com/r/team.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Team family guide](../families/team.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **Avatars.** Where this Type shows a person without a photo, the block draws initials. On an Arabic page pass a portrait for every avatar this Type lets you fill (rule 14): the initials of a name that starts with the article "ال" come out as words ("لا"). Check the avatars in the screenshot.

## Slots

Content the block takes. Every `TeamLeadershipGridProps` field below marked "from the default copy" is a `TeamLeadershipGridCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy | yes | Eyebrow | The small label above the heading. Hidden when empty. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The section's heading, an `h2`. |
| `description` | `React.ReactNode` | optional | from the default copy | yes | Intro paragraph | The line under the heading. Hidden when empty. |
| `readFullBio` | `React.ReactNode` | optional | from the default copy |  | Button label | The label of every card's button. |
| `people` | `TeamLeader[]` | optional | from the default copy |  | Number of people (or roles) the layout is built for; Biography (Leadership Grid) (`people[].bio`) | The leaders, in reading order. An empty list renders no cards. |
| `locale` | `TeamLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `onReadBio` | `(id: string) => void` | optional |  |  |  | Called with the leader's `id` when a button without an `href` is pressed. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<TeamLeadershipGridCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `people` | Number of people (or roles) the layout is built for (required) | 3 people | 3 people |
| `eyebrow` | Eyebrow (optional) | 1–5 words · up to 20 characters | up to 5 words · up to 20 characters |
| `heading` | Heading (required) | 4–10 words · up to 48 characters | up to 10 words · up to 48 characters |
| `description` | Intro paragraph (optional) | up to 32 words · up to 185 characters | up to 32 words · up to 185 characters |
| `people[].bio` | Biography (Leadership Grid) (required) | up to 31 words · up to 190 characters | up to 31 words · up to 190 characters |
| `readFullBio` | Button label (optional) | 1–3 words · up to 20 characters | up to 3 words · up to 20 characters |

Count range in the limits file (`limits/team.json`): number of people (or roles) the layout is built for, 3 to 12 people for the family, this Type as drawn: 3. The row above is what this Type was drawn for. Whether it draws any count in the range (a list) or only its own (fixed) is in section 5 of the family guide.

Slots with no documented limit: `onReadBio`.

The same figures apply to English and Arabic together, because the Arabic copies were measured and came within them, except the role (up to 5 words and 38 characters), which carries its own Arabic figure.

## Sub-parts

### `TeamLeader`

| Field | Type | Notes |
| --- | --- | --- |
| `name` | `React.ReactNode` |  |
| `role` | `React.ReactNode` |  |
| `photo`? | `TeamPhoto` | Hidden when empty: a neutral tile with the initials stands in. |
| `id` | `string` | Passed to `onReadBio`, and the list key. |
| `bio` | `React.ReactNode` | The paragraph under the role. |
| `href`? | `string` | Makes "Read full bio" a link instead of a button. |

Types this file imports from the shared `team` item (defined there, not here):

### `TeamPerson`

The two lines every Type gives a person.

| Field | Type | Notes |
| --- | --- | --- |
| `name` | `React.ReactNode` |  |
| `role` | `React.ReactNode` |  |
| `photo`? | `TeamPhoto` | Hidden when empty: a neutral tile with the initials stands in. |

## Atoms it imports

- the shared `team` item: `Reveal`, `TeamHeader`, `TeamPortrait`, `TeamSection`, `TeamLocale`, `TeamPerson`
- [`button`](../atoms/button.md): `Button`, `buttonVariants`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop
