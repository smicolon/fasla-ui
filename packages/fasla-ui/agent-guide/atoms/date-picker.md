# Date Picker

A date field on Base UI's Popover: Select's trigger opening a Calendar, for one day or a range, with a label and helper text, four sizes, mirrored for RTL.

## Install

```bash
npx @smicolon/fasla-ui@latest add date-picker
```

- Packages it needs: `@base-ui/react`, `react-day-picker`, `lucide-react`.
- Other Fasla UI components it needs (installed with it): `calendar`, `select`.
- Installs to: `components/ui/date-picker.tsx`.

## Import and parts

Import from `@/components/ui/date-picker`: `DatePicker`.

- `DatePicker` is the whole field: a label row, a button that shows the chosen date, the calendar that opens under it, and a helper row. Import `DatePicker` from `"@/components/ui/date-picker"`; it has no sub-parts.
- The trigger is a `button` with the same box as `Select`, with a calendar icon at the start. The calendar opens in a popover and is a Fasla `Calendar`.
- `mode` is `single` (default) or `range`. The value is a `Date` in single mode and a `DateRange` (`{ from, to }`) in range mode. `DateRange` is exported from the same file.
- The `ref` goes to the trigger button; `className` goes on the whole field.

## Props

### `DatePickerProps`

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | no | Field height: 28, 32, 36 or 40px, as on Select. |
| `label` | `React.ReactNode` | no | The field's label, above it. Without it, pass `aria-label`. |
| `labelEnd` | `React.ReactNode` | no | A short note at the end of the label row — "Optional". Read out with the field. |
| `description` | `React.ReactNode` | no | Helper text at the start of the row under the field. |
| `descriptionEnd` | `React.ReactNode` | no | Helper text at the end of the row under the field. |
| `placeholder` | `React.ReactNode` | no | Shown while no date is chosen. Defaults to "Pick a date", or "اختر تاريخًا" on an Arabic page. |
| `disabled` | `boolean` | no | Makes the field unusable and dims it to half opacity. |
| `numberOfMonths` | `number` | no | How many months the calendar shows side by side. |
| `calendarProps` | `DatePickerCalendarProps` | no | More Calendar props: disabled days, the shown month, the caption layout, `radius`. |
| `name` | `string` | no | The name the value is submitted under: `2026-01-20`, or `2026-01-20/2026-02-09` for a range. |
| `form` | `string` | no | The id of a form this field belongs to, when it sits outside it. |
| `id` | `string` | no | The trigger's id. |
| `open` | `boolean` | no | Controls whether the calendar is open. |
| `defaultOpen` | `boolean` | no | Whether the calendar starts open. |
| `onOpenChange` | `(open: boolean) => void` | no | Called when the calendar opens or closes. |
| `collisionAvoidance` | `React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Positioner>["collisionAvoidance"]` | no | How the calendar avoids the window edge. By default it flips above the trigger when there is no room below. Pass `{ side: "none" }` to keep it below. |
| `container` | `React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Portal>["container"]` | no | Where the calendar renders. Default `<body>`. |
| `"aria-label"` | `string` | no | - |
| `"aria-labelledby"` | `string` | no | - |
| `className` | `string` | no | Classes for the whole field group. The `ref` goes to the trigger. |
| `mode` | `"single" \| "range"` | no | One day, or a range from one day to another. |
| `value` | `Date \| null \| DateRange \| null` | no | The chosen day, when controlled. `null` shows the placeholder. |
| `defaultValue` | `Date \| null \| DateRange \| null` | no | The day chosen on first render. |
| `onValueChange` | `(value: Date \| null) => void \| (value: DateRange \| null) => void` | no | Called with the new day. The calendar closes once a day is chosen. |

## Variants and sizes

