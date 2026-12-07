# Checkbox

An accessible checkbox for binary selections with controlled state.

## Install

```bash
npx @smicolon/fasla-ui@latest add checkbox
```

- Packages it needs: `class-variance-authority`, `lucide-react`.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/checkbox.tsx`.

## Import and parts

Import from `@/components/ui/checkbox`: `Checkbox`, `checkboxVariants`.

- `Checkbox` is the only part: import `{ Checkbox }` from `@/components/ui/checkbox`. It renders a `<label>` that holds a real `<input type="checkbox">` (hidden visually), the drawn box, and the optional text.
- `ref` goes to the `<input>`. Every prop that is not listed in the props table (`checked`, `defaultChecked`, `onChange`, `name`, `value`, `required`, `disabled`, `id`) goes to the `<input>`. `className` goes on the outer `<label>`.
- `checkboxVariants` is also exported, for a project that needs the root's classes on another element.

## Props

### `CheckboxProps`

Also takes every prop of `Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" \| "size">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `variant` | `"default" \| "layout"` | no | Visual treatment. `layout` wraps the box and text in a bordered card. Declared here rather than inherited from `VariantProps`, which widens every variant with `\| null` and shows a meaningless third option in Storybook. |
| `size` | `"sm" \| "md" \| "lg"` | no | Size variant |
| `label` | `string` | no | Label text. Without it (or `description`) pass `aria-label` for an accessible name. |
| `description` | `string` | no | Secondary line below the label |
| `indeterminate` | `boolean` | no | Shows the "some, not all" dash — for a parent of a partly selected list. Sets the input's `indeterminate` property, so assistive technology hears "mixed". A click clears it, as the browser does natively; keep the prop in step from your own state. |

## Variants and sizes

| Axis | Values | Default |
| --- | --- | --- |
| `variant` | `default`, `layout` | `default` |

- `variant` `default` is the box and its text with no frame; `layout` puts them in a bordered card (1px border, 8px padding) that fills on hover, so the whole card is the target. Default is `default`.
- `size` `sm`, `md`, `lg` draw a 16, 20 and 24px box. Default is `md`. An unknown size falls back to `md`.
- `indeterminate` is a prop, not a variant. It shows a dash in a filled box. It wins over `checked`: a box that is both shows the dash, not the tick.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | Real pointer hover; nothing to set | `default` shows a soft round-cornered halo behind the box; `layout` fills the whole card. |
| Keyboard focus | Real keyboard focus; nothing to set | A ring round the box with a 2px gap (`default`), or round the card (`layout`). |
| Checked | `checked` with `onChange`, or `defaultChecked` | The box fills with the `primary` colour and shows a tick. |
| Indeterminate | `indeterminate` | The box fills and shows a dash. A click clears it in the browser; keep the prop in step from your own state. |
| Disabled | `disabled` | The whole component, text included, is half opacity and ignores the pointer. |
| Error | None: Checkbox has no error state | Say what is wrong in text next to it, and link that text with `aria-describedby`. |
| Loading | None: Checkbox has no loading state | Disable it with `disabled` while a change is saving. |

## Accessibility

- The control is a native checkbox, so Space toggles it, Tab reaches it and a screen reader says checked, not checked or mixed. The box and tick are `aria-hidden`.
- With a `label`, the name is the label text alone, not the label and description together. The `description` is then read as the description. With no `label`, a `description` alone is the name.
- With no `label` and no `description`, pass `aria-label` or `aria-labelledby`; otherwise the box has no name. A caller's `aria-label`, `aria-labelledby` and `aria-describedby` are kept, and `aria-describedby` ids are added to the description's id.
- `indeterminate` sets the input's DOM property, so assistive technology hears mixed. Before the page's script runs, the dash is drawn from a `data-indeterminate` attribute.
- Clicking the label text toggles the box. Pass your own `id` to tie it to a `<form>` label elsewhere.

## Right to left

- The box, the halo and the focus ring are placed with `start-` classes, and the text follows the box, so under `dir="rtl"` the box sits at the right and the text at its left by itself.
- The tick and the dash do not mirror: they have no direction.
- The row height follows the type ramp's line height, so Arabic text in Cairo stays centred on the box with no extra class. Do not add `rtl:` classes.

## Common mistakes

- Do not build your own box next to a native `<input type="checkbox">`. Use `Checkbox` with `label`.
- Do not leave out the name: with no `label`, `description`, `aria-label` or `aria-labelledby` the box is unnamed. Add one.
- Do not set `indeterminate` and expect the user's click to keep it: a click clears it. Compute it from your list of selected items on every render.
- Do not pass `type` or a number for `size`: `type` is removed and `size` is `sm`, `md` or `lg`.
- Do not pass `className` expecting it to reach the `<input>`: it goes on the outer `<label>`.

## Example

```tsx
import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"

const options = ["Alex Doe", "Sam Roe"]

export function InviteList() {
  const [selected, setSelected] = useState<string[]>(["Alex Doe"])
  const all = selected.length === options.length

  return (
    <div className="flex flex-col gap-3">
      <Checkbox
        label="Select all"
        checked={all}
        indeterminate={selected.length > 0 && !all}
        onChange={() => setSelected(all ? [] : options)}
      />
      {options.map((name) => (
        <Checkbox
          key={name}
          label={name}
          description={`${name.toLowerCase().replace(" ", ".")}@example.com`}
          checked={selected.includes(name)}
          onChange={(event) =>
            setSelected((list) =>
              event.target.checked ? [...list, name] : list.filter((n) => n !== name)
            )
          }
        />
      ))}
    </div>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Root layout. Figma's two Types:
 - `default`: box, then label, no frame.
 - `layout`: the same row inside a bordered card — 1px `border`, 8px
   padding, 6px radius (`rounded-md`). The whole card is the target, so
   hover fills it, as Radio's Layout card does.

`group/checkbox` is a *named* group so the `:has()` lookups below can never
be answered by an unrelated input in some outer `.group`.

Disabled dims the whole component, like Radio and Switch. Figma dims the box
and label but not the description or the card border; with the description
already muted the difference is slight, and one disabled treatment across
the selection controls is worth more.
```
