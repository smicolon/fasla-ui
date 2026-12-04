# FAQ Media Split

## Component

- Component: `FaqMediaSplit`
- Registry name: `faq-media-split`
- Import: `import { FaqMediaSplit } from "@/components/blocks/faq-media-split"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `faqMediaSplitCopy` (the default copy, English and Arabic), `FaqMediaSplitItem`, `FaqMediaSplitImage`
- Source in the registry: `registry/blocks/faq-media-split/FaqMediaSplit.tsx`
- Description: A photo with a caption beside the heading and questions; pass your own photo.

## Install

```bash
npx @smicolon/fasla-ui@latest add faq-media-split
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `accordion` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/accordion.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the FAQ family guide](../families/faq.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `FaqMediaSplitProps` field below marked "from the default copy" is a `FaqMediaSplitCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `caption` | `React.ReactNode` | optional | from the default copy | yes | Eyebrow, applied by name | The chip on the photo. Hidden when empty. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The section's heading, an `h2`. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Intro sentence | The line of text under the heading. |
| `items` | `FaqMediaSplitItem[]` | optional | from the default copy |  | Question (`items[].question`); Answer (`items[].answer`); Number of questions | The questions, in order. Each item has a `question`, an `answer` and an optional `value` that `defaultValue` opens it by. |
| `empty` | `React.ReactNode` | optional | from the default copy |  |  | Shown in place of the questions when `items` is empty. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `image` | `FaqMediaSplitImage` | optional | none: a `muted` placeholder |  |  | The photo. None by default: the frame shows a `muted` placeholder. |
| `defaultValue` | `string[]` | optional |  |  |  | The items open at first, by `value`. The first item, by default. |
| `multiple` | `boolean` | optional | false |  |  | Lets several questions stay open at once. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<FaqMediaSplitCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `caption` | Eyebrow (optional, applied by name) | 1–3 words · 2–24 characters | 1–3 words · 4–28 characters |
| `heading` | Heading (required) | 2–7 words · 12–56 characters | 2–6 words · 10–52 characters |
| `description` | Intro sentence (optional) | 10–30 words · 60–190 characters | 8–26 words · 50–170 characters |
| `items[].question` | Question (required) | 3–10 words · 15–70 characters | 3–10 words · 12–70 characters |
| `items[].answer` | Answer (required) | 10–40 words · 60–260 characters | 10–40 words · 60–280 characters |
| `items` | Number of questions (required) | drawn as 5 questions, no cap in the code | drawn as 5 questions, no cap in the code |

Slots with no documented limit: `empty`, `image`, `defaultValue`, `multiple`.

The limits are ranges measured from the built variants, not hard caps: stay inside them and no layout will break.

## Sub-parts

### `FaqMediaSplitItem`

| Field | Type | Notes |
| --- | --- | --- |
| `question` | `React.ReactNode` |  |
| `answer` | `React.ReactNode` |  |
| `value`? | `string` | Identifies the item for `defaultValue`. Defaults to its index, as a string. |

### `FaqMediaSplitImage`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the photo. Pass "" for a purely decorative one. |

## Atoms it imports

- [`accordion`](../atoms/accordion.md): `Accordion`, `AccordionContent`, `AccordionItem`, `AccordionTrigger`
- icons (lucide-react): `Headphones`

## Breakpoints

No container breakpoints in the source.

The block follows the window's width, not its own, through Tailwind's responsive prefixes: `md:` (5 classes), `lg:` (10 classes). The widths come from the project's Tailwind `screens`; Tailwind's defaults are sm 640px, md 768px, lg 1024px, xl 1280px and 2xl 1536px.

The source's own comment: "Mobile first: the base classes are Figma's Mobile (360), `md:` its Tablet (768) and `lg:` its Desktop (1440)."
