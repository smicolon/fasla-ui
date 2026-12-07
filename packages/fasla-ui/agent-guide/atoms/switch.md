# Switch

An accessible switch for on-off settings: solid and outline styles in three sizes, with the track before or after its label.

## Install

```bash
npx @smicolon/fasla-ui@latest add switch
```

- Packages it needs: `class-variance-authority`.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/switch.tsx`.

## Import and parts

Import from `@/components/ui/switch`: `Switch`, `switchVariants`.

- `Switch` is the only part: import `{ Switch }` from `@/components/ui/switch`. It renders a `<label>` that holds a real `<input type="checkbox" role="switch">` (hidden visually), the drawn track and thumb, and the optional text.
- `ref` goes to the `<input>`. Every prop that is not listed in the props table (`checked`, `defaultChecked`, `onChange`, `name`, `disabled`, `id`) goes to the `<input>`. `className` goes on the outer `<label>`.
- `switchVariants` is also exported.

## Props

### `SwitchProps`

Also takes every prop of `Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" \| "size">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `variant` | `"solid" \| "outline"` | no | Visual treatment: a filled track, or an outlined one. Declared here rather than inherited from `VariantProps`, which widens every variant with `\| null` and shows a meaningless third option in Storybook. |
| `layout` | `"control-first" \| "label-first"` | no | Track before the label, or label first with the track at the end. |
| `size` | `"sm" \| "md" \| "lg"` | no | Size variant |
| `label` | `string` | no | Label text. Without it (or `description`) pass `aria-label` for an accessible name. |
| `description` | `string` | no | Secondary line below the label |

## Variants and sizes

| Axis | Values | Default |
| --- | --- | --- |
| `layout` | `control-first`, `label-first` | `control-first` |

- `variant` `solid` (default) has a track that goes from the `input` colour to `primary` when on, with a small shadow; `outline` has a `background` track with a 1px outline that goes to `primary` when on. An unknown value falls back to `solid`.
- `layout` `control-first` (default) puts the track first, then the text; the description lines up under the label. `label-first` puts the text at the start and the track at the end, and the switch fills the width of its container: use it for a settings row.
- `size` `sm`, `md`, `lg` draw a 32 x 18, 40 x 20 and 48 x 24px track. Default is `md`. An unknown size falls back to `md`.
- The three props combine freely.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | None: Switch has no hover style | Only the pointer cursor shows. |
| Keyboard focus | Real keyboard focus; nothing to set | A ring-coloured outline and a soft halo round the track. |
| On / off | `checked` with `onChange`, or `defaultChecked` | The thumb slides to the end of the track and the track takes the `primary` colour (solid) or outline colour (outline). Under reduced motion it does not animate. |
| Disabled | `disabled` | The whole component, text included, is half opacity and ignores the pointer. |
| Error | None: Switch has no error state | A switch has no wrong value; show a message beside it if saving failed. |
| Loading | None: Switch has no loading state | Disable it with `disabled` while the change is saving. |

## Accessibility

- The control is a native checkbox with `role="switch"`, so a screen reader says on or off. Space toggles it and Tab reaches it. The track and thumb are `aria-hidden`.
- With a `label`, the name is the label text alone. The `description` is read as the description. With no `label`, a `description` alone is the name.
- With no `label` and no `description`, pass `aria-label` or `aria-labelledby`; otherwise the switch has no name. A caller's `aria-label`, `aria-labelledby` and `aria-describedby` are kept.
- Clicking the text toggles the switch.

## Right to left

- The thumb moves with `inset-inline-start`, so under `dir="rtl"` it starts at the right and travels to the left by itself.
- `control-first` puts the track at the start of the line and `label-first` at the end, in either direction. Do not add `rtl:` classes.
- The label's height follows the type ramp's line height, so Arabic text in Cairo stays centred on the track.

## Common mistakes

- Do not use a `Switch` for a choice that needs a Save button to take effect: use `Checkbox`. A switch applies at once.
- Do not leave out the name: with no `label`, `description`, `aria-label` or `aria-labelledby` the switch is unnamed.
- Do not use `label-first` in a narrow inline row: it fills its container's width. Wrap it in a box of the width you want.
- Do not put long text in `label`: it is one line of 14px text. Put the rest in `description`.
- Do not pass `className` expecting it to reach the `<input>`: it goes on the outer `<label>`.

## Example

```tsx
import { useState } from "react"
import { Switch } from "@/components/ui/switch"

export function NotificationRow() {
  const [on, setOn] = useState(true)

  return (
    <div className="w-full max-w-sm">
      <Switch
        layout="label-first"
        label="Email updates"
        description="Sent to name@example.com"
        checked={on}
        onChange={(event) => setOn(event.target.checked)}
      />
    </div>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Root layout. Figma's two Types:
 - `control-first` (the default): track, then label. The description sits
   under the label, so it is indented by the track width plus the 8px gap,
   exactly as Figma's 40/48/56px indent.
 - `label-first`: label at the start, track pushed to the end — a settings
   row. It fills its container; the description stays under the label.

`group/switch` is a *named* group so the `:has(:checked)` lookups below can
never be answered by an unrelated checkbox in some outer `.group`.

Disabled dims the whole component, label and description included — Figma
puts 50% opacity on the variant root, not on the track.
```
