# Error State Light Editorial

## Component

- Component: `ErrorStateLightEditorial`
- Registry name: `error-state-light-editorial`
- Import: `import { ErrorStateLightEditorial } from "@/components/blocks/error-state-light-editorial"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `errorStateLightEditorialCopy` (the default copy, English and Arabic), `ErrorStateLightEditorialLink`
- Source in the registry: `registry/blocks/error-state-light-editorial/ErrorStateLightEditorial.tsx`
- Description: A quiet centred page in light weights, with the code as a small label and underlined links in place of buttons.

## Install

```bash
npx @smicolon/fasla-ui@latest add error-state-light-editorial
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

Read section 3 of [the Error State family guide](../families/error-state.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `ErrorStateLightEditorialProps` field below marked "from the default copy" is a `ErrorStateLightEditorialCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `code` | `React.ReactNode` | optional | from the default copy | yes | Error code | The small label above the heading: the status code. Hidden when empty. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The page's heading, an `h1`. Figma colours its last words with the destructive colour: wrap them in `<span className="text-destructive">`. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Body | The line under the heading. |
| `links` | `ErrorStateLightEditorialLink[]` | optional | from the default copy | yes | Links (items) | The underlined links under the copy, in order. Each has a `label` and an `href`. Hidden when empty. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<ErrorStateLightEditorialCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `code` | Error code (optional) | up to 3 characters | up to 3 characters |
| `heading` | Heading (required) | up to 11 words · up to 58 characters | up to 11 words · up to 60 characters |
| `description` | Body (required) | up to 32 words · up to 170 characters | up to 28 words · up to 150 characters |
| `links` | Links (items) (optional) | drawn as 5 items, no cap in the code | drawn as 5 items, no cap in the code |

Items: `links`: drawn as 5, no cap in the code (advisory, not a limit).

Slots with no documented limit: none.

The English figures cover the English variants only; Arabic does not run to the same lengths in every slot (shorter body and row description, longer eyebrow, button label, row title and placeholder), so the Arabic column carries its own ceilings.

## Sub-parts

### `ErrorStateLightEditorialLink`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `href` | `string` |  |

## Atoms it imports

None.

## Breakpoints

No container breakpoints in the source.

The block follows the window's width, not its own, through Tailwind's responsive prefixes: `md:` (6 classes), `lg:` (5 classes). The widths come from the project's Tailwind `screens`; Tailwind's defaults are sm 640px, md 768px, lg 1024px, xl 1280px and 2xl 1536px.

The source's own comment: "Mobile first: the base classes are Figma's Mobile (360), `md:` its Tablet (768) and `lg:` its Desktop (1440); the links wrap on Mobile."
