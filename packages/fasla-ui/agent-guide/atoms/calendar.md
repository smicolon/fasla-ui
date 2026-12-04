# Calendar

A month calendar on react-day-picker: one day or a range, one to three months, a month and year caption menu, two radii, Arabic months and a Saturday week start in RTL.

## Install

```bash
npx @smicolon/fasla-ui@latest add calendar
```

- Packages it needs: `react-day-picker`, `lucide-react`.
- Other Fasla UI components it needs (installed with it): `button`, `select`.
- Installs to: `components/ui/calendar.tsx`.

## Import and parts

Import from `@/components/ui/calendar`: `Calendar`, `CalendarDayButton`.

- `Calendar` is the whole month grid, in a card. Import `Calendar` from `"@/components/ui/calendar"`; it has no sub-parts to nest.
- `CalendarDayButton` is also exported. It is the button that draws each day. You only need it to replace the day through the `components` prop.
- `Calendar` is built on react-day-picker and takes every react-day-picker prop except `navLayout`. `mode` picks single, multiple or range selection; with no `mode`, days are shown but nothing can be chosen.
- `className` goes on the card itself (the root), and is merged after the card's own classes, so it can override them.

## Props

### `CalendarProps`

Also takes every prop of `DistributiveOmit<DayPickerProps, "navLayout">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `radius` | `"standard" \| "rounded"` | no | Day and range corners: Figma's 8px `border radius/md`, or full circles. |

Props the script cannot list (they come from the library underneath):

- `mode` (`"single" | "multiple" | "range"`): how days are chosen.
- `selected` and `onSelect`: the chosen day, days or range, and the callback. In `mode="single"` the value is a `Date | undefined`; in `mode="range"` it is a `DateRange` (`{ from, to }`).
- `required` (boolean): in `single` and `range` mode, a chosen day cannot be unchosen by pressing it again.
- `disabled` (a matcher): days that cannot be chosen, such as `{ before: new Date(2026, 0, 1) }`, a date, a list of dates, or a function.
- `defaultMonth` (`Date`) and `month` with `onMonthChange`: the month shown, uncontrolled or controlled.
- `startMonth` and `endMonth` (`Date`): the first and last month the user can reach. With `captionLayout="dropdown"` they also set the year list.
- `numberOfMonths` (number): how many months show side by side.
- `min` and `max` (number): the fewest and most days in `mode="multiple"`. `resetOnSelect` and `excludeDisabled` (boolean): range behaviour.
- `showWeekNumber` (boolean): adds a week-number column.
- `weekStartsOn` (0 to 6) and `locale`: override the week start and the language the calendar chose for the page.

## Variants and sizes

- `radius` is `standard` (days have 8px corners, the theme's medium radius) or `rounded` (days are full circles). Default `standard`.
- `captionLayout` is `label` by default: a month name with previous and next arrows. `dropdown` swaps the caption for a month menu and a year menu and hides the arrows (`hideNavigation` defaults to on with a dropdown layout). `dropdown-months` and `dropdown-years` show one menu.
- A range is `mode="range"`; for a two-month or three-month range add `numberOfMonths={2}` or `{3}`. The two ends are drawn in `primary`, the days between sit on an `accent` band.
- `showOutsideDays` and `fixedWeeks` are both on by default, so the grid is always six week rows and shows the days of the neighbouring months.
- The calendar picks its own language: an Arabic page (`lang` starting `ar`, or `dir="rtl"` with no `lang`) gets Arabic month names, one-letter weekday heads and a week that starts on Saturday. Any other page gets English, two-letter heads and a Sunday start. Digits are Western in both (`numerals` defaults to `latn`).

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | Real pointer hover; nothing to set | A day not chosen takes the `accent` background and `accent-foreground` text, outside days included. |
| Keyboard focus | Real focus; nothing to set | A 3px `ring` halo round the focused day. In forced-colors mode a 2px system outline is drawn instead. The arrow keys, Page Up, Page Down, Home and End move the focus (react-day-picker). |
| Disabled | `disabled` with a matcher | The listed days are dimmed to half opacity, show a not-allowed cursor and cannot be chosen. There is no prop to disable the whole calendar. |
| Today | Nothing to set | Today's number sits on `accent`. When today is also chosen it keeps `primary` and a small dot under the number. |
| Selected | `selected` with `onSelect`, or the uncontrolled mode state | The chosen day is `primary` with `primary-foreground` text. In a range, both ends are `primary` and the days between sit on an `accent` band, rounded at the ends of each week row. |
| Outside day | `showOutsideDays` (on by default) | Days of the neighbouring months show in `muted-foreground`. With more than one month, an outside day is drawn chosen only in its own month. |
| Error | None: the calendar has no error state | Show the message in your own text next to the calendar, and keep invalid days out of reach with `disabled`. |
| Loading | None: the calendar has no loading state | Render the calendar after the data is ready, or disable the days that are not known yet. |

## Accessibility

- The grid, the day buttons and their names come from react-day-picker; each day is a `button`, and the arrows are buttons that react-day-picker names. On an Arabic page the arrows get Arabic names.
- The month and year menus of `captionLayout="dropdown"` are Fasla `Select`s and get react-day-picker's own `aria-label`.
- Keyboard: Tab enters the grid, then the arrow keys move by day and week, Page Up and Page Down by month, Home and End to the start and end of the week, Enter or Space chooses. The day that has focus is the one with `tabindex="0"`.
- The chevron icons are `aria-hidden`; the arrow buttons carry the names.
- A calendar standing alone has no visible heading beyond the month: when it is part of a form, label it with the text around it.

## Right to left

- The calendar reads the direction and language from where it sits (the nearest `dir` and `lang` above it) and watches them, so a locale switch updates it without a remount. Set `dir="rtl"` on the page, not on the calendar. Pass `dir` only to force one.
- In right-to-left the first month and the first weekday are on the right, the previous-month arrow is on the right and points right, and the week starts on Saturday. Day corners round on logical sides.
- Digits stay Western by default (`numerals` defaults to `latn`).
- Nothing needs an `rtl:` class.

## Common mistakes

- Do not forget `mode`: without it the calendar shows days but cannot choose one. Add `mode="single"` with `selected` and `onSelect`.
- Do not pass `navLayout`: it is not accepted. The arrows sit at the two ends of the caption always.
- Do not wrap a range in `mode="single"`: `selected` for a range is `{ from, to }`, not a `Date`.
- Do not set `dir` on the calendar to follow the page: it already does. Setting it by hand freezes the direction when the page switches.
- Do not style a day with a colour class to mark a state. Use `disabled`, `selected` and `radius`; the colours come from the theme.

## Example

```tsx
import { useState } from "react"
import { Calendar } from "@/components/ui/calendar"

