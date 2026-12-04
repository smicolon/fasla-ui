# Radio

An accessible radio for choosing one option from a set, with a plain and a bordered layout variant.

## Install

```bash
npx @smicolon/fasla-ui@latest add radio
```

- Packages it needs: `class-variance-authority`.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/radio.tsx`.

## Import and parts

Import from `@/components/ui/radio`: `Radio`, `radioVariants`.

- `Radio` is the only part: import `{ Radio }` from `@/components/ui/radio`. One `Radio` is one option: a `<label>` that holds a real `<input type="radio">` (hidden visually), the drawn circle and the optional text.
- There is no group part. Make a group by giving every `Radio` the same `name`; the browser lets one be selected at a time. Wrap the group in a `<fieldset>` with a `<legend>` to name it.
- `ref` goes to the `<input>`. Every prop that is not listed in the props table (`checked`, `defaultChecked`, `onChange`, `name`, `value`, `required`, `disabled`, `id`, `aria-label`) goes to the `<input>`. `className` goes on the outer `<label>`.
- `radioVariants` is also exported.

## Props

### `RadioProps`

Also takes every prop of `Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" \| "size">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `variant` | `"default" \| "layout"` | no | Visual treatment. `layout` wraps the control and text in a bordered card. Declared here rather than inherited from `VariantProps`, which widens every variant with `\| null` and shows a meaningless third option in Storybook. |
| `label` | `string` | no | Label text. Without it (or `description`) pass `aria-label` for an accessible name. |
| `description` | `string` | no | Secondary line below the label |
| `size` | `"sm" \| "md" \| "lg"` | no | Size variant |

## Variants and sizes

| Axis | Values | Default |
| --- | --- | --- |
| `variant` | `default`, `layout` | `default` |

- `variant` `default` is the circle and its text with no frame; `layout` puts them in a bordered card (1px border, 8px padding) that fills on hover and rings on focus. Default is `default`.
- `size` `sm`, `md`, `lg` draw a 16, 20 and 24px circle with an 8, 12 and 16px dot. Default is `md`. There is no fallback for an unknown size: pass only these three.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | Real pointer hover; nothing to set | `default` shows a soft round halo behind the circle; `layout` fills the whole card. |
| Keyboard focus | Real keyboard focus; nothing to set | A ring round the circle (`default`) or round the card (`layout`). |
| Selected | `checked` with `onChange`, or `defaultChecked` | The dot scales in, in the `primary` colour. |
| Disabled | `disabled` | The whole component, text included, is half opacity and ignores the pointer. |
| Error | None: Radio has no error state | Say what is wrong in text near the group. |
| Loading | None: Radio has no loading state | Disable the group with `disabled` while a change is saving. |

## Accessibility

- The control is a native radio, so Tab reaches the group and the arrow keys move between radios that share a `name`. The circle and dot are `aria-hidden`.
- Clicking the label text selects the radio.
- The `<label>` wraps the `label` and the `description`, so the accessible name is both texts together. The `description` is also linked with `aria-describedby`; a caller's `aria-describedby` is kept alongside it.
- With no `label` and no `description`, pass `aria-label`. The radio does not name the group: use a `<fieldset>` and `<legend>`, or `role="radiogroup"` with a name.

## Right to left

- The circle, the halo and the focus ring are placed with `start-` classes, and the text follows the circle, so under `dir="rtl"` the circle sits at the right by itself.
- The row height follows the type ramp's line height, so Arabic text in Cairo stays centred on the circle. Do not add `rtl:` classes.
- The halo is centred with `left-1/2` and `-translate-x-1/2`, which is symmetric, so it does not move in either direction.

## Common mistakes

- Do not forget `name`: radios without a shared `name` do not deselect each other.
- Do not use `Radio` for a yes or no choice that is a setting: use `Switch` or `Checkbox`.
- Do not leave the group unnamed: wrap it in a `<fieldset>` with a `<legend>`.
- Do not pass `variant="layout"` and then style the border yourself: the card is already drawn.
- Do not pass `className` expecting it to reach the `<input>`: it goes on the outer `<label>`.

## Example

```tsx
import { useState } from "react"
import { Radio } from "@/components/ui/radio"

export function DeliveryChoice() {
  const [value, setValue] = useState("standard")

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-2 text-sm font-medium">Delivery</legend>
      <Radio
        variant="layout"
        name="delivery"
        value="standard"
        label="Standard"
        description="Arrives in 3 to 5 days"
        checked={value === "standard"}
        onChange={(event) => setValue(event.target.value)}
      />
      <Radio
        variant="layout"
        name="delivery"
        value="express"
        label="Express"
        description="Arrives the next day"
        checked={value === "express"}
        onChange={(event) => setValue(event.target.value)}
      />
    </fieldset>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
The height of one line of label text, in whichever script is rendering.

The type ramp publishes `--leading-sm` as a *unitless ratio* (`calc(20 / 14)`),
not a length, so the line box is ratio × font-size. Writing it this way makes
the control direction-aware for free: under `[dir="rtl"]` the ramp re-points
`--leading-sm` at Cairo's 24px leading and the control re-centres itself with
no RTL-specific class. The fallback, English's 20 / 14, is for a project that
does not load the Fasla preset, where `--leading-sm` does not exist.

The label deliberately has no fixed height. Figma pins its label boxes to
16/20/24px, which is a defect there — at `sm` a 16px box holds 20px English
and 24px Arabic text — and it must not be mirrored here. The ramp sets the
leading; nothing else does.
```
