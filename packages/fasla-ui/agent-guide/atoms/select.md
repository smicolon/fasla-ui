# Select

A select field on Base UI: single or multiple choice, chosen values as badges or text, a label, helper labels and a prefix icon, four sizes and two radii, mirrored for RTL.

## Install

```bash
npx @smicolon/fasla-ui@latest add select
```

- Packages it needs: `@base-ui/react`, `class-variance-authority`, `lucide-react`.
- Other Fasla UI components it needs (installed with it): `badge`.
- Installs to: `components/ui/select.tsx`.

## Import and parts

Import from `@/components/ui/select`: `Select`, `SelectItem`, `selectTriggerVariants`, `selectFieldClasses`.

- `Select` is the whole field: label row, the trigger box with its value and chevron, the helper row, and the menu. It is built on Base UI's Select and Field.
- Give the options as data: `<Select items={[{ value: "a", label: "Option A" }]} />`. Each item is `{ value, label, disabled? }` (`SelectOption`).
- Or write the rows yourself: `<Select><SelectItem value="a">Option A</SelectItem></Select>`. `SelectItem` can sit inside wrappers; the field finds it. With both `items` and children, the children are drawn and the items supply the labels.
- `SelectItem` takes `value` (required), `label` (the plain text for the trigger, the badges and type-ahead; defaults to the children's text) and `disabled`.
- The menu opens under the trigger at the trigger's width. There is no `SelectTrigger` or `SelectContent` part: the field draws both.
- Also exported for building related fields: `selectTriggerVariants` and `selectFieldClasses`.

## Props

### `SelectProps`

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | no | Field height: 28, 32, 36 or 40px. |
| `radius` | `"standard" \| "rounded"` | no | Corner shape: Figma's 8px `border radius/md`, or a full pill. |
| `label` | `React.ReactNode` | no | The field's label, above it. Without it, pass `aria-label`. |
| `labelEnd` | `React.ReactNode` | no | A short note at the end of the label row — "Optional". Read out with the description. |
| `description` | `React.ReactNode` | no | Helper text at the start of the row under the field. |
| `descriptionEnd` | `React.ReactNode` | no | Helper text at the end of the row under the field. |
| `startIcon` | `React.ReactNode` | no | An icon before the value, usually a lucide icon. Sized with the field. |
| `placeholder` | `React.ReactNode` | no | Shown in the trigger while nothing is chosen. |
| `items` | `readonly SelectOption[]` | no | The options, as data. Pass these, or `SelectItem` children for full control of each row; with both, the children are rendered and the items supply the labels. |
| `children` | `React.ReactNode` | no | - |
| `disabled` | `boolean` | no | Makes the field unusable and dims it to half opacity. |
| `readOnly` | `boolean` | no | Shows the value but stops it changing. |
| `required` | `boolean` | no | The field must have a value before its form submits. |
| `name` | `string` | no | The name the value is submitted under. |
| `form` | `string` | no | The id of a form this field belongs to, when it sits outside it. |
| `id` | `string` | no | The trigger's id, for a `<label htmlFor>` of your own. |
| `open` | `boolean` | no | Controls whether the menu is open. |
| `defaultOpen` | `boolean` | no | Whether the menu starts open. |
| `onOpenChange` | `(open: boolean) => void` | no | Called when the menu opens or closes. |
| `modal` | `boolean` | no | While the menu is open, block the rest of the page: no page scroll and no presses outside. Base UI's default. Pass `false` to keep the page live. |
| `collisionAvoidance` | `React.ComponentPropsWithoutRef<typeof SelectPrimitive.Positioner>["collisionAvoidance"]` | no | How the menu avoids the window edge. By default it flips above the trigger when there is no room below. Pass `{ side: "none" }` to keep it below. |
| `container` | `React.ComponentPropsWithoutRef<typeof SelectPrimitive.Portal>["container"]` | no | Where the menu renders. Default `<body>`. |
| `"aria-label"` | `string` | no | - |
| `"aria-labelledby"` | `string` | no | - |
| `className` | `string` | no | Classes for the whole field group. The `ref` goes to the trigger. |
| `multiple` | `false \| true` | no | Lets the user choose more than one option. |
| `value` | `string \| null \| readonly string[]` | no | The chosen value, when controlled. `null` shows the placeholder. |
| `defaultValue` | `string \| null \| readonly string[]` | no | The value chosen on first render. |
| `onValueChange` | `(value: string \| null) => void \| (value: string[]) => void` | no | Called with the new value. |
| `display` | `never \| SelectDisplay` | no | How the trigger shows the chosen values: as badges (the default) or as one line of text. |

### `SelectItemProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>, "value" \| "className" \| "label">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `value` | `string` | yes | The value this option submits. |
| `label` | `string` | no | The text the trigger, the badges and type-ahead use. Defaults to the children's text; pass it when the children are more than text. |
| `className` | `string` | no | - |

Props the script cannot list (they come from the library underneath):

- `SelectItem` `disabled` (boolean): the row cannot be chosen and is dimmed.
- Props not listed in the props table are not forwarded: `Select` reads only the names it declares, so Base UI props such as `highlightItemOnHover` or `itemToStringLabel` do nothing here.

## Variants and sizes

| Axis | Values | Default |
| --- | --- | --- |
| `size` | `xs`, `sm`, `md`, `lg` | `md` |
| `radius` | `standard`, `rounded` | `standard` |

- `size` `xs`, `sm`, `md`, `lg` give a trigger at least 28, 32, 36 and 40px high. Default is `md`. Wrapped badges grow the box past the minimum.
- The text is 16px below `md` and 14px from `md` up, as on `Input`, so a Select and an Input of the same size line up.
- `radius` `standard` is the theme's medium radius; `rounded` is a pill. The badges of a multiple select take the same radius.
- `multiple` turns the value into an array. `display="badges"` (default) shows one badge per chosen value; `display="text"` shows one line of labels joined with a comma. `display` only exists when `multiple` is set.
- Single: `value` and `defaultValue` are a string or `null`; `onValueChange` receives a string or `null`. Multiple: all three are string arrays.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | Real pointer hover on the trigger; nothing to set | The trigger has no hover style. A menu row highlights under the pointer or the arrow keys in `accent`. |
| Keyboard focus | Real focus; nothing to set | A `ring` border and a soft halo round the trigger, in place of the shadow. In forced colours a 2px outline is drawn instead. |
| Open | `open`, `defaultOpen` and `onOpenChange`, or press the trigger | The menu fades in under the trigger, and the trigger keeps the focus look while it is open. A mouse press that opens and closes it leaves no ring. |
| Disabled | `disabled` | Half opacity on the whole field and a not-allowed cursor. The trigger cannot open. |
| Read-only | `readOnly` | The value is shown but cannot change. Badges lose their remove mark. The field is not dimmed. |
| Selected option | `value` or `defaultValue`, or choose a row | A check at the end of the row. Its slot is on every row, so the text never moves. In a multiple select the menu stays open after a choice. |
| Disabled option | `disabled` on the item | Half opacity, and the row takes no presses. |
| Error | None: Select has no `invalid` prop and no error colour | Say what is wrong in `description`, and mark the field `required` so the form blocks an empty submit. |
| Loading | None: Select has no loading state | Disable the field and put the text "Loading…" in `placeholder` while the options load. |

## Accessibility

- The trigger is a button with the combobox role, and the menu is a listbox. Base UI owns opening on click and the arrow keys, moving the highlight, type-ahead, Escape, and returning focus to the trigger.
- `label` is not a native `<label>`, so pressing it moves focus to the trigger without opening the menu. Base UI links it to the trigger by `aria-labelledby`.
- With no `label`, pass `aria-label` or `aria-labelledby`. A passed `aria-label` keeps the label's link when both exist.
- `labelEnd`, `description` and `descriptionEnd` are linked to the trigger as its description.
- The start icon is hidden from assistive technology, so it cannot carry meaning on its own.
- The badges' remove mark is for the pointer only and is hidden from assistive technology. From the keyboard, a user removes a value by unchoosing it in the menu.

## Right to left

- The field reads the direction and language of the nearest `dir` and `lang` above the trigger and hands them to the menu, which is portalled to `<body>`. An Arabic page gets a right-to-left menu in its font, with the check at the row's end.
- It follows a later change of `dir`, `lang`, `class` or `style` on an ancestor, even while the menu is open.
- The chevron points down in both directions; only its side swaps. The start icon, `labelEnd` and `descriptionEnd` swap sides by themselves.
- With `display="text"`, values are joined with the Arabic comma on an Arabic page, and with a normal comma otherwise.
- Set `dir` and `lang` on a wrapper above the Select, not on the Select itself: the direction is read from the trigger's ancestors.

## Common mistakes

- Do not look for `SelectTrigger`, `SelectContent` or `SelectValue`: they do not exist. Pass `items`, or `SelectItem` children, to `Select`.
- Do not give two options the same `value`: the value is what the trigger, the badges and the form identify an option by.
- Do not switch `multiple` on a mounted field and keep the old value: a multiple select needs an array, a single one a string or `null`.
- Do not pass `className` expecting it on the trigger: it goes on the whole field group. The `ref` goes to the trigger button.
- Do not leave out the label: with no `label` and no `aria-label` the trigger has no name.

## Example

```tsx
import { useState } from "react"
import { GlobeIcon } from "lucide-react"
import { Select, SelectItem } from "@/components/ui/select"

export function RegionFields() {
  const [region, setRegion] = useState<string | null>("north")

  return (
    <div className="flex max-w-sm flex-col gap-4">
      <Select
        label="Region"
        labelEnd="Required"
        name="region"
        startIcon={<GlobeIcon />}
        placeholder="Choose a region"
        description="You can change this later."
        value={region}
        onValueChange={setRegion}
        items={[
          { value: "north", label: "North" },
          { value: "south", label: "South" },
          { value: "east", label: "East", disabled: true },
        ]}
      />
      <Select
        label="Topics"
        multiple
        defaultValue={["news"]}
        placeholder="Choose topics"
      >
        <SelectItem value="news">News</SelectItem>
        <SelectItem value="tips">Tips</SelectItem>
        <SelectItem value="events">Events</SelectItem>
      </Select>
    </div>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: "Select Input" (192 variants), "Select Item",
"Select Menu" and the open preview.

Built on Base UI's Select and Field. Base UI owns the behaviour: the
combobox and listbox roles, opening on click and on the arrow keys,
highlighting by pointer and keyboard, type-ahead, Escape, returning focus
to the trigger, the hidden input that submits the value, and placing the
menu against the trigger. This file owns the look, the field parts shared
with Input, and the badges of a multiple select.

Figma axis → code:
 - `Size` (xs / sm / md / lg) → `size`. Figma's default is xs; code's is md,
   as for every atom.
 - `Radius` (Standard / Rounded) → `radius`.
 - `State`:
    - Default → nothing.
    - Focus → real keyboard focus, and the whole time the menu is open (the
      open preview draws the trigger in Focus).
    - Disabled → `disabled`.
 - `Filled` → not a prop: it is the difference between the placeholder and
   a value.
 - `Multi Select` → `multiple`. `Show Badges` / `Show Text` →
   `display="badges"` (the default) or `display="text"`.
 - `Direction` → the page's `dir`. It is read from the trigger and handed to
   Base UI, so the menu, the chevron and the check all mirror.
 - The booleans → optional props, named as on Input: `- Label` → `label`,
   `- Top Right label` → `labelEnd`, `- Bottom Left / Right label` →
   `description` / `descriptionEnd`, `Prefix Icon` → `startIcon`.

Select Item: `Hover` is Base UI's highlight — the pointer or the arrow keys
— and `Selected` is the check at the end of the row. The two are separate,
so a selected item that is not highlighted shows only the check.
```
