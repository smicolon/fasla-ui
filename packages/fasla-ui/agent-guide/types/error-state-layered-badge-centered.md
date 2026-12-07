# Error State Layered Badge Centered

## Component

- Component: `ErrorStateLayeredBadgeCentered`
- Registry name: `error-state-layered-badge-centered`
- Import: `import { ErrorStateLayeredBadgeCentered } from "@/components/blocks/error-state-layered-badge-centered"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `errorStateLayeredBadgeCenteredCopy` (the default copy, English and Arabic), `ErrorStateLayeredBadgeCenteredAction`
- Source in the registry: `registry/blocks/error-state-layered-badge-centered/ErrorStateLayeredBadgeCentered.tsx`
- Description: A centred message under an icon badge resting on two fanned cards, with a retry, a way back and a support line.

## Install

```bash
npx @smicolon/fasla-ui@latest add error-state-layered-badge-centered
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `button` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/button.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Error State family guide](../families/error-state.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `ErrorStateLayeredBadgeCenteredProps` field below marked "from the default copy" is a `ErrorStateLayeredBadgeCenteredCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The page's heading, an `h1`. Name what happened. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Body | The line under the heading: what to do next. |
| `retryLabel` | `React.ReactNode` | optional | from the default copy |  | Button label | The solid button's label. It calls `onRetry`. |
| `secondaryAction` | `ErrorStateLayeredBadgeCenteredAction \| null` | optional | from the default copy | yes | Button label (`secondaryAction.label`) | The outline button beside it: back to the start. Hidden when null. |
| `supportNote` | `React.ReactNode` | optional | from the default copy | yes |  | The small line at the foot, beside a headset. Hidden when empty. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `icon` | `React.ReactNode` | optional | a magnifier with a cross |  |  | The glyph on the badge. Pass `null` to drop the whole badge group. |
| `onRetry` | `() => void` | optional | reloads the page |  |  | Called by the solid button. Without it, the button reloads the page. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<ErrorStateLayeredBadgeCenteredCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Heading (required) | up to 11 words · up to 58 characters | up to 11 words · up to 60 characters |
| `description` | Body (required) | up to 32 words · up to 170 characters | up to 28 words · up to 150 characters |
| `secondaryAction.label`, `retryLabel` | Button label (required) | up to 3 words · up to 28 characters | up to 5 words · up to 28 characters |

Slots with no documented limit: `supportNote`, `icon`, `onRetry`.

The English figures cover the English variants only; Arabic does not run to the same lengths in every slot (shorter body and row description, longer eyebrow, button label, row title and placeholder), so the Arabic column carries its own ceilings.

## Sub-parts

### `ErrorStateLayeredBadgeCenteredAction`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `href` | `string` |  |

## Atoms it imports

- [`button`](../atoms/button.md): `Button`, `buttonVariants`
- icons (lucide-react): `Headset`, `SearchX`

## Breakpoints

No container breakpoints in the source.

The block follows the window's width, not its own, through Tailwind's responsive prefixes: `md:` (11 classes), `lg:` (3 classes). The widths come from the project's Tailwind `screens`; Tailwind's defaults are sm 640px, md 768px, lg 1024px, xl 1280px and 2xl 1536px.

The source's own comment: "Mobile first: the base classes are Figma's Mobile (360), `md:` its Tablet (768) and `lg:` its Desktop (1440); on Mobile the badge group is drawn at 80%."
