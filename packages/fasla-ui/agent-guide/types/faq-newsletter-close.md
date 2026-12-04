# FAQ Newsletter Close

## Component

- Component: `FaqNewsletterClose`
- Registry name: `faq-newsletter-close`
- Import: `import { FaqNewsletterClose } from "@/components/blocks/faq-newsletter-close"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `faqNewsletterCloseCopy` (the default copy, English and Arabic), `FaqNewsletterCloseItem`, `FaqNewsletterCloseValues`
- Source in the registry: `registry/blocks/faq-newsletter-close/FaqNewsletterClose.tsx`
- Description: Questions before a trial, then a sign-up band for the monthly release note with pending, success and error states.

## Install

```bash
npx @smicolon/fasla-ui@latest add faq-newsletter-close
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `accordion`, `button`, `input` (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/accordion.json https://fasla.smicolon.com/r/button.json https://fasla.smicolon.com/r/input.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the FAQ family guide](../families/faq.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `FaqNewsletterCloseProps` field below marked "from the default copy" is a `FaqNewsletterCloseCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The section's heading, an `h2`. |
| `items` | `FaqNewsletterCloseItem[]` | optional | from the default copy |  | Question (`items[].question`); Answer (`items[].answer`); Number of questions | The questions, in order. Each item has a `question`, an `answer` and an optional `value` that `defaultValue` opens it by. |
| `empty` | `React.ReactNode` | optional | from the default copy |  |  | Shown in place of the questions when `items` is empty. |
| `newsletterHeading` | `React.ReactNode` | optional | from the default copy |  |  | The heading of the newsletter band. |
| `newsletterDescription` | `React.ReactNode` | optional | from the default copy |  | Intro sentence, applied by name | The line of text in the newsletter band. |
| `emailPlaceholder` | `string` | optional | from the default copy |  |  | The placeholder of the email field. |
| `companyPlaceholder` | `string` | optional | from the default copy |  |  | The placeholder of the optional company field. |
| `submitLabel` | `React.ReactNode` | optional | from the default copy |  |  | The text of the subscribe button. |
| `pendingLabel` | `string` | optional | from the default copy |  |  | Read out while the sign-up is sent. |
| `emailError` | `React.ReactNode` | optional | from the default copy |  |  | Under the email field when it is empty or not an address. |
| `success` | `React.ReactNode` | optional | from the default copy |  |  | Shown once `onSubmit` resolves. |
| `error` | `React.ReactNode` | optional | from the default copy |  |  | Shown when `onSubmit` throws or rejects. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `defaultValue` | `string[]` | optional |  |  |  | The items open at first, by `value`. The first item, by default. |
| `multiple` | `boolean` | optional | false |  |  | Lets several questions stay open at once. |
| `onSubmit` | `(values: FaqNewsletterCloseValues) => Promise<void> \| void` | optional |  |  |  | Sends the sign-up. The form shows its pending state until the promise settles, then success, or the error line if it rejects. |
| `disabled` | `boolean` | optional | false |  |  | Turns the sign-up off: the fields and the button are disabled. |

Props `extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" \| "onSubmit">, Partial<FaqNewsletterCloseCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Heading (required) | 2–7 words · 12–56 characters | 2–6 words · 10–52 characters |
| `newsletterDescription` | Intro sentence (optional, applied by name) | 10–30 words · 60–190 characters | 8–26 words · 50–170 characters |
| `items[].question` | Question (required) | 3–10 words · 15–70 characters | 3–10 words · 12–70 characters |
| `items[].answer` | Answer (required) | 10–40 words · 60–260 characters | 10–40 words · 60–280 characters |
| `items` | Number of questions (required) | drawn as 7 questions, no cap in the code | drawn as 7 questions, no cap in the code |

Slots with no documented limit: `empty`, `newsletterHeading`, `emailPlaceholder`, `companyPlaceholder`, `submitLabel`, `pendingLabel`, `emailError`, `success`, `error`, `defaultValue`, `multiple`, `onSubmit`, `disabled`.

The limits are ranges measured from the built variants, not hard caps: stay inside them and no layout will break.

## Sub-parts

### `FaqNewsletterCloseItem`

| Field | Type | Notes |
| --- | --- | --- |
| `question` | `React.ReactNode` |  |
| `answer` | `React.ReactNode` |  |
| `value`? | `string` | Identifies the item for `defaultValue`. Defaults to its index, as a string. |

### `FaqNewsletterCloseValues`

| Field | Type | Notes |
| --- | --- | --- |
| `email` | `string` |  |
| `company`? | `string` | Empty when the reader left it out. |

## Atoms it imports

- [`accordion`](../atoms/accordion.md): `Accordion`, `AccordionContent`, `AccordionItem`, `AccordionTrigger`
- [`button`](../atoms/button.md): `Button`
- [`input`](../atoms/input.md): `Input`

## Breakpoints

No container breakpoints in the source.

The block follows the window's width, not its own, through Tailwind's responsive prefixes: `md:` (10 classes), `lg:` (3 classes). The widths come from the project's Tailwind `screens`; Tailwind's defaults are sm 640px, md 768px, lg 1024px, xl 1280px and 2xl 1536px.

The source's own comment: "Mobile first: the base classes are Figma's Mobile (360), where the form stacks; `md:` is its Tablet (768) and `lg:` its Desktop (1440)."
