# Alert

A message box for information, success, warnings and errors: outline, solid and soft types, an icon or avatar, a title, a description, an action and a close button, mirrored for RTL.

## Install

```bash
npx @smicolon/fasla-ui@latest add alert
```

- Packages it needs: `lucide-react`.
- Other Fasla UI components it needs (installed with it): `button`.
- Installs to: `components/ui/alert.tsx`.

## Import and parts

Import from `@/components/ui/alert`: `Alert`, `AlertTitle`, `AlertDescription`, `AlertAction`, `AlertClose`.

- Nest them as `Alert` > `AlertTitle` + `AlertDescription` + optional `AlertAction` + optional `AlertClose`. Import all five from `"@/components/ui/alert"`.
- `Alert` is a grid of four columns (icon, text, action, close). A part you leave out takes no room. Any other child you add goes in the text column.
- `AlertTitle` and `AlertDescription` are plain `div`s. The description may hold paragraphs, a list or a link; links are underlined.
- `AlertAction` is a `Button` at size `xs`. It takes every Button prop, and `asChild` makes it a link. Its look follows the alert's `type`, and `variant` and `tone` override it.
- `AlertClose` is a ghost icon button with a 16px ×. Pressing it closes the alert (see Closing below). It takes Button props except `variant`, `tone`, `size` and `asChild`.

## Props

### `AlertProps`

Also takes every prop of `React.ComponentPropsWithoutRef<"div">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `variant` | `"default" \| "info" \| "success" \| "warning" \| "destructive"` | no | Figma `Variants`: what the message is about. |
| `type` | `"outline" \| "solid" \| "soft"` | no | Figma `Type`: a card with a stroke, a solid fill, or a tint. |
| `icon` | `boolean \| React.ReactNode` | no | Figma `Left Icon` and `Avatar`: the variant's icon by default, `false` for none, or any element, such as another lucide icon or an Avatar. An icon is drawn at 16px in the title's colour. |
| `open` | `boolean` | no | Whether the alert is shown. Set it to control the alert yourself. |
| `defaultOpen` | `boolean` | no | Whether the alert is shown at first, when you don't control it. |
| `onOpenChange` | `(open: boolean) => void` | no | Called when `AlertClose` is pressed, with `false`. |

### `AlertActionProps`

Also takes every prop of `ButtonProps`; they go to the element underneath.

No props of its own.

### `AlertCloseProps`

Also takes every prop of `Omit<ButtonProps, "variant" \| "tone" \| "size" \| "asChild">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `label` | `string` | no | The button's name for screen readers. Defaults to the page's language: "Close", or "إغلاق" under an Arabic `lang`. |

## Variants and sizes

- `variant` is `default`, `info`, `success`, `warning` or `destructive` (default `default`). It sets the colour and the default icon.
- `type` is `outline` (a card with a 1px inside ring in the tone), `solid` (the tone as the fill, text in `foreground-inverse`) or `soft` (a card under a 10% tint of the tone). Default `outline`. Any `variant` works with any `type`.
- `icon` is `true` by default: the variant's own icon (`default` and `info` share the info icon). Pass `false` for none, or any element, such as another lucide icon or an `Avatar`. A custom icon is drawn at 16px in the title's colour.
- Showing and hiding: `open` (controlled) or `defaultOpen` (uncontrolled, default `true`), with `onOpenChange(open)`. With `open` set, the alert never closes itself: you must update `open` in `onOpenChange`.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | Real pointer hover on `AlertAction` or `AlertClose`; nothing to set | The alert box itself has no hover. The action and the close button show their Button hover. On `solid` the close button hovers in `foreground-inverse` at 20%. |
| Keyboard focus | Real focus; nothing to set | A visible ring on the action or the close button. On `solid` the ring takes the alert's text colour so it stays visible on the fill. |
| Disabled | `disabled` on `AlertAction` (a Button prop) | The action is dimmed and cannot be pressed. The alert has no disabled state of its own. |
| Error | `variant="destructive"` | An Alert is a message, not a field: a destructive alert is how an error is shown. It uses `role="alert"`. |
| Loading | `loading` on `AlertAction` (a Button prop) | The action shows a spinner and is disabled. The alert has no loading state of its own. |
| Open / closed | `defaultOpen`, or `open` with `onOpenChange` | A closed alert renders nothing at all (no box, no space). |

