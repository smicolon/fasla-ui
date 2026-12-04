# Textarea

A multi-line text field that grows with its text, with a label, helper text, a character counter, and success and invalid states.

## Install

```bash
npx @smicolon/fasla-ui@latest add textarea
```

- Packages it needs: `@base-ui/react`.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/textarea.tsx`.

## Import and parts

Import from `@/components/ui/textarea`: `Textarea`.

- `Textarea` is the whole field: label row, the box and the helper row. It is built on Base UI's Field, which wires the label, the description and the error to the `<textarea>`. Import `{ Textarea }` from `@/components/ui/textarea`.
- `ref` and every prop that is not listed in the props table (`value`, `onChange`, `placeholder`, `name`, `required`, `minLength`, `maxLength`, `rows`) go to the `<textarea>`. `className` goes on the whole field group. `TextareaProps` and `TextareaStatus` are also exported.
- The box grows with its text, from a 60px minimum. The user can drag the corner to resize it, vertically only.

## Props

### `TextareaProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<"textarea">, "className" \| "defaultValue">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `defaultValue` | `string` | no | The starting text, when uncontrolled. |
| `onValueChange` | `FieldPrimitive.Control.Props["onValueChange"]` | no | Called with the new text when it changes. |
| `status` | `"default" \| "success"` | no | Marks a field that passed validation. An invalid field shows as invalid whatever this says. |
| `invalid` | `boolean` | no | Marks the field invalid: the border, the label and the helper labels turn `destructive`, and the textarea gets `aria-invalid`. Passing `aria-invalid` does the same — any value but `false` — and the textarea keeps the value passed (`grammar`, `spelling`); so does Base UI's own validation. |
| `label` | `React.ReactNode` | no | The field's label, above it. Without it, pass `aria-label` or label the textarea yourself. |
| `labelEnd` | `React.ReactNode` | no | A short note at the end of the label row — "Optional", "Max 500 chars". Read out with the description. |
| `description` | `React.ReactNode` | no | Helper text at the start of the row under the field. |
| `descriptionEnd` | `React.ReactNode` | no | Helper text at the end of the row under the field — usually a character count. |
| `error` | `React.ReactNode` | no | The message shown while the field is invalid, in place of `description`. Without it, an invalid field shows Base UI's validation message, if it has one. |
| `className` | `string` | no | Classes for the whole field group. The `ref` and every other prop go to the `<textarea>`. |

Props the script cannot list (they come from the library underneath):

- `onValueChange` (`(value: string, eventDetails) => void`): called with the new text. It is declared in `TextareaProps` and typed from Base UI's Field control; use it or `onChange`.
- `required`, `minLength`, `maxLength`, `pattern` and the other native constraint props go to the `<textarea>`. Inside a Base UI `Form`, an invalid result after submit marks the field invalid.

## Variants and sizes

- There is no `size` or variant prop: the box is one size. The text is 16px below the `md` breakpoint and 14px from `md` up, so iOS Safari does not zoom in on focus.
- `status="success"` is the only `status` value besides `default`. An invalid field shows as invalid whatever `status` says.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | None: Textarea has no hover style | Nothing changes under the pointer. |
| Keyboard focus | Real focus; nothing to set | A `ring` border and a soft halo round the box; the shadow is removed. |
| Disabled | `disabled` | Half opacity on the whole field, a not-allowed cursor, and resizing is off. |
| Error | `invalid`, or `aria-invalid`, or Base UI's own validation (`required`, `minLength` inside a `Form`) | The border, the label and the helper text turn `destructive`, and the textarea gets `aria-invalid`. `error` shows in place of `description`; with no `error`, the validation message shows. |
| Success | `status="success"` | The border, label and helper text turn to the success colour, and stay so on focus. Not shown while invalid. |
| Loading | None: Textarea has no loading state | Use `disabled` while a save runs, and say so in `descriptionEnd`. |

## Accessibility

- `label` renders a `<label>` tied to the `<textarea>`. With no `label`, pass `aria-label` or label the textarea yourself; there is no visible name otherwise.
- `labelEnd`, `description`, `descriptionEnd` and the error are linked to the textarea as its description. While invalid, the error replaces the description, so a screen reader hears one message.
- An invalid field has `aria-invalid`; a token you pass (`grammar`, `spelling`) is kept. `invalid={false}` wins over `aria-invalid`, and `aria-invalid="false"` is treated as valid.
- A character counter in `descriptionEnd` is read with the description, so it updates for assistive technology as the value changes.
- Never show an error by colour alone: pass `error` text.

## Right to left

- The field uses logical properties, so under `dir="rtl"` the text aligns to the start, and `labelEnd` and `descriptionEnd` swap sides by themselves.
- The resize grip moves to the bottom-left corner in `dir="rtl"` (the source adds `rtl:` rules for it). Do not add your own.
- A value that must stay left to right (an email address, a code) needs `dir="ltr"` on the textarea, which you set yourself.

## Common mistakes

- Do not pass `className` expecting it to reach the `<textarea>`: it goes on the group. Size the box with `rows` or with a wrapper, not with a height class.
- Do not colour an error with a class: use `invalid` and `error`.
- Do not put the label in `placeholder`: it disappears when the user types.
- Do not expect `defaultValue` to be a non-string: it is typed as a string.
- Do not keep a counter in the label: pass it as `descriptionEnd` from your own state, with `maxLength` on the textarea.

## Example

```tsx
import { useState } from "react"
import { Textarea } from "@/components/ui/textarea"

export function FeedbackField() {
  const [value, setValue] = useState("")

  return (
    <Textarea
      name="feedback"
      label="Feedback"
      labelEnd="Optional"
      placeholder="Tell us what you think"
      description="Alex Doe reads every note."
      maxLength={200}
      value={value}
      onChange={(event) => setValue(event.target.value)}
      descriptionEnd={`${value.length}/200`}
    />
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: "Textarea", beside Default Input.

Built like Input, on Base UI's Field, which owns the wiring: the label's
`for`, the description and error ids in `aria-describedby`, `aria-invalid`,
and native constraint validation (`required`, `minLength`, a `validate`
function on a Base UI Form). Field's control renders a `<textarea>` here.
This file owns the look.

Figma axis → code:
 - `State`:
    - Default → nothing.
    - Focus → real focus.
    - Success → `status="success"`.
    - Error → the field's invalid state: `invalid`, `aria-invalid`, or
      Base UI's own validation. Never a colour prop.
    - Disabled → `disabled`.
 - `Filled` → not a prop: it is the difference between a placeholder and a
   value.
 - `Direction` → the page's `dir`. Everything is laid out with logical
   properties, so the helper labels and the resize grip swap sides in RTL.
 - The booleans → optional props, named as Input's: `- Label` → `label`,
   `- Top Right label` → `labelEnd`, `- Bottom Left / Right label` →
   `description` (or `error`) / `descriptionEnd`, the character counter.
 - No size axis, so no `size` prop.
```
