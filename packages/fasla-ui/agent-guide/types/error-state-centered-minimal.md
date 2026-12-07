# Error State Centered Minimal

## Component

- Component: `ErrorStateCenteredMinimal`
- Registry name: `error-state-centered-minimal`
- Import: `import { ErrorStateCenteredMinimal } from "@/components/blocks/error-state-centered-minimal"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `errorStateCenteredMinimalCopy` (the default copy, English and Arabic), `ErrorStateCenteredMinimalAction`
- Source in the registry: `registry/blocks/error-state-centered-minimal/ErrorStateCenteredMinimal.tsx`
- Description: A centred 404 page: an icon badge, the error code in display type, a heading, a line of help and two ways out.

## Install

```bash
npx @smicolon/fasla-ui@latest add error-state-centered-minimal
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

The rows of that section that name this Type:

- **A hash default address** (`#support`) on the second button. Ask the user for the support address and pass it. Until you have them, the control stays as the Type draws it, goes nowhere, and is listed in the closing message as not wired (rule 22). Never write a `#` yourself.

## Slots

Content the block takes. Every `ErrorStateCenteredMinimalProps` field below marked "from the default copy" is a `ErrorStateCenteredMinimalCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `code` | `React.ReactNode` | optional | from the default copy | yes | Error code | The status code in display type. Hidden when empty. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The page's heading, an `h1`. Name what happened. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Body | The line under the heading: what to do next. |
| `primaryAction` | `ErrorStateCenteredMinimalAction` | optional | from the default copy |  | Button label (`primaryAction.label`) | The solid button: the way out, usually home. |
| `secondaryAction` | `ErrorStateCenteredMinimalAction \| null` | optional | from the default copy | yes | Button label (`secondaryAction.label`) | The outline button beside it: the quieter escape. Hidden when null. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `icon` | `React.ReactNode` | optional | a compass |  |  | The glyph in the badge. Pass `null` to drop the badge. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<ErrorStateCenteredMinimalCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `code` | Error code (optional) | up to 3 characters | up to 3 characters |
| `heading` | Heading (required) | up to 11 words · up to 58 characters | up to 11 words · up to 60 characters |
| `description` | Body (required) | up to 32 words · up to 170 characters | up to 28 words · up to 150 characters |
| `primaryAction.label`, `secondaryAction.label` | Button label (required) | up to 3 words · up to 28 characters | up to 5 words · up to 28 characters |

Slots with no documented limit: `icon`.

The English figures cover the English variants only; Arabic does not run to the same lengths in every slot (shorter body and row description, longer eyebrow, button label, row title and placeholder), so the Arabic column carries its own ceilings.

## Sub-parts

### `ErrorStateCenteredMinimalAction`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `href` | `string` |  |

## Atoms it imports

- [`button`](../atoms/button.md): `buttonVariants`
- icons (lucide-react): `Compass`

## Breakpoints

No container breakpoints in the source.

The block follows the window's width, not its own, through Tailwind's responsive prefixes: `md:` (10 classes), `lg:` (4 classes). The widths come from the project's Tailwind `screens`; Tailwind's defaults are sm 640px, md 768px, lg 1024px, xl 1280px and 2xl 1536px.

The source's own comment: "Mobile first: the base classes are Figma's Mobile (360), `md:` its Tablet (768) and `lg:` its Desktop (1440)."
