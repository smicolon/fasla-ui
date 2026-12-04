# Tooltip

A short hint on hover or keyboard focus: six styles, two radii, an optional arrow, description, icon and avatar, placed on any side and flipped for RTL.

## Install

```bash
npx @smicolon/fasla-ui@latest add tooltip
```

- Packages it needs: `@base-ui/react`, `class-variance-authority`.
- Other Fasla UI components it needs (installed with it): `avatar`.
- Installs to: `components/ui/tooltip.tsx`.

## Import and parts

Import from `@/components/ui/tooltip`: `Tooltip`, `TooltipTrigger`, `TooltipContent`, `TooltipProvider`, `tooltipVariants`.

- Nest them as `Tooltip` > `TooltipTrigger` + `TooltipContent`. Import all three from `"@/components/ui/tooltip"`.
- `TooltipTrigger` renders a `<button>`. Pass `render` to use your own element, such as a Button or a link.
- `TooltipContent` is the bubble. Its children are the title; `description`, `icon` and `avatar` are props. It renders in a portal in `<body>` unless you pass `container`.
- `TooltipProvider` is exported, but every `Tooltip` renders its own, so you do not need to wrap anything in it. To delay opening, set `delay` on `TooltipTrigger`.

## Props

### `TooltipProviderProps`

Also takes every prop of `React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Provider>`; they go to the element underneath.

No props of its own.

### `TooltipProps`

Also takes every prop of `React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Root>`; they go to the element underneath.

No props of its own.

### `TooltipTriggerProps`

Also takes every prop of `React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Trigger>`; they go to the element underneath.

No props of its own.

### `TooltipContentProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Popup>, "className">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `variant` | `"primary" \| "secondary" \| "info" \| "success" \| "warning" \| "destructive"` | no | Colour style. |
| `radius` | `"standard" \| "rounded"` | no | Corner radius: 8px, or 16px. |
| `side` | `"top" \| "bottom" \| "left" \| "right" \| "inline-start" \| "inline-end"` | no | Side of the trigger it opens on. `inline-start` and `inline-end` follow the reading direction. |
| `align` | `"start" \| "center" \| "end"` | no | Where it lines up along that side. |
| `sideOffset` | `number` | no | Distance from the trigger to the tooltip, in px. |
| `alignOffset` | `number` | no | Shifts the tooltip along `align`, in px. Passed to Base UI. |
| `collisionAvoidance` | `CollisionAvoidance` | no | How it avoids the window edge. Pass `{ side: "none", align: "none" }` to keep it in place. |
| `arrow` | `boolean` | no | Shows the arrow. |
| `description` | `React.ReactNode` | no | A second line under the title. |
| `icon` | `React.ReactNode` | no | An icon before the text, at 16px. |
| `avatar` | `Omit<AvatarProps, "size">` | no | An Avatar before the text, at size 12. |
| `container` | `React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Portal>["container"]` | no | Where the tooltip renders. Default `<body>`. |
| `className` | `string` | no | - |

Props the script cannot list (they come from the library underneath):

- `delay` (number, ms) on `TooltipTrigger`: wait before opening. Opens with no delay by default.
- `closeDelay` (number, ms) on `TooltipTrigger`: wait before closing.
- `closeOnClick` (boolean) on `TooltipTrigger`: whether a click on the trigger closes the tooltip. Default true.
- `disabled` (boolean) on `TooltipTrigger` or `Tooltip`: the tooltip does not open.
- `defaultOpen` and `open` (boolean) with `onOpenChange` on `Tooltip`: start open, or control the state.
- `trackCursorAxis` (`'none' | 'x' | 'y' | 'both'`) on `Tooltip`: which axis the tooltip tracks the cursor on. Default `none`.
- `disableHoverablePopup` (boolean) on `Tooltip`: when true, the tooltip contents cannot be hovered without closing the tooltip. Default false.

## Variants and sizes

| Axis | Values | Default |
| --- | --- | --- |
| `variant` | `primary`, `secondary`, `info`, `success`, `warning`, `destructive` | `primary` |
| `radius` | `standard`, `rounded` | `standard` |