- `size` `xs`, `sm`, `md`, `lg` are 28, 32, 36 and 40px high, as on `Select`. Default `md`.
- The value shows as `Jan 20, 2026` on an English page and `20 يناير 2026` on an Arabic page, Western digits in both. A range shows two dates joined by ` - `.
- Value: `defaultValue` (uncontrolled), or `value` with `onValueChange` (controlled). `null` shows the placeholder. Open state: `defaultOpen`, or `open` with `onOpenChange`.
- `numberOfMonths` and `calendarProps` configure the calendar: disabled days, the shown month, `captionLayout`, `startMonth`, `endMonth`, `radius`. `calendarProps` cannot set `dir`, `numberOfMonths`, `navLayout`, `mode` or the selection.
- A day pick closes the calendar in single mode. In range mode it closes only once both ends are chosen; the next pick starts a new range (`resetOnSelect`).

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | Real pointer hover; nothing to set | Drawn by the trigger, as on `Select`. |
| Keyboard focus | Real focus; nothing to set | The `Select` focus ring on the trigger. It stays while the calendar is open. |
| Open / closed | `open` with `onOpenChange`, or `defaultOpen` | The calendar fades in under the trigger (above it when there is no room below). Escape and a press outside close it and return focus to the trigger. Opened by the user, focus goes to the chosen day, or today. |
| Disabled | `disabled` | Half opacity on the whole field, and the button cannot be opened. |
| Chosen / placeholder | `value` or `defaultValue` | With a value, the date text shows; without, the `placeholder` text in `muted-foreground` (`Pick a date`, or Arabic on an Arabic page). |
| Error | None: the date picker has no error state | Show a message in `description` and keep invalid days out of reach with `calendarProps={{ disabled: ... }}`. |
| Loading | None: the date picker has no loading state | Disable it, or render it after the data is ready. |

## Accessibility

- The trigger is named by the label and the current value together (`aria-labelledby`), so a screen reader hears both. Without `label`, pass `aria-label` (or `aria-labelledby`); the field has no visible name otherwise.
- `labelEnd`, `description` and `descriptionEnd` are linked to the trigger with `aria-describedby`.
- The label is not a `<label>` element on purpose, because a label on a button would open the calendar when pressed; pressing it moves focus to the trigger.
- The popup is named by the same label. The calendar inside has the `Calendar` keyboard behaviour: arrows, Page Up and Page Down, Home and End, Enter to choose.
- The calendar icon is `aria-hidden`.

## Right to left

- Direction and language are read from the trigger. The calendar is portalled to `<body>`, so the picker hands it the same `dir`, `lang` and font; an Arabic page gets a right-to-left calendar with Arabic names.
- The icon, the label row and the helper row use logical properties and swap sides by themselves. The value uses Western digits in both languages.
- The submitted value is always ISO (`2026-01-20`), whatever the page language.

## Common mistakes

- Do not put the date in `placeholder` or the label: the value comes from `value` or `defaultValue`.
- Do not pass a `DateRange` with `mode="single"`, or a `Date` with `mode="range"`: the value type follows `mode`.
- Do not set `value` without `onValueChange`: the chosen day will not change.
- Do not give the field no name: pass `label` or `aria-label`.
- Do not read the form value as a locale string. It is `2026-01-20`, or `2026-01-20/2026-02-09` for a range; set `name` to submit it.

## Example

```tsx
import { useState } from "react"
import { DatePicker, type DateRange } from "@/components/ui/date-picker"

export function TripDates() {
  const [day, setDay] = useState<Date | null>(null)
  const [stay, setStay] = useState<DateRange | null>(null)

  return (
    <div className="grid gap-4">
      <DatePicker
        label="Start date"
        name="start"
        value={day}
        onValueChange={setDay}
        description="Pick any day from June 2026."
        calendarProps={{ disabled: { before: new Date(2026, 5, 1) } }}
      />
      <DatePicker
        mode="range"
        label="Stay"
        labelEnd="Optional"
        name="stay"
        numberOfMonths={2}
        value={stay}
        onValueChange={setStay}
      />
    </div>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: "Date Picker" (48 variants), opening Figma's Standard
Calendar.

The trigger is Select's: the same box, padding, gaps, border, shadow, text
and focus ring, read from `selectTriggerVariants`, so a Date Picker and a
Select of the same size line up in a form. The calendar opens in Base UI's
Popover, which owns opening and closing, Escape, presses outside, returning
focus to the trigger and placing the calendar against it.

Figma axis → code:
 - `Size` (xs / sm / md / lg) → `size`. Figma's default is xs; code's is md,
   as for every atom.
 - `State`: Default → nothing; Focus → real keyboard focus, and the whole
   time the calendar is open; Disabled → `disabled`.
 - `Variants` (Inactive / Active) → not a prop: the placeholder, or a value.
 - `Label` → `label`. The helper labels are named as on Select.
 - `Direction` → the page's `dir`, read from the trigger and handed to Base
   UI and to the calendar.
```
