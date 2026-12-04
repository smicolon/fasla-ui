# Steps

A display-only stepper for multi-step flows: numbered or checked bullets, labels and optional descriptions, done, current and upcoming steps, and tails between them. Horizontal or vertical, square or round, aria-current on the current step, mirrored for RTL.

## Install

```bash
npx @smicolon/fasla-ui@latest add steps
```

- Packages it needs: `class-variance-authority`, `lucide-react`.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/steps.tsx`.

## Import and parts

Import from `@/components/ui/steps`: `Steps`, `StepsItem`, `stepsVariants`, `stepIconVariants`, `stepTailVariants`, `stepTailLineVariants`, `stepTextVariants`, `stepEndInset`, `fitHorizontalSteps`.

- Nest them as `Steps` (an `ol`) > `StepsItem` (an `li`), one per step. Import both from `"@/components/ui/steps"`.
- `StepsItem` is self-closing: its text comes from the `label` and `description` props, not from children.
- `Steps` counts the steps for you, so write them one by one, in a `map` or in a fragment. The step number and the tail between steps are drawn by the component; the last step has no tail.
- Steps are display only: not a link or a button. To make one clickable, wrap your own control around the page, not inside `StepsItem`.

## Props

### `StepsProps`

Also takes every prop of `React.ComponentPropsWithoutRef<"ol">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | no | Figma `Orientation`: steps in a row with the labels below, or a column with the labels beside. |
| `radius` | `"standard" \| "rounded"` | no | Figma `Radius`: an 8px square bullet, or a circle. Every step takes it. |

### `StepsItemProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<"li">, "children">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `status` | `"done" \| "current" \| "upcoming"` | no | Figma `Status`. `current` also marks the step with `aria-current="step"`. |
| `label` | `React.ReactNode` | yes | The step's name: Figma's Step Label. |
| `description` | `React.ReactNode` | no | A line under the label: Figma's `Sub Text`. |
| `icon` | `boolean` | no | Figma `Step Icon`: a check in the bullet instead of the number. Meant for done steps. |
| `statusLabel` | `string` | no | What screen readers hear after the label, since colour alone can't carry the status. Defaults to the page's language: ", completed" / "، مكتملة" for done, ", not started" / "، لم تبدأ" for upcoming, and nothing for the current step, which `aria-current` announces. Pass `""` to silence it. |

## Variants and sizes

`stepsVariants`:

| Axis | Values | Default |
| --- | --- | --- |
| `orientation` | `horizontal`, `vertical` | `horizontal` |

`stepIconVariants`:

| Axis | Values | Default |
| --- | --- | --- |
| `status` | `done`, `current`, `upcoming` | `upcoming` |
| `radius` | `standard`, `rounded` | `standard` |

`stepTailVariants`:

| Axis | Values | Default |
| --- | --- | --- |
| `orientation` | `horizontal`, `vertical` | `horizontal` |

`stepTailLineVariants`:

| Axis | Values | Default |
| --- | --- | --- |
| `orientation` | `horizontal`, `vertical` | `horizontal` |
| `status` | `done`, `current`, `upcoming` | `upcoming` |

- `orientation` goes on `Steps`: `horizontal` (default; labels under the bullets) or `vertical` (labels beside). A horizontal list fills the width of its container, so give it a block to sit in.
- `radius` goes on `Steps`: `standard` (default, an 8px square bullet) or `rounded` (a circle). Every step takes it; do not mix.
- `status` goes on each `StepsItem`: `done`, `current` or `upcoming` (default).
- `icon` swaps the number for a check; use it on `done` steps. `description` adds a line under the label.
- A vertical list can be given a height; its tails then stretch to fill it.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Done | `status="done"` | A `primary` bullet, with the number or a check (`icon`), and a `primary` tail after it. |
| Current | `status="current"` | A `primary` outline and number, and `aria-current="step"` on the item. |
| Upcoming | `status="upcoming"` (the default) | A `border` outline, `card-foreground` number and a `border` tail. |
| Hover | None: steps are display only | Nothing changes on hover. Add a link outside the step if a step must be reachable. |
| Keyboard focus | None: steps are not focusable | Nothing takes focus. |
| Disabled | None: steps have no disabled state | Use `upcoming` for a step not yet reachable. |
| Error | None: steps have no error state | Show the error in the form below the steps. |
| Loading | None: steps have no loading state | Render the steps once the flow is known. |

