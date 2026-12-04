# OTP Input

A one-time code field on input-otp, with a slot per character in groups, separators or spaced slots. SMS autofill, paste, an invalid state through aria-invalid, Western digits in every language, mirrored for RTL.

## Install

```bash
npx @smicolon/fasla-ui@latest add input-otp
```

- Packages it needs: `input-otp`.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/input-otp.tsx`.

## Import and parts

Import from `@/components/ui/input-otp`: `InputOTP`, `InputOTPGroup`, `InputOTPSlot`, `InputOTPSeparator`.

- `InputOTP` is the field: one real `<input>` with the slots drawn over it. Nest `InputOTP` > `InputOTPGroup` > `InputOTPSlot` (one per character, each with `index` from 0). `InputOTPSeparator` goes between groups.
- `maxLength` is required on `InputOTP` and must equal the number of `InputOTPSlot`s.
- The `Type`s of the design are compositions, not props: two groups of three slots with a separator (Simple), one group of six (digits only), three groups of two with separators, or six groups of one slot for a gap between every box.
- `InputOTPSeparator` draws a short line by default; pass children to draw something else in its 24px box. It is decorative.
- `className` goes on the hidden `<input>`; `containerClassName` goes on the row that holds the groups. The `ref` is the input's.

## Props

### `InputOTPProps`

Also takes every prop of `Omit<OTPInputProps, "value" \| "defaultValue" \| "onChange" \| "pattern">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `value` | `string` | no | The code, for a controlled field. |
| `defaultValue` | `string` | no | The code the field starts with, for an uncontrolled field. |
| `onChange` | `(value: string) => void` | no | Called with the new code on every change. Arabic-Indic digits arrive as Western digits. |
| `pattern` | `string` | no | A regular expression every character must match, such as input-otp's `REGEXP_ONLY_DIGITS`. A typed or pasted value that fails it is ignored. Arabic-Indic digits are read as Western digits before the test. |
| `containerClassName` | `string` | no | Classes for the row that holds the groups and separators. |
| `className` | `string` | no | Classes for the hidden `<input>`. |

Props the script cannot list (they come from the library underneath):

- `maxLength` (number, required): the number of characters in the code.
- `onComplete` (function): called once when the last slot fills.
- `inputMode` (string): defaults to `numeric`, so phones show the number pad. The input also has `autocomplete="one-time-code"` so the SMS code can be filled in.
- `pasteTransformer` (`(pasted: string) => string`): clean pasted text before it is used, for example to remove spaces and dashes.
- `textAlign` (`left`, `center`, `right`), `pushPasswordManagerStrategy` (`increase-width` or `none`) and `noScriptCSSFallback`: other input-otp options.
- `pattern`: a regular expression string every character must match, for example input-otp's `REGEXP_ONLY_DIGITS`, imported from `input-otp`. A typed or pasted value that fails it is ignored.

## Variants and sizes

- There are no variants and no sizes: every slot is 36 by 36px.
- The type is chosen only by how you nest the groups and separators; the space between groups is always 8px.
- Value: `defaultValue` (uncontrolled), or `value` with `onChange` (controlled), both strings. `onChange` gets the whole code on every change.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | None: the slots have no hover look | Nothing to set. |
| Keyboard focus (Active slot) | Real focus; nothing to set | The slot that takes the next character shows an `ring` border and a 3px `ring/50` halo, as `Input` does. In forced-colors mode a 2px system outline is drawn. |
| Disabled | `disabled` on `InputOTP` | The whole field is dimmed to half opacity, with a not-allowed cursor. |
| Error / invalid | `aria-invalid` on `InputOTP`, or on one `InputOTPSlot` | Every slot's border turns `destructive` and the focus halo turns `destructive`. The input also gets `aria-invalid`. `aria-invalid="false"` is valid. |
| Filled | `value` or `defaultValue` | Each character shows in its slot. |
| Loading | None: the field has no loading state | Set `disabled` while the code is checked, and say so in text next to it. |

## Accessibility

- There is one text field for the whole code. The slots and the separator are `aria-hidden`, so the code is read once, by the input.
- The component has no label of its own: label the input yourself. Pass `aria-label` on `InputOTP` (for example `aria-label="One-time code"`), or put a visible label and `aria-labelledby` or an `id` with `htmlFor`.
- `aria-invalid` goes to the input, so a screen reader hears that the field is invalid. Show the reason as text near the field as well; colour alone is not enough.
- The browser's autofill of a one-time code works because the input has `autocomplete="one-time-code"`.

## Right to left

- Slots use logical borders and corners, so on an `rtl` page the first slot is on the right and the group's rounded ends swap by themselves.
- In a right-to-left field the left and right arrow keys are handled by the component so they move the caret the way they point in every browser.
- Digits typed or pasted as Arabic-Indic (٠١٢…) or Extended Arabic-Indic are stored as Western digits, so `onChange` and `pattern` always see `0-9`.

## Common mistakes

- Do not set `maxLength` to a different number than the count of `InputOTPSlot`s: extra slots stay empty, or typed characters have no slot.
- Do not number the slots wrongly. Each `InputOTPSlot` needs its own `index`, from 0 up to `maxLength - 1`, with no repeats.
- Do not give the field no name: it has no visible label, so pass `aria-label`.
- Do not read the slots' text for tests or logic. Read the `<input>`'s value or `onChange`.
- Do not pass `value` without `onChange`: the code cannot change.

## Example

```tsx
import { useState } from "react"
import { REGEXP_ONLY_DIGITS } from "input-otp"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"

export function CodeField() {
  const [code, setCode] = useState("")
  const invalid = code.length === 6 && code !== "123456"

  return (
    <InputOTP
      maxLength={6}
      pattern={REGEXP_ONLY_DIGITS}
      value={code}
      onChange={setCode}
      aria-label="One-time code"
      aria-invalid={invalid}
    >
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: OTP Input, 8 variants, and its slot, Otp Input Item,
5 states.

Built on input-otp, as shadcn's Input OTP is. One real `<input>` lies over
the slots and owns the behaviour: typing, pasting, deleting, the one-time
code autofill (`autocomplete="one-time-code"`), the numeric keyboard and
form submission. The slots only draw what it holds. This file owns the
look, with shadcn's four parts: `InputOTP`, `InputOTPGroup`,
`InputOTPSlot` and `InputOTPSeparator`.

Figma axis → code:
 - `Type` → how the parts are composed, never a prop:
    - Simple: two groups of three slots, a separator between.
    - Digits only: one group of six slots.
    - With Separator: three groups of two slots, separators between.
    - With Spacing: six groups of one slot, so every slot has its own
      border and corners.
   Every type is 8px between its groups and separators.
 - `Direction` → the page's `dir`, never a prop. In Arabic the first slot
   is on the right, and the arrow keys move the way they point.
 - Otp Input Item `State`:
    - Default → nothing.
    - Active → the slot the next character goes into, while the field has
      focus.
    - Destructive Default / Destructive Active → `aria-invalid` on
      `InputOTP`, as on Input.
    - Disabled → `disabled` on `InputOTP`: the whole field at 50%.
```
