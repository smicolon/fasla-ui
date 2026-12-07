# Input Number

A number field with step buttons in five layouts, Input's success, invalid and disabled states, min and max limits, and Western digits in every language, mirrored for RTL.

## Install

```bash
npx @smicolon/fasla-ui@latest add input-number
```

- Packages it needs: `@base-ui/react`, `class-variance-authority`, `lucide-react`.
- Other Fasla UI components it needs (installed with it): `button`, `input`.
- Installs to: `components/ui/input-number.tsx`.

## Import and parts

Import from `@/components/ui/input-number`: `InputNumber`.

- `InputNumber` is the whole field: optional label row, a box with the value, and the step buttons. It is built on Base UI's Field and NumberField, which parse and format the number and link the label.
- `ref` goes to the `<input>`; `className` goes on the whole field group. Every other prop in the props table, and the Base UI ones below, go to Base UI's NumberField.
- It has no `description`, `error`, `size`, `radius` or icon props: the box is always the `md` size of `Input`.

## Props

### `InputNumberProps`

Also takes every prop of `Omit< React.ComponentPropsWithoutRef<typeof NumberFieldPrimitive.Root>, "className" \| "render" \| "children" \| "style" \| "inputRef" >`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `variant` | `"default" \| "vertically-stacked" \| "horizontally-stacked" \| "horizontally-stretched" \| "mini"` | no | Figma `Variant`: where the buttons sit. `default` puts two Icon Buttons after the value; `vertically-stacked` stacks plus over minus after it; `horizontally-stacked` puts minus and plus after it, divided; `horizontally-stretched` puts minus before it and plus after it; `mini` is a 128px field with Icon Buttons on both sides. |
| `status` | `InputStatus` | no | Marks a field that passed validation. An invalid field shows as invalid whatever this says. |
| `invalid` | `boolean` | no | Marks the field invalid: the border turns `destructive`, and the input gets `aria-invalid`. Passing `aria-invalid` does the same; so does Base UI's own validation. |
| `label` | `React.ReactNode` | no | The field's label, above it. Without it, pass `aria-label` or `aria-labelledby`. |
| `placeholder` | `string` | no | Text shown while the field is empty. |
| `incrementLabel` | `string` | no | The increment button's accessible name. Defaults to "Increase", or "زيادة" under an Arabic `lang`. |
| `decrementLabel` | `string` | no | The decrement button's accessible name. Defaults to "Decrease", or "إنقاص" under an Arabic `lang`. |
| `"aria-label"` | `string` | no | Names the input when there is no visible `label`. |
| `"aria-labelledby"` | `string` | no | The id of an element that names the input, in place of `label`. |
| `"aria-describedby"` | `string` | no | The id of an element that describes the input. |
| `"aria-invalid"` | `React.AriaAttributes["aria-invalid"]` | no | - |
| `className` | `string` | no | Classes for the whole field group. The `ref` goes to the `<input>`. |

Props the script cannot list (they come from the library underneath):

- `min` (number), `max` (number): the limits. A step button at its limit is disabled by Base UI.
- `step` (number or `"any"`, default 1): the amount a button or ArrowUp and ArrowDown change the value. `largeStep` (default 10) applies with Shift held, `smallStep` (default 0.1) with Alt held.
- `value` (number or `null`), `defaultValue` (number), `onValueChange(value, details)` (called with a number or `null`), `onValueCommitted(value, details)` (on release or blur).
- `format` (`Intl.NumberFormatOptions`): how the value is shown, for example `{ style: "currency", currency: "USD" }`. The file adds `numberingSystem: "latn"` under yours, so digits stay Western unless you set it.
- `locale`, `allowOutOfRange`, `snapOnStep`, `allowWheelScrub`: Base UI options. `name`, `form`, `required`, `readOnly`, `id`, `disabled` work as on a form field.

## Variants and sizes

`boxVariants`:

| Axis | Values | Default |
| --- | --- | --- |
| `variant` | `default`, `vertically-stacked`, `horizontally-stacked`, `horizontally-stretched`, `mini` | - |

`valueVariants`:

| Axis | Values | Default |
| --- | --- | --- |
| `variant` | `default`, `vertically-stacked`, `horizontally-stacked`, `horizontally-stretched`, `mini` | - |

`stepperVariants`:

| Axis | Values | Default |
| --- | --- | --- |
| `type` | `segment`, `stack-top`, `stack-bottom` | `segment` |
| `divider` | `start`, `end` | `start` |