## Accessibility

- `Steps` is an ordered list, so screen readers say how many steps there are and which one each is.
- The current step has `aria-current="step"`. The bullet and the tail are `aria-hidden`.
- Colour alone does not carry the status: after the label, screen readers hear ", completed" for `done` and ", not started" for `upcoming` ("، مكتملة" and "، لم تبدأ" under an Arabic `lang`). `statusLabel` replaces it; `statusLabel=""` silences it.
- Name the list with `aria-label` or `aria-labelledby`: it passes to the `ol`.
- If `label` is the only text, keep it short and unique.

## Right to left

- The rows are in DOM order, so `dir="rtl"` on the page mirrors them: the first step sits at the start.
- Vertical labels use `text-start` and the horizontal ends are inset with logical properties, so nothing needs an `rtl:` class.
- The step number is written in Western digits (1, 2, 3), also in Arabic. The check icon is symmetrical and does not flip.

## Common mistakes

- Do not pass the step text as children: `label` is required and children are not used.
- Do not write the numbers yourself. `Steps` numbers each step from 1.
- Do not set two steps to `current`, or `radius` on one step. Set `radius` on `Steps`.
- Do not put `Steps` in a content-sized box: a horizontal list fills its container's width, so a box with no width gives it none.
- Do not wrap the items in your own elements. Only direct `StepsItem` children, in a fragment or a map, are counted.

## Example

```tsx
import { Steps, StepsItem } from "@/components/ui/steps"

export function CheckoutSteps() {
  return (
    <div className="w-full max-w-2xl">
      <Steps aria-label="Checkout progress" radius="rounded">
        <StepsItem status="done" icon label="Details" description="Name and email" />
        <StepsItem status="current" label="Review" description="Check your order" />
        <StepsItem label="Done" description="Confirmation" />
      </Steps>
    </div>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: `Steps / Step item`, 48 variants, assembled into
`Steps Horizontal` and `Steps Vertical`.

Display only: the steps show where the reader is in a flow, and none of
them is a link or a button, so there is no hover or focus state (Figma has
none). `Steps` is the ordered list and `StepsItem` one step in it.

Figma axis → code:
 - `Orientation` (Horizontal / Vertical) → `orientation` on `Steps`.
 - `Radius` (Standard / Rounded) → `radius` on `Steps`, so a stepper never
   mixes the two (Figma's doc: "Don't mix Standard and Rounded").
 - `Status` (Done / Current / Upcoming) → `status` on each `StepsItem`.
   Current also sets `aria-current="step"`.
 - `Has tail` → never a prop. Every step but the last draws a tail.
 - `Step Number` / `Step Number Text` → the step's position, counted for you.
 - `Step Icon` → `icon`: Figma's `check` in place of the number.
 - `Sub Text` → `description`.
 - `Direction` → the page's `dir`, never a prop. The rows are in DOM
   order, so `dir="rtl"` mirrors them, as Figma's RTL variants do.

One layout change from Figma, on purpose: Figma's vertical Step item is
38px wide and lets its label overflow the box, so the tail can sit under the
bullet. Here the label is laid out properly in its own column beside the
bullet, and the tail stays centred under it.

Layers, named as in Figma (`data-slot`): `step-details`, `step-icon`,
`step-text`, `step-label`, `step-description` and `step-tail`, inside a
`steps-item`, inside `steps`.
```
