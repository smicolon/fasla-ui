# Error State Search Recovery

## Component

- Component: `ErrorStateSearchRecovery`
- Registry name: `error-state-search-recovery`
- Import: `import { ErrorStateSearchRecovery } from "@/components/blocks/error-state-search-recovery"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `errorStateSearchRecoveryCopy` (the default copy, English and Arabic), `ErrorStateSearchRecoveryLink`
- Source in the registry: `registry/blocks/error-state-search-recovery/ErrorStateSearchRecovery.tsx`
- Description: A centred message over a search field and quick links, so the way out is a search.

## Install

```bash
npx @smicolon/fasla-ui@latest add error-state-search-recovery
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `input` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/input.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Error State family guide](../families/error-state.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **A form with no handler shows a failure, not a success**: the search of `error-state-search-recovery` submits a GET to the current page. Wire the handler to the user's own backend. With none, place the Type as it is, **say clearly in your closing message that the form is not wired**, and **never write a handler that only pretends to succeed** (rule 22). Choose a Type without a form when the user has no backend.

## Slots

Content the block takes. Every `ErrorStateSearchRecoveryProps` field below marked "from the default copy" is a `ErrorStateSearchRecoveryCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy | yes | Eyebrow or status pill | The small line above the heading. Hidden when empty. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The page's heading, an `h1`. Name what happened. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Body | The line under the heading: what to do next. |
| `placeholder` | `string` | optional | from the default copy |  | Input placeholder | The search field's placeholder. |
| `searchLabel` | `string` | optional | from the default copy |  |  | The search field's accessible name, read by screen readers in place of a visible label. |
| `links` | `ErrorStateSearchRecoveryLink[]` | optional | from the default copy | yes | Links (items) | The links under the field, in order. Each has a `label` and an `href`. Hidden when empty. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `onSearch` | `(query: string) => void` | optional |  |  |  | Called with the query when the search is submitted (Enter). Without it, the form submits the usual way: a GET to the current page with the query as `name`. |
| `name` | `string` | optional | "q" |  |  | The query's name in the submitted form. |
| `defaultQuery` | `string` | optional |  |  |  | The text already in the field. |
| `autoFocus` | `boolean` | optional | false |  |  | Moves the focus to the field when the block mounts. Off by default, so a screen reader starts at the heading. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<ErrorStateSearchRecoveryCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `eyebrow` | Eyebrow or status pill (optional) | up to 4 words · up to 26 characters | up to 5 words · up to 29 characters |
| `heading` | Heading (required) | up to 11 words · up to 58 characters | up to 11 words · up to 60 characters |
| `description` | Body (required) | up to 32 words · up to 170 characters | up to 28 words · up to 150 characters |
| `placeholder` | Input placeholder (optional) | up to 3 words · up to 25 characters | up to 4 words · up to 28 characters |
| `links` | Links (items) (optional) | drawn as 3 items, no cap in the code | drawn as 3 items, no cap in the code |

Items: `links`: drawn as 3, no cap in the code (advisory, not a limit).

Slots with no documented limit: `searchLabel`, `onSearch`, `name`, `defaultQuery`, `autoFocus`.

The English figures cover the English variants only; Arabic does not run to the same lengths in every slot (shorter body and row description, longer eyebrow, button label, row title and placeholder), so the Arabic column carries its own ceilings.

## Sub-parts

### `ErrorStateSearchRecoveryLink`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `href` | `string` |  |

## Atoms it imports

- [`input`](../atoms/input.md): `Input`
- icons (lucide-react): `ArrowUpRight`, `Search`

## Breakpoints

No container breakpoints in the source.

The block follows the window's width, not its own, through Tailwind's responsive prefixes: `md:` (5 classes), `lg:` (5 classes). The widths come from the project's Tailwind `screens`; Tailwind's defaults are sm 640px, md 768px, lg 1024px, xl 1280px and 2xl 1536px.

The source's own comment: "Mobile first: the base classes are Figma's Mobile (360), `md:` its Tablet (768) and `lg:` its Desktop (1440)."