- `variant` `default` puts a minus and a plus button after the value; `vertically-stacked` stacks plus over minus after it; `horizontally-stacked` puts minus and plus after it, divided; `horizontally-stretched` puts minus before and plus after; `mini` is a 128px field with a button on each side.
- Every variant but `mini` is as wide as its container. `mini` is 128px wide; widen it with `className`.
- `status` is `default` or `success`. An invalid field shows as invalid whatever `status` says.
- The value is centred. The size is `Input`'s `md`: 36px high, 16px text below `md` breakpoint and 14px from it up.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | None: the box and the step buttons have no hover style | Pressing a button holds and repeats the step (Base UI). |
| Keyboard focus | Real focus; nothing to set | A `ring` border and a soft halo round the box, as on `Input`. |
| Disabled | `disabled` | Half opacity once on the whole field, a not-allowed cursor; the input and both buttons are disabled. |
| At a limit | `min` or `max`, and a value that reaches it | The button that would pass the limit is disabled and its icon dims to half. |
| Error | `invalid`, or `aria-invalid`, or Base UI's own validation (`required`, `min`, `max`) | The border and the label turn `destructive`, and the input gets `aria-invalid`. There is no `error` prop: show your own message and link it with `aria-describedby`. |
| Success | `status="success"` | The border and label take the success colour. Not shown while invalid. |
| Read-only | `readOnly` | Passed to Base UI, which stops the user changing the value. The file draws nothing extra for it. |
| Loading | None: InputNumber has no loading state | Set `disabled` while the value is being saved, and show your own text. |

## Accessibility

- The `<input>` is a text input with `inputmode="numeric"`, not `type="number"`, so its role is textbox.
- `label` renders a `<label>` tied to the input. With no `label`, pass `aria-label` or `aria-labelledby`. `aria-describedby` is kept on the input.
- The step buttons are out of the tab order (`tabindex="-1"`): the keyboard steps with ArrowUp and ArrowDown, Shift for the large step, Alt for the small one, Home and End for the limits.
- The buttons are named "Increase" and "Decrease", or the Arabic names under an Arabic `lang`. Pass `incrementLabel` and `decrementLabel` to say what changes, for example "Add one ticket".
- An invalid field has `aria-invalid`; a custom token such as `grammar` is kept. Never express an error by colour only.

## Right to left

- Everything uses logical properties and DOM order, so under the page's `dir="rtl"` the buttons and their dividers swap sides by themselves. In `vertically-stacked`, plus stays over minus.
- The value has `dir="auto"`, so a minus sign stays before the digits in RTL.
- Digits are Western in every language. A value typed in Arabic-Indic digits is read as the same number.
- Set `lang="ar"` on the page for the Arabic button names; the file picks them with a CSS `:lang(ar)` rule.

## Common mistakes

- Do not pass `className` expecting it on the `<input>`: it goes on the field group. The `ref` goes to the `<input>`.
- Do not read the value from the input's text: use `onValueChange`, which gives a number or `null`, and handle `null` when the field is empty.
- Do not leave out `min` for a count that cannot go below zero: without it the minus button never disables.
- Do not look for an `error` or `description` prop: they do not exist. Put your own text under the field.
- Do not expect `placeholder` to work as the label: give the field a `label` or `aria-label`.

## Example

```tsx
import { useState } from "react"
import { InputNumber } from "@/components/ui/input-number"

export function TicketCount() {
  const [count, setCount] = useState<number | null>(2)

  return (
    <div className="flex max-w-xs flex-col gap-1">
      <InputNumber
        label="Tickets"
        name="tickets"
        variant="horizontally-stretched"
        min={1}
        max={10}
        value={count}
        onValueChange={setCount}
        incrementLabel="Add one ticket"
        decrementLabel="Remove one ticket"
        invalid={count === null}
        aria-describedby="ticket-help"
      />
      <p id="ticket-help" className="text-xs text-muted-foreground">
        {count === null ? "Enter a number from 1 to 10." : "Up to 10 per order."}
      </p>
    </div>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: "Input Number" (100 variants) and its internal "Input
Number Button".

Built on Base UI's Field and NumberField, which own the behaviour: parsing
and formatting, `min` / `max` / `step`, ArrowUp / ArrowDown (Shift and Alt
for the large and small steps), Home / End, press-and-hold on the buttons,
disabling a button at its limit, and the hidden input that submits the
value. Field links the label and carries the invalid and disabled states.
This file owns the look.

Figma axis → code:
 - `Variant` → `variant`: `default`, `vertically-stacked`,
   `horizontally-stacked`, `horizontally-stretched` and `mini`.
 - `State`, as on Input:
    - Default → nothing.
    - Focus → real focus.
    - Success → `status="success"`.
    - Destructive → `invalid`, `aria-invalid`, or Base UI's validation.
    - Disabled → `disabled`.
 - `Filled` → not a prop: it is the difference between a placeholder and a
   value. In Figma's `Filled=No`, the field is at its minimum, so its
   decrement button is disabled; Base UI does that from `min`.
 - `Direction` → the page's `dir`. Every row is laid out in DOM order with
   logical properties, so the buttons and their dividers mirror in RTL.
 - `With Label` → `label`.

The box is Input's: `inputBoxVariants` at `md`, so the height, border,
fill, shadow, focus ring and the Success and Destructive colours are the
same classes, keyed off the same `group/input` root.
```
