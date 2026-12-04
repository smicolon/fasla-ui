# Progress

A determinate progress bar in three sizes, with an optional percentage label, that fills from the inline start and mirrors for RTL.

## Install

```bash
npx @smicolon/fasla-ui@latest add progress
```

- Packages it needs: `@base-ui/react`, `class-variance-authority`.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/progress.tsx`.

## Import and parts

Import from `@/components/ui/progress`: `Progress`, `progressVariants`, `progressTrackVariants`, `progressPercentageVariants`.

- `Progress` is one component with no sub-parts: `import { Progress } from "@/components/ui/progress"` and render `<Progress value={40} />`.
- It draws a row of the percentage label and the bar. The bar fills the width of its container. Give the parent the width you want.
- `progressVariants`, `progressTrackVariants` and `progressPercentageVariants` are exported class helpers for the row, the track and the label.

## Props

### `ProgressProps`

Also takes every prop of `Omit< React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>, "className" \| "value" \| "min" \| "max" \| "children" >`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `value` | `number` | no | How much is done, from 0 to 100. Any number works, not only Figma's 5% steps; values outside the range are clamped. |
| `size` | `"sm" \| "md" \| "lg"` | no | Bar height and label size: 6px with a 12px label, 8px with 14px, or 12px with 16px. |
| `showPercentage` | `boolean` | no | Shows the percentage before the bar, as Figma's default does. Screen readers hear the value once, from the progress bar itself; the label is hidden from them. |
| `className` | `string` | no | - |

Props the script cannot list (they come from the library underneath):

- `format` (`Intl.NumberFormatOptions`): options for formatting the number that the label and the spoken value use. Passed to Base UI's Progress root.
- `getAriaValueText` (`(formattedValue: string, value: number | null) => string`): replaces the text screen readers hear for the value.
- `aria-valuetext` (string): sets the spoken value directly.
- `locale` (`Intl.LocalesArgument`): the locale for formatting. Progress sets it to `en-US` by default, so digits stay Latin on an Arabic page.

## Variants and sizes

`progressTrackVariants`:

| Axis | Values | Default |
| --- | --- | --- |
| `size` | `sm`, `md`, `lg` | `md` |

`progressPercentageVariants`:

| Axis | Values | Default |
| --- | --- | --- |
| `size` | `sm`, `md`, `lg` | `md` |

- `size` is `sm`, `md` or `lg`: the track is 6, 8 or 12px high and the label is 12, 14 or 16px. Default `md`.
- `value` is any number from 0 to 100, default 0. A value outside the range is clamped, so the bar never overflows.
- `showPercentage` is on by default. Set `showPercentage={false}` to draw the bar alone.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Progressing / complete | `value` below 100, or `value={100}` | The indicator is as wide as the percentage of the track. Its width animates; under reduced motion it jumps. |
| Hover | None: Progress is not interactive | Nothing changes on hover. |
| Keyboard focus | None: Progress is not interactive and takes no focus | Nothing to focus. Do not add a tab stop. |
| Disabled | None: Progress has no disabled state | Hide it, or dim the surrounding group. |
| Error | None: Progress has no error state | Show your own message beside the bar. The bar itself cannot turn red. |
| Loading | None: Progress is the loading display, and it has no indeterminate mode (`value` is a number) | For work of unknown length, use a skeleton or a spinner. |

## Accessibility

- Base UI gives the root the `progressbar` role with `aria-valuenow`, `aria-valuemin` and `aria-valuemax`, and the value is read as a percentage.
- The visible label is hidden from assistive technology, so the value is read once, from the bar.
- Progress has no visible name of its own. Pass `aria-label` or `aria-labelledby` (for example "Upload progress") so the bar says what it measures.
- Pass `getAriaValueText` to replace the spoken value, such as "3 of 5 steps".

## Right to left

- The bar fills from the inline start and the label sits before it, so on a page with `dir="rtl"` the fill starts at the right and the label is at the right. Nothing to set.
- There is no `direction` prop. The source uses logical properties only.
- Digits stay Latin (0-9) on an Arabic page, because `locale` defaults to `en-US`; leave it, as rule 20 asks for Western numerals. This `locale` is the number format, not the page language of rule 19. Pass `locale="ar"` only when the user asks for Arabic-Indic digits.

## Common mistakes

- Do not pass a value as a fraction such as `0.4` for 40%. The scale is 0 to 100.
- Do not leave the bar unnamed. Add `aria-label` or `aria-labelledby`.
- Do not use `min` or `max`: Progress does not take them. Convert your numbers to a percentage first.
- Do not pass `value={null}` to get an indeterminate bar: `value` is typed as a number.
- Do not set a fixed width on the label. Its column is sized by `size`, and the bar takes the rest.

## Example

```tsx
import { Progress } from "@/components/ui/progress"

export function UploadProgress({ done, total }: { done: number; total: number }) {
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)

  return (
    <div className="w-full max-w-sm">
      <Progress
        value={percent}
        size="md"
        aria-label="Upload progress"
        getAriaValueText={() => `${done} of ${total} files`}
      />
    </div>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: Progress, 126 variants plus a `Show Percentage` toggle.

Built on Base UI's Progress, which owns the semantics: the `progressbar`
role, `aria-valuenow` / `aria-valuemin` / `aria-valuemax`, an
`aria-valuetext` read as a percentage, the clamped value and the
indicator's width. This file owns the look.

Figma axis → code:
 - `Percentage` (0%, 5% … 100%) → `value`, any number from 0 to 100. Out of
   range values are clamped, so the bar never overflows its track.
 - `Size` (sm / md / lg) → `size`.
 - `Show Percentage` (On / Off) → `showPercentage`.
 - `Direction` → the page's `dir`, never a prop. The bar fills from the
   inline start and the label sits before it, so Arabic mirrors both, as
   Figma's RTL variants do.

Layers, named as in Figma (`data-slot`): `track`, `indicator` and
`percentage`, inside a `progress` root.
```
