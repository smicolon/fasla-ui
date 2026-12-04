# Slider

A slider on Base UI for one value or a range, in three track sizes with a 16px thumb. The thumbs stay inside the track's ends, and the fill and the arrow keys follow the reading direction, mirrored for RTL.

## Install

```bash
npx @smicolon/fasla-ui@latest add slider
```

- Packages it needs: `@base-ui/react`, `class-variance-authority`.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/slider.tsx`.

## Import and parts

Import from `@/components/ui/slider`: `Slider`, `sliderVariants`, `sliderTrackVariants`.

- `Slider` is one component with no sub-parts: `import { Slider } from "@/components/ui/slider"`.
- A number as `value` or `defaultValue` gives one thumb. An array such as `[20, 80]` gives one thumb per entry, with the fill between them (a range).
- `sliderVariants` and `sliderTrackVariants` are exported class helpers for the root and the track.

## Props

### `SliderProps`

Also takes every prop of `SliderRootProps<Value>`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `size` | `"sm" \| "md" \| "lg"` | no | Track height: 6, 8 or 12px. The thumb is 16px at every size. |
| `"aria-label"` | `string` | no | Names the slider for screen readers when no visible label names it. With two thumbs, prefer `getAriaLabel`, so each thumb has its own name. |
| `getAriaLabel` | `(index: number) => string` | no | Names each thumb by its index: the start of a range is 0, the end is 1. |
| `getAriaValueText` | `(formattedValue: string, value: number, index: number) => string` | no | The text screen readers hear for a thumb's value: the number with its unit, in the page's language. By default they hear the number alone. |
| `className` | `string` | no | - |

Props the script cannot list (they come from the library underneath):

- `min` (number), `max` (number), `step` (number): the range and the step.
- `largeStep` (number): the step for Page Up and Page Down.
- `name` (string) and `form` (string): submit the value with a form.
- `minStepsBetweenValues` (number): the least gap between two thumbs of a range.
- `thumbCollisionBehavior` (`'push' | 'swap' | 'none'`): what two thumbs do when dragged past each other. Default `push`.
- `onValueChange` (value): called while the value changes. Gets a number for a number and an array for an array.
- `onValueCommitted` (value): called when the user lets go or finishes a key press.
- `format` (`Intl.NumberFormatOptions`) and `locale`: how the value is formatted for the spoken text. `locale` defaults to `en-US`.

## Variants and sizes

| Axis | Values | Default |
| --- | --- | --- |
| `size` | `sm`, `md`, `lg` | `md` |

- `size` is `sm`, `md` or `lg`: the track is 6, 8 or 12px high. The thumb is 16px at every size. Default `md`.
- Empty, half and full are values, not props: the minimum, anything between, and the maximum.
- `disabled`, `orientation` and `thumbAlignment` are not accepted: the source removes them from the props.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | None: Slider draws no hover style | Nothing changes on hover. |
| Keyboard focus | Real focus (Tab to a thumb); nothing to set | The thumb loses its shadow and shows a 4px ring in `ring` at 50%. Mouse and touch focus draw no ring. In forced colors a 2px outline shows instead. |
| Dragging | Real pointer drag; nothing to set | The thumb and fill follow the pointer. Pressing the track moves the nearest thumb. |
| Disabled | None: Slider has no `disabled` prop | Show the value as text, or use Progress, if the user must not change it. |
| Error | None: Slider has no error state | Show a message beside it and keep the value inside `min` and `max`. |
| Loading | None: Slider has no loading state | Show a Skeleton in its place until the value is known. |

## Accessibility

- Each thumb holds a real range input with the `slider` role, `aria-valuenow`, `aria-valuemin` and `aria-valuemax`.
- The slider has no visible label of its own. Give it `aria-label`, or for a range give `getAriaLabel={(index) => ...}` so each thumb has its own name (index 0 is the start, 1 the end). With `getAriaLabel`, `aria-label` is not applied to the thumbs.
- Keys: the arrow keys change the value by `step`, Page Up and Page Down by `largeStep`, Home and End jump to `min` and `max`.
- For a range the spoken value is the number alone. Use `getAriaValueText` to add a unit in the page's language, such as "250 ر.س" on an Arabic page and "SAR 250" on an English one (Western digits in both, rule 20).
- Pass `name` to submit the value with a form.

## Right to left

- On a page with `dir="rtl"` the fill starts at the right, a click or drag is read from the right, and the arrow keys follow what you see: the left arrow raises the value.
- The slider reads the direction from the nearest `dir` (or the computed direction) and updates when `dir` changes. There is no `direction` prop and nothing to set.
- Digits stay Latin on an Arabic page, because `locale` defaults to `en-US`.

## Common mistakes

- Do not leave the slider unnamed. Add `aria-label` or `getAriaLabel`.
- Do not pass `disabled`: the prop does not exist on this Slider.
- Do not switch `value` between a number and an array during the life of one slider. The thumb count comes from the first value, so it is a number or a range for good.
- Do not pass `value` without `onValueChange`: the thumb then cannot move. Use `defaultValue` if you do not need to read it.
- Do not put a vertical slider here: `orientation` is not accepted.

## Example

```tsx
import { useState } from "react"
import { Slider } from "@/components/ui/slider"

export function PriceRange() {
  const [range, setRange] = useState<number[]>([20, 80])

  return (
    <div className="w-full max-w-sm space-y-2">
      <p className="text-sm">
        Price: {range[0]} to {range[1]}
      </p>
      <Slider
        value={range}
        onValueChange={setRange}
        min={0}
        max={100}
        step={5}
        getAriaLabel={(index) => (index === 0 ? "Minimum price" : "Maximum price")}
      />
    </div>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: Slider, 42 variants.

Built on Base UI's Slider, which owns the behaviour: a `slider` role on a
real range input in each thumb, `aria-valuenow` / `aria-valuemin` /
`aria-valuemax`, the arrow, Page Up / Page Down, Home and End keys,
dragging, pressing the track, and hidden inputs that submit the value with
a form. This file owns the look.

Figma axis → code:
 - `Size` (sm / md / lg) → `size`. Only the track changes: 6, 8 and 12px.
   The thumb is 16px at every size.
 - `Style` Empty / Half-Full / Full → the value, not a prop: the minimum,
   anything between, and the maximum.
 - `Style` Double slider → a range: pass an array (`[20, 80]`) as `value` or
   `defaultValue` and you get a thumb per value, with the fill between them.
 - `Direction` → the page's `dir`, never a prop. In Arabic the fill starts
   at the right and the arrow keys follow what you see: the left arrow
   raises the value.
 - `State` Focus → keyboard focus (`:focus-visible`) on a thumb.

Figma has no disabled variant, so the slider takes no `disabled` prop.

Layers, named as in Figma (`data-slot`): `slider-track` (Track),
`slider-indicator` (the fill, Figma's `drag` / `Progress bar`) and
`slider-thumb` (Thumb), inside a `slider-control` and a `slider` root.
```