export function BookingCalendar() {
  const [day, setDay] = useState<Date | undefined>(new Date(2026, 5, 12))

  return (
    <Calendar
      mode="single"
      selected={day}
      onSelect={setDay}
      disabled={{ before: new Date(2026, 5, 1) }}
      defaultMonth={day}
      radius="rounded"
    />
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: "Standard Calendar", 8 types × LTR/RTL, and its "Time
and Days" part.

Built on react-day-picker, which owns the behaviour: the month grid, the
keyboard (arrows, Page Up/Down, Home/End), single, multiple and range
selection, disabled days and the screen-reader labels. This file owns the
look and the reading direction.

Figma type → code:
 - Basic calendar → `mode="single"`.
 - with rounded elements → `radius="rounded"`.
 - date range picker → `mode="range" numberOfMonths={2}`.
 - long range date picker → `mode="range" numberOfMonths={3}`.
 - With dropdowns → `captionLayout="dropdown"`: the caption is a month and
   a year Select, and the arrows go.
 - with time labels, With labels (presets) and Date Form are compositions,
   shown in the stories and on the docs page.
 - `Direction` → the page's `dir`, read from where the calendar sits.

The day cells, in Figma's names:
 - a plain day → `foreground`; outside the month → `muted-foreground`.
 - Hover → `accent` with `accent-foreground`, outside days too.
 - Current (today) → `accent` with `accent-foreground`.
 - Selected, and both ends of a range → `primary` with
   `primary-foreground`. Today, chosen, keeps a 3px dot under its number.
 - The days between a range's ends sit on an `accent` band, rounded where
   the range starts and ends and where a week row starts and ends.
```
