# FAQ Grouped Sections

## Component

- Component: `FaqGroupedSections`
- Registry name: `faq-grouped-sections`
- Import: `import { FaqGroupedSections } from "@/components/blocks/faq-grouped-sections"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `faqGroupedSectionsCopy` (the default copy, English and Arabic), `FaqGroupedSectionsItem`, `FaqGroupedSectionsGroup`
- Source in the registry: `registry/blocks/faq-grouped-sections/FaqGroupedSections.tsx`
- Description: Questions in labelled groups, each label beside its questions, with a plus that turns into a cross.

## Install

```bash
npx @smicolon/fasla-ui@latest add faq-grouped-sections
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `accordion` (the install brings them with the block)
- npm packages it needs: none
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

Content the block takes. Every `FaqGroupedSectionsProps` field below marked "from the default copy" is a `FaqGroupedSectionsCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The section's heading, an `h2`. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Intro sentence | The line of text under the heading. |
| `groups` | `FaqGroupedSectionsGroup[]` | optional | from the default copy |  | Question (`groups[].items[].question`); Answer (`groups[].items[].answer`); Number of questions (`groups[].items`); Groups (items) | The groups of questions, each under its own label. Each group has a `label` and its `items`, which are questions like `items` elsewhere: `question`, `answer` and an optional `value`. |
| `empty` | `React.ReactNode` | optional | from the default copy |  |  | Shown in place of the groups when `groups` is empty. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `defaultValue` | `string[]` | optional |  |  |  | The items open at first, by `value`. The first item of the first group, by default. |
| `multiple` | `boolean` | optional | false |  |  | Lets several questions stay open at once. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<FaqGroupedSectionsCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Heading (required) | 2–7 words · 12–56 characters | 2–6 words · 10–52 characters |
| `description` | Intro sentence (optional) | 10–30 words · 60–190 characters | 8–26 words · 50–170 characters |
| `groups[].items[].question` | Question (required) | 3–10 words · 15–70 characters | 3–10 words · 12–70 characters |
| `groups[].items[].answer` | Answer (required) | 10–40 words · 60–260 characters | 10–40 words · 60–280 characters |
| `groups[].items` | Number of questions (required) | drawn as 2 to 4 questions, no cap in the code | drawn as 2 to 4 questions, no cap in the code |
| `groups` | Groups (items) (optional) | drawn as 3 items, no cap in the code | drawn as 3 items, no cap in the code |

Items: `groups`: drawn as 3, no cap in the code (advisory, not a limit).

Slots with no documented limit: `empty`, `defaultValue`, `multiple`.

The limits are ranges measured from the built variants, not hard caps: stay inside them and no layout will break.

## Sub-parts

### `FaqGroupedSectionsItem`

| Field | Type | Notes |
| --- | --- | --- |
| `question` | `React.ReactNode` |  |
| `answer` | `React.ReactNode` |  |
| `value`? | `string` | Identifies the item for `defaultValue`. Defaults to "<group index>-<item index>". |

### `FaqGroupedSectionsGroup`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `items` | `FaqGroupedSectionsItem[]` |  |

## Atoms it imports

- [`accordion`](../atoms/accordion.md): `Accordion`, `AccordionContent`, `AccordionItem`, `AccordionTrigger`

## Breakpoints

No container breakpoints in the source.

The block follows the window's width, not its own, through Tailwind's responsive prefixes: `md:` (9 classes), `lg:` (4 classes). The widths come from the project's Tailwind `screens`; Tailwind's defaults are sm 640px, md 768px, lg 1024px, xl 1280px and 2xl 1536px.

The source's own comment: "Mobile first: the base classes are Figma's Mobile (360), `md:` its Tablet (768) and `lg:` its Desktop (1440)."
