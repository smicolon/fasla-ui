# FAQ Split Sticky

## Component

- Component: `FaqSplitSticky`
- Registry name: `faq-split-sticky`
- Import: `import { FaqSplitSticky } from "@/components/blocks/faq-split-sticky"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `faqSplitStickyCopy` (the default copy, English and Arabic), `FaqSplitStickyItem`
- Source in the registry: `registry/blocks/faq-split-sticky/faq-split-sticky.tsx`
- Description: An intro with a contact button that stays in view beside the questions on wide screens.

## Install

```bash
npx @smicolon/fasla-ui@latest add faq-split-sticky
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `accordion`, `button` (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/accordion.json https://fasla.smicolon.com/r/button.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the FAQ family guide](../families/faq.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `FaqSplitStickyProps` field below marked "from the default copy" is a `FaqSplitStickyCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy |  | Eyebrow | The short label above the heading. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The section's heading, an `h2`. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Intro sentence | The line of text under the heading. |
| `cta` | `React.ReactNode` | optional | from the default copy |  |  | The contact button's label. |
| `items` | `FaqSplitStickyItem[]` | optional | from the default copy |  | Question (`items[].question`); Answer (`items[].answer`); Number of questions | The questions, in order. Each item has a `question`, an `answer` and an optional `value` that `defaultValue` opens it by. |
| `empty` | `React.ReactNode` | optional | from the default copy |  |  | Shown in place of the questions when `items` is empty. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `ctaHref` | `string` | optional | none: the button calls `onCtaClick` |  |  | Where the contact button goes. Without it, the button calls `onCtaClick`. |
| `onCtaClick` | `React.MouseEventHandler<HTMLButtonElement>` | optional |  |  |  | Called when the contact button is pressed, when it has no `ctaHref`. |
| `defaultValue` | `string[]` | optional |  |  |  | The items open at first, by `value`. The first item, by default. |
| `multiple` | `boolean` | optional | false |  |  | Lets several questions stay open at once. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<FaqSplitStickyCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `eyebrow` | Eyebrow (optional) | 1–3 words · 2–24 characters | 1–3 words · 4–28 characters |
| `heading` | Heading (required) | 2–7 words · 12–56 characters | 2–6 words · 10–52 characters |
| `description` | Intro sentence (optional) | 10–30 words · 60–190 characters | 8–26 words · 50–170 characters |
| `items[].question` | Question (required) | 3–10 words · 15–70 characters | 3–10 words · 12–70 characters |
| `items[].answer` | Answer (required) | 10–40 words · 60–260 characters | 10–40 words · 60–280 characters |
| `items` | Number of questions (required) | drawn as 6 questions, no cap in the code | drawn as 6 questions, no cap in the code |

Slots with no documented limit: `cta`, `empty`, `ctaHref`, `onCtaClick`, `defaultValue`, `multiple`.

The limits are ranges measured from the built variants, not hard caps: stay inside them and no layout will break.

## Sub-parts

### `FaqSplitStickyItem`

| Field | Type | Notes |
| --- | --- | --- |
| `question` | `React.ReactNode` |  |
| `answer` | `React.ReactNode` |  |
| `value`? | `string` | Identifies the item for `defaultValue`. Defaults to its index, as a string. |

## Atoms it imports

- [`accordion`](../atoms/accordion.md): `Accordion`, `AccordionContent`, `AccordionItem`, `AccordionTrigger`
- [`button`](../atoms/button.md): `Button`, `buttonVariants`

## Breakpoints

No container breakpoints in the source.

The block follows the window's width, not its own, through Tailwind's responsive prefixes: `md:` (5 classes), `lg:` (10 classes). The widths come from the project's Tailwind `screens`; Tailwind's defaults are sm 640px, md 768px, lg 1024px, xl 1280px and 2xl 1536px.

The source's own comment: "Mobile first: the base classes are Figma's Mobile (360), `md:` its Tablet (768) and `lg:` its Desktop (1440)."
