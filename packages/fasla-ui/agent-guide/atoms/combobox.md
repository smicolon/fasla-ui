# Combobox

A searchable combobox with single or multiple selection.

## Install

```bash
npx @smicolon/fasla-ui@latest add combobox
```

- Packages it needs: `lucide-react`.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/combobox.tsx`.

## Import and parts

Import from `@/components/ui/combobox`: `Combobox`.

- `Combobox` is one self-contained component with no sub-parts: `<Combobox options={[...]} value={value} onChange={setValue} />`. It is hand-built and does not use Base UI.
- Each option is `{ value, label, disabled? }` (`ComboboxOption`).
- It draws a text input with a chevron button, a list under it, and, for `multiple`, removable tags under the field while the list is closed.

## Props

### `ComboboxProps`

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `options` | `ComboboxOption[]` | yes | Available options |
| `value` | `string \| string[]` | no | Currently selected value(s) |
| `onChange` | `(value: string \| string[]) => void` | no | Called when selection changes |
| `placeholder` | `string` | no | Placeholder text |
| `searchPlaceholder` | `string` | no | Search placeholder |
| `multiple` | `boolean` | no | Allow multiple selections |
| `creatable` | `boolean` | no | Allow creating new options |
| `onCreate` | `(value: string) => void` | no | Called when a new option is created |
| `emptyText` | `string` | no | Text shown when no options match |
| `createText` | `string` | no | Text for create option |
| `disabled` | `boolean` | no | Disabled state |
| `className` | `string` | no | Custom class name |
| `loading` | `boolean` | no | Loading state |
| `loadingText` | `string` | no | Text shown while loading |
| `openLabel` | `string` | no | Accessible name of the toggle button while the list is closed |
| `closeLabel` | `string` | no | Accessible name of the toggle button while the list is open |
| `removeLabel` | `(label: string) => string` | no | Accessible name of a selected chip’s remove button, given the option label |

## Variants and sizes

- There are no `size`, `radius` or `variant` props: the box is 36px high at the smallest and uses the theme's medium radius.
- `multiple` switches between one value and many. Single: `value` is a string and `onChange` gets a string. Multiple: `value` is an array and `onChange` gets an array. The type of `onChange` is `string | string[]` in both cases, so narrow it in your handler.
- An empty string or an empty array means nothing is chosen.
- The field is controlled: it keeps no chosen value itself. Without `value` and `onChange`, choosing does nothing visible.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | Real pointer hover on the chevron button | The chevron darkens from `muted-foreground` to `foreground`. Options have no hover style; the highlighted option follows the arrow keys only. |
| Keyboard focus | Real focus; nothing to set | A 1px `ring` outline round the whole box while the input has focus. |
| Open | Focus the input, type, press the chevron, or press ArrowDown, Enter or Space on the closed input | A list opens under the field and the chevron turns upside down. Open state is internal: there is no `open` prop. |
| Highlighted option | ArrowDown and ArrowUp while open | The row takes the `accent` fill. Enter chooses it. |
| Selected option | `value` | A single select shows a check at the end of the row; a multiple one shows a filled box before the text. Both set `aria-selected`. |
| Disabled | `disabled` | Half opacity, a not-allowed cursor, and the input and the chevron button are disabled. |
| Disabled option | `disabled` on the option | Half opacity; pressing it or Enter on it chooses nothing. |
| Loading | `loading`, with `loadingText` | The list shows only the loading text in place of the options. |
| Empty | A search that matches nothing, with `emptyText` | The list shows the empty text. |
| Error | None: Combobox has no error state | Show the message in your own element beside the field. |

## Accessibility

- The input has the combobox role with `aria-expanded` and `aria-haspopup="listbox"`. While open it has `aria-controls` pointing at the list, which has the listbox role; each row has the option role and `aria-selected`.
- The input does not set `aria-activedescendant`: the highlighted row is marked only with a `data-highlighted` attribute and its colour.
- There is no `label`, `aria-label` or `id` prop. The input is named only by its placeholder. Because the file is copied into your project, add an `aria-label` to the `<input>` in the file, or wrap it with your own label.
- The chevron button has a name that changes with state: `openLabel` and `closeLabel`. Each tag's remove button is named by `removeLabel(label)`. Translate all three on a non-English page.
- Keyboard: ArrowDown, Enter or Space opens a closed input; ArrowDown and ArrowUp move the highlight and wrap round; Enter chooses; Escape closes and clears the search. Tab does not close the list; a mouse press outside does.
- The text "N selected" under a multiple list is fixed English and has no prop.

## Right to left

- Spacing uses logical classes (`ms-2` on the chevron button and the check, `me-2` on the multiple box and the create icon), so the chevron, the check and the boxes swap sides under the page's `dir="rtl"`.
- The list is positioned with `absolute` and `w-full`, with no left or right offset, so it lines up with the field in both directions.
- The chevron is symmetrical. The file has no `rtl:` classes and no `dir` handling of its own.
- The list is not portalled: it renders inside the field's wrapper, so a parent with `overflow: hidden` will clip it.

## Common mistakes

- Do not expect `creatable` to add the option for you: it only calls `onCreate(search)`. Add the new option to `options` yourself, and set `value`.
- Do not treat `onChange`'s argument as one type: it is `string | string[]`. Narrow with `multiple` or `Array.isArray`.
- Do not pass a string `value` with `multiple`, or an array without it: pass the shape that matches.
- Do not rely on it for form submission: there is no `name` prop and no hidden input. Read the value from your state.
- Do not leave the English defaults on an Arabic page: pass `placeholder`, `searchPlaceholder`, `emptyText`, `createText`, `loadingText`, `openLabel`, `closeLabel` and `removeLabel`.

## Example

```tsx
import { useState } from "react"
import { Combobox, type ComboboxOption } from "@/components/ui/combobox"

export function SkillPicker() {
  const [options, setOptions] = useState<ComboboxOption[]>([
    { value: "design", label: "Design" },
    { value: "writing", label: "Writing" },
    { value: "research", label: "Research", disabled: true },
  ])
  const [skills, setSkills] = useState<string[]>(["design"])

  return (
    <div className="max-w-sm">
      <Combobox
        multiple
        creatable
        options={options}
        value={skills}
        onChange={(next) => setSkills(Array.isArray(next) ? next : [next])}
        onCreate={(text) => {
          setOptions((current) => [...current, { value: text, label: text }])
          setSkills((current) => [...current, text])
        }}
        placeholder="Pick skills"
        searchPlaceholder="Search skills"
        emptyText="No skills found."
      />
    </div>
  )
}
```