- `variant` on `TooltipContent`: `primary` (dark, the default), `secondary`, `info`, `success`, `warning`, `destructive`.
- `radius`: `standard` (8px, default) or `rounded` (16px).
- `side`: `top` (default), `bottom`, `left`, `right`, `inline-start`, `inline-end`. `left` and `right` are physical; `inline-start` and `inline-end` follow the reading direction. If there is no room it flips to the other side.
- `align` is `start`, `center` (default) or `end`. `sideOffset` and `alignOffset` are in px.
- `arrow` is on by default. `arrow={false}` removes it.
- `description` adds a second line, `icon` a 16px icon before the text, `avatar` an Avatar (always size 12) before the text. A size passed in `avatar` is ignored.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Open / closed | Real hover or keyboard focus on the trigger; or `open` with `onOpenChange`, or `defaultOpen` | A bubble fades in over 150ms next to the trigger. Under reduced motion it appears at once. |
| Hover | Real pointer hover on the trigger; nothing to set | Opens the tooltip. |
| Keyboard focus | Real focus (Tab) on the trigger; nothing to set | Opens the tooltip. Escape or blur closes it. |
| Disabled | `disabled` on `TooltipTrigger` or `Tooltip` | The tooltip does not open. |
| Error | None: a tooltip has no error state | Use `variant="destructive"` for a warning-style hint, or show the error in the form. |
| Loading | None: a tooltip has no loading state | Do not show the tooltip until its text is ready. |

## Accessibility

- Base UI gives the tooltip no ARIA role and does not link it to the trigger. A tooltip is a visual hint only.
- The trigger therefore needs its own accessible name: visible text, or `aria-label` on an icon-only trigger. Never put information in a tooltip that is not available elsewhere.
- It opens on keyboard focus, so keyboard users get it, and Escape closes it.
- The `icon` is `aria-hidden`. The avatar and the text are not.

## Right to left

- The bubble copies the trigger's `dir`, `lang` and font family, even though it renders in `<body>`, so on an Arabic page it is right to left and uses the page's Arabic font. Nothing to set.
- Use `side="inline-start"` or `"inline-end"` to put the tooltip before or after the trigger in the reading direction. `left` and `right` do not flip.
- The arrow on logical sides is mirrored in right-to-left. The text aligns to the start.

## Common mistakes

- Do not use an icon-only `TooltipTrigger` without `aria-label`. The tooltip does not name it.
- Do not put links, buttons or form fields inside `TooltipContent`. It is a hint, not a popover.
- Do not wrap tooltips in `TooltipProvider` to change the delay. Set `delay` on `TooltipTrigger`.
- Do not use `left` or `right` when you mean before or after the trigger. Use `inline-start` or `inline-end`.
- Do not pass a `size` in `avatar`: the tooltip always uses 12.

## Example

```tsx
import { Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export function HelpHint() {
  return (
    <Tooltip>
      <TooltipTrigger delay={200}>Billing help</TooltipTrigger>
      <TooltipContent
        variant="info"
        side="bottom"
        icon={<Info />}
        description="You can change this later in settings."
      >
        Choose how often you are billed
      </TooltipContent>
    </Tooltip>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: "Tooltip", 120 variants.

Built on Base UI's Tooltip, which owns the behaviour: opening on hover and
on keyboard focus, closing on Escape, blur and pointer leave, placement
against the trigger, flipping away from the viewport edge, and keeping the
arrow on the trigger. This file owns the look.

Figma axis → code:
 - `Style` (Primary / Secondary / Info / Success / Warning / destructive)
   → `variant` on `TooltipContent`.
 - `Radius` (Standard / Rounded) → `radius`.
 - `Position` (Top / Bottom / Left / Right) → `side`, the side of the
   trigger the tooltip sits on. `left` and `right` are physical, as in
   Figma's RTL variants; `inline-start` and `inline-end` follow the reading
   direction. Figma's `None` is `arrow={false}`.
 - `Direction` → the trigger's `dir`, never a prop.
 - `Description` + `Sub Text` → `description`.
 - `icon` → `icon`, a 16px glyph; `Avatar` → `avatar`, our Avatar at 12,
   round, centred in a 16px slot so it lines up with an icon.

Base UI gives the popup no ARIA role and the trigger no description, on
purpose: a tooltip is a visual hint, so the trigger needs its own
accessible name (visible text or `aria-label`).
```