## Accessibility

- The role follows the variant: `destructive` is `role="alert"` (announced at once); every other variant is `role="status"` (announced when the reader is free). Pass `role` to choose another.
- The icon cell is `aria-hidden`: the icon never carries meaning alone, so put the meaning in the title or the description.
- `AlertClose` is named "Close", or "إغلاق" under an Arabic `lang`. Pass `label` to set your own name; if you pass `children` instead of the default ×, give it a `label` too.
- `AlertAction` has no accessible name of its own: write its text. An icon-only action needs an `aria-label`.
- Links in the title or the description are underlined, so they do not rely on colour alone. In Windows high contrast the box keeps a system border.

## Right to left

- There is no direction prop. Every inset is logical (`me-3`, `ms-3`, grid columns in reading order), so under `dir="rtl"` the icon moves to the right and the action and close button to the left by themselves.
- The close label switches to Arabic through the nearest `lang`, not through `dir`: set `lang="ar"` as well as `dir="rtl"`, or pass `label`.
- The icons (info, check, triangle, circle-alert, ×) are symmetrical and are not flipped.

## Common mistakes

- Do not set `open` without updating it in `onOpenChange`: the close button then does nothing visible.
- Do not use `variant="destructive"` for a calm hint: it is announced at once as an alert. Use `info`, or pass `role="status"`.
- Do not put your own `Button` where `AlertAction` goes: it will not sit in the action column or take the type's look. Use `AlertAction`.
- Do not give `AlertClose` an icon-only `children` without `label` on an Arabic page and expect a translated name: only the default × has a localised name.
- Do not add a `direction` or `rtl:` classes: set `dir` on the page and the alert mirrors.

## Example

```tsx
import { useState } from "react"
import { Alert, AlertAction, AlertClose, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function ExportNotice() {
  const [open, setOpen] = useState(true)
  return (
    <Alert variant="success" type="soft" open={open} onOpenChange={setOpen}>
      <AlertTitle>Export ready</AlertTitle>
      <AlertDescription>Your file is ready to download.</AlertDescription>
      <AlertAction>Download</AlertAction>
      <AlertClose />
    </Alert>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: `Alert`, 30 variants: Variants × Type × Direction, plus
the `Left Icon`, `Avatar`, `Title`, `Subtitle`, `Show Actions` and `Close
Icon` booleans.

Composable, with shadcn's part names. Figma property → code:
 - `Variants` Default / Info / Success / Warning / Destructive → `variant`.
 - `Type` Outline / Solid / Soft → `type`. Figma's default is Outline, and
   so is the code's.
 - `Left Icon` and `Avatar` → `icon`: the variant's icon by default, `false`
   for none, or any element — another icon, or an Avatar.
 - `Title` and `Subtitle` → `AlertTitle` and `AlertDescription`.
 - `Show Actions` → `AlertAction`, Button at xs. `Close Icon` →
   `AlertClose`, Icon Button at icon-xs.
 - `Direction` → the page's `dir`, never a prop. Every inset is logical, so
   `dir="rtl"` mirrors the row into Figma's RTL variant, and the type ramp
   re-leads the text to Cairo's line on its own.

The box: 16px inline and 12px block padding (`spacing/4`, `spacing/3`),
12px between the icon, the text, the action and the close button
(`spacing/3`), 2px between the title and the description (`spacing/0,5`),
`border radius/lg`. Figma's width is a fixed 576px; here the alert fills its
container.

Colours, as the set binds them:

  type box text and icon
  outline card, 1px inside stroke the tone; Default: foreground,
            in the tone (Default: border) description muted-foreground
  solid the tone (Default: primary) foreground-inverse
  soft card under the tone's /10 tint the tone (Default: primary)

The action is the Button Figma puts in each Type, all xs: Outline/Primary
in Outline, Solid/Secondary in Solid, Solid/Primary in Soft. The close
button is Ghost Icon Button; its × takes the alert's foreground, or
foreground-inverse on Solid.
```
