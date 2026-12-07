# Team Portrait Wall

## Component

- Component: `TeamPortraitWall`
- Registry name: `team-portrait-wall`
- Import: `import { TeamPortraitWall } from "@/components/blocks/team-portrait-wall"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `teamPortraitWallCopy` (the default copy, English and Arabic)
- Source in the registry: `registry/blocks/team-portrait-wall/TeamPortraitWall.tsx`
- Description: Twelve portraits with a name and role under each: six across on Desktop, four on Tablet, two on phones. They fade in on a diagonal wave; on hover devices, pointing at one dims the rest.

## Install

```bash
npx @smicolon/fasla-ui@latest add team-portrait-wall
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `team` (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/team.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Team family guide](../families/team.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **Portrait Wall is documented for 12 people, the code draws 3 to 12**. Any count from 3 to 12 is drawn. With 6 people the wall is one row of 6 on desktop, 4 plus 2 at tablet width (the second row half empty) and 2 by 3 on a phone: look at the tablet width before you keep it, or add people up to the layout's count.
- **Avatars.** Where this Type shows a person without a photo, the block draws initials. On an Arabic page pass a portrait for every avatar this Type lets you fill (rule 14): the initials of a name that starts with the article "ال" come out as words ("لا"). Check the avatars in the screenshot.

## Slots

Content the block takes. Every `TeamPortraitWallProps` field below marked "from the default copy" is a `TeamPortraitWallCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy | yes | Eyebrow | The small label above the heading. Hidden when empty. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The section's heading, an `h2`. |
| `people` | `TeamPerson[]` | optional | from the default copy |  | Number of people (or roles) the layout is built for; Name (`people[].name`); Role (`people[].role`) | The people, in reading order. Photos come with each person's `photo`. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<TeamPortraitWallCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `people` | Number of people (or roles) the layout is built for (required) | 12 people | 12 people |
| `eyebrow` | Eyebrow (optional) | 1–5 words · up to 20 characters | up to 5 words · up to 20 characters |
| `heading` | Heading (required) | 4–10 words · up to 48 characters | up to 10 words · up to 48 characters |
| `people[].name` | Name (required) | 2 words · up to 19 characters | 2 words · up to 19 characters |
| `people[].role` | Role (required) | 2–5 words · up to 26 characters | up to 5 words · up to 38 characters |

Count range in the limits file (`limits/team.json`): number of people (or roles) the layout is built for, 3 to 12 people for the family, this Type as drawn: 12. The row above is what this Type was drawn for. Whether it draws any count in the range (a list) or only its own (fixed) is in section 5 of the family guide.

Slots with no documented limit: none.

The same figures apply to English and Arabic together, because the Arabic copies were measured and came within them, except the role (up to 5 words and 38 characters), which carries its own Arabic figure.

## Sub-parts

Types this file imports from the shared `team` item (defined there, not here):

### `TeamPerson`

The two lines every Type gives a person.

| Field | Type | Notes |
| --- | --- | --- |
| `name` | `React.ReactNode` |  |
| `role` | `React.ReactNode` |  |
| `photo`? | `TeamPhoto` | Hidden when empty: a neutral tile with the initials stands in. |

## Atoms it imports

- the shared `team` item: `REVEAL`, `TeamHeader`, `TeamPortrait`, `TeamSection`, `TeamPerson`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop
