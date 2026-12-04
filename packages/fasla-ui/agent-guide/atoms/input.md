# Input

A text field with a label, helper labels, start and end icons, success and invalid states, four sizes and two radii.

## Install

```bash
npx @smicolon/fasla-ui@latest add input
```

- Packages it needs: `@base-ui/react`, `class-variance-authority`.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/input.tsx`.

## Import and parts

Import from `@/components/ui/input`: `Input`, `inputBoxVariants`, `inputLabelRowClassName`, `inputLabelClassName`.

- `Input` is the whole field: label row, the box with its icons, and the helper row. It is built on Base UI's Field and Input, which wire the label, the description and the error to the input.
- The `ref` and every prop that is not listed below go to the `<input>` itself (`type`, `value`, `onChange`, `placeholder`, `name`, `required`). `className` goes on the whole field group.

## Props

### `InputProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof InputPrimitive>, "size" \| "className" \| "render">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | no | Field height: 28, 32, 36 or 40px. |
| `radius` | `"standard" \| "rounded"` | no | Corner shape: Figma's 8px `border radius/md`, or a full pill. |
| `status` | `"default" \| "success"` | no | Marks a field that passed validation. An invalid field shows as invalid whatever this says. |
| `invalid` | `boolean` | no | Marks the field invalid: the border, the label and the helper labels turn `destructive`, and the input gets `aria-invalid`. Passing `aria-invalid` does the same — any value but `false` — and the input keeps the value passed (`grammar`, `spelling`); so does Base UI's own validation. |
| `label` | `React.ReactNode` | no | The field's label, above it. Without it, pass `aria-label` or label the input yourself. |
| `labelEnd` | `React.ReactNode` | no | A short note at the end of the label row — "Optional", "Max 160 chars". Read out with the description. |
| `description` | `React.ReactNode` | no | Helper text at the start of the row under the field. |
| `descriptionEnd` | `React.ReactNode` | no | Helper text at the end of the row under the field — a character count, a status. |
| `error` | `React.ReactNode` | no | The message shown while the field is invalid, in place of `description`. Without it, an invalid field shows Base UI's validation message, if it has one. |
| `startIcon` | `React.ReactNode` | no | An icon before the text, usually a lucide icon. Sized to 16px. |
| `endIcon` | `React.ReactNode` | no | An icon or a small button after the text. Sized to 16px. |
| `className` | `string` | no | Classes for the whole field group. The `ref` and every other prop go to the `<input>`. |

## Variants and sizes

| Axis | Values | Default |
| --- | --- | --- |
| `size` | `xs`, `sm`, `md`, `lg` | `md` |
| `radius` | `standard`, `rounded` | `standard` |

- `size` `xs`, `sm`, `md`, `lg` are 28, 32, 36 and 40px high. The text is 16px below `md` and 14px from `md` up, so iOS Safari does not zoom in on focus.
- `radius` `standard` is the theme's medium radius; `rounded` is a pill.
- `status="success"` is the only status value besides `default`. An invalid field shows as invalid whatever `status` says.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | Real pointer hover | Drawn by the field box; no prop. |
| Keyboard focus | Real focus; nothing to set | A `ring` border and a soft halo round the box. The halo stays while focus is on a button in an icon slot. |
| Disabled | `disabled` | Half opacity on the whole field, a not-allowed cursor. |
| Error | `invalid`, or `aria-invalid`, or Base UI's own validation (`required`, `pattern`) | The border, the label and the helper text turn `destructive`, and the input gets `aria-invalid`. `error` shows in place of `description`; with no `error`, the validation message shows. |
| Success | `status="success"` | The border and helper text turn to the success colour, and stay so on focus. Not shown while invalid. |
| Loading | None: the field has no loading state | For a check that takes time, put a spinner in `endIcon` and say so in `descriptionEnd`. |

## Accessibility

- `label` renders a `<label>` tied to the input. With no `label`, pass `aria-label` or label the input yourself; the field has no visible name otherwise.
- `description`, `descriptionEnd`, `labelEnd` and the error are linked to the input in `aria-describedby`. While invalid, the error replaces the description, so a screen reader hears one message.
- An invalid field has `aria-invalid`; a custom token (`grammar`, `spelling`) is kept. `invalid={false}` wins over `aria-invalid`.
- A press on the box outside the text focuses the input. A button or link in an icon slot is not an input: give it its own `aria-label`.
- Never express an error by colour only: pass `error` text.

## Right to left

- Everything uses logical properties, so under the page's `dir="rtl"` the start icon, the end icon, `labelEnd` and `descriptionEnd` swap sides by themselves.
- The text aligns to the start of the line. A value that must stay left to right (an email, a phone number, a code) needs `dir="ltr"` on the input, which you set yourself.
- The text re-leads to Cairo's line height under `dir="rtl"`; do not set a line height.

## Common mistakes

- Do not colour an error with a class: use `invalid` and `error`.
- Do not put the label in `placeholder`: it disappears when the user types.
- Do not pass `className` expecting it to reach the `<input>`: it goes on the group.

## Example

```tsx
import { MailIcon } from "lucide-react"
import { Input } from "@/components/ui/input"

export function EmailField() {
  return (
    <Input
      type="email"
      name="email"
      label="Email"
      labelEnd="Optional"
      placeholder="name@example.com"
      description="We use it only to reply."
      startIcon={<MailIcon />}
      invalid
      error="Enter an address like name@example.com"
    />
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: "Default Input", on the Text Input page.

Built on Base UI's Field and Input, which own the wiring: the label's `for`,
the description and error ids in `aria-describedby`, `aria-invalid`, and
native constraint validation (`required`, `pattern`, a `validate` function on
a Base UI Form). This file owns the look.

Figma axis → code:
 - `Size` (xs / sm / md / lg) → `size`. Figma's default is xs; code's is md,
   as for every atom.
 - `Radius` (Standard / Rounded) → `radius`.
 - `State`:
    - Default → nothing.
    - Focus → real focus.
    - Success → `status="success"`.
    - Destructive → the field's invalid state: `invalid`, `aria-invalid`, or
      Base UI's own validation. Never a colour prop.
    - Disabled → `disabled`.
 - `Filled` → not a prop: it is the difference between a placeholder and a
   value.
 - `Direction` → the page's `dir`. Everything is laid out with logical
   properties, so icons and the helper labels swap sides in RTL.
 - The booleans → optional props: `- Label` → `label`, `- Top Additional
   label` → `labelEnd`, `- Additional Bottom Left / Right label` →
   `description` / `descriptionEnd`, `Prefix-icon` / `Suffix-icon` →
   `startIcon` / `endIcon`.
```
