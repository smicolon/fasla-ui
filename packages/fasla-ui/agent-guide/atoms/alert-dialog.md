# Alert Dialog

A modal dialog on Base UI that asks the user to confirm or cancel an action: edge or centred layout, a destructive main action, an optional alert icon and a slot for extra content, mirrored for RTL.

## Install

```bash
npx @smicolon/fasla-ui@latest add alert-dialog
```

- Packages it needs: `@base-ui/react`, `lucide-react`.
- Other Fasla UI components it needs (installed with it): `button`.
- Installs to: `components/ui/alert-dialog.tsx`.

## Import and parts

Import from `@/components/ui/alert-dialog`: `AlertDialog`, `AlertDialogTrigger`, `AlertDialogContent`, `AlertDialogHeader`, `AlertDialogFooter`, `AlertDialogTitle`, `AlertDialogDescription`, `AlertDialogAction`, `AlertDialogCancel`.

- Nest them as `AlertDialog` > `AlertDialogTrigger` + `AlertDialogContent` > `AlertDialogHeader` (`AlertDialogTitle` + `AlertDialogDescription`) + optional content of your own + `AlertDialogFooter` (`AlertDialogCancel` + `AlertDialogAction`). Import from `"@/components/ui/alert-dialog"`.
- `AlertDialog` renders no element. `AlertDialogTrigger` renders a `<button>`; pass `render={<Button variant="outline" />}` to use your own element.
- `AlertDialogContent` portals the overlay and the box to `<body>`. Anything placed between the header and the footer sits 16px from both, as wide as the text column.
- `AlertDialogCancel` and `AlertDialogAction` both close the dialog. Write Cancel first and the main action second.
- A type for every exported part is exported too, such as `AlertDialogContentProps`.

## Props

### `AlertDialogProps`

Also takes every prop of `React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Root>`; they go to the element underneath.

No props of its own.

### `AlertDialogTriggerProps`

Also takes every prop of `React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Trigger>`; they go to the element underneath.

No props of its own.

### `AlertDialogContentProps`

Also takes every prop of `Omit<PopupProps, "className" \| "render">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `align` | `"edge" \| "center"` | no | Figma `Align`. `edge` lines the text up with the reading edge and puts the actions at the end; an icon sits beside the title, and the text and any additional content line up with the title. `center` centres all three, with the icon above the title. |
| `destructive` | `boolean` | no | Turns the main action into Solid Destructive, for an action that cannot be undone. |
| `icon` | `boolean \| React.ReactNode` | no | An icon with the title: `true` for Figma's circle-alert, or any icon element, such as a lucide icon. Whichever it is, it is drawn at 24px in the title's colour, in the same cell. |
| `container` | `React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Portal>["container"]` | no | Where the dialog renders. Default `<body>`. |
| `className` | `string` | no | Classes for the dialog box. |

### `AlertDialogHeaderProps`

Also takes every prop of `React.HTMLAttributes<HTMLDivElement>`; they go to the element underneath.

No props of its own.

### `AlertDialogFooterProps`

Also takes every prop of `React.HTMLAttributes<HTMLDivElement>`; they go to the element underneath.

No props of its own.

### `AlertDialogTitleProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Title>, "className">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `className` | `string` | no | - |

### `AlertDialogDescriptionProps`

Also takes every prop of `Omit< React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Description>, "className" >`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `className` | `string` | no | - |

### `AlertDialogActionProps`

Also takes every prop of `CloseProps`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `loading` | `boolean` | no | Shows a spinner, disables the button and announces `loadingLabel`, as on Button. |
| `loadingLabel` | `string` | no | Screen-reader text announced while loading. |
| `className` | `string` | no | - |

### `AlertDialogCancelProps`

Also takes every prop of `CloseProps`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `className` | `string` | no | - |

Props the script cannot list (they come from the library underneath):

- `open` (boolean) and `defaultOpen` (boolean) on `AlertDialog`: control or start the dialog. `onOpenChange(open, eventDetails)` is called on every change.
- `onOpenChangeComplete(open)` on `AlertDialog`: called after the animations finish.
- `initialFocus` and `finalFocus` on `AlertDialogContent`: choose what takes focus on open and on close. By default focus goes to Cancel on open, and back to the trigger on close.
- `handle` (from `createHandle`) on `AlertDialog` and `AlertDialogTrigger`: lets a trigger elsewhere open the dialog.

## Variants and sizes

- `align` on `AlertDialogContent` is `edge` (default) or `center`. `edge` starts the text at the reading edge and puts the actions at the end. `center` centres the text and the actions.
- `icon` on `AlertDialogContent`: `true` for a circle-alert, or any icon element. It is drawn at 24px in the title's colour. In `edge` it sits beside the text column; in `center` it sits above the title.
- `destructive` on `AlertDialogContent` turns the main action from the solid primary look into the solid destructive look. Use it for an action that cannot be undone.
- `AlertDialogAction` takes `loading` and `loadingLabel` (the spinner and the announced text, as on Button). Cancel is always the outline look at size md; the action is size md.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Open / closed | `defaultOpen`, or `open` with `onOpenChange` | While closed only the trigger is in the page. Open, the dialog fades and grows over 150ms; with reduced motion it only appears. |
| Hover | Real pointer hover on the trigger, Cancel or the action; nothing to set | Each is a Button and shows the Button hover. The dialog box has none. |
| Keyboard focus | Real focus; nothing to set | Focus moves to Cancel on open, is trapped inside, and returns to the trigger on close. Buttons show a visible ring. |
| Disabled | `disabled` on the trigger, `AlertDialogCancel` or `AlertDialogAction` | The button is dimmed and cannot be pressed. The dialog has no disabled state of its own. |
| Error | None: an alert dialog has no error state | Put the error text in the `AlertDialogDescription` or in extra content between the header and the footer. |
| Loading | `loading` on `AlertDialogAction` | The action shows a spinner, is disabled and announces `loadingLabel`. To keep the dialog open while it runs, call `event.preventBaseUIHandler()` in the action's `onClick` and close with `open`. |

## Accessibility

- Base UI gives the popup `role="alertdialog"`, names it by `AlertDialogTitle` and describes it by `AlertDialogDescription`. Always render both.
- Focus is trapped inside, moves to Cancel on open and back to the trigger on close. Escape closes it. A press on the overlay does not close it: an alert dialog needs an answer.
- The page's scroll is locked while it is open. The box scrolls inside when it is taller than the window.
- The icon is `aria-hidden`; the title carries the meaning.
- The trigger and both actions are real buttons: an icon-only trigger needs an `aria-label`.

## Right to left

- There is no direction prop. The dialog is portalled to `<body>`, so it reads `dir`, `lang` and the font from where `AlertDialogContent` is written and re-applies them to the box. It follows the page if those change while it is open.
- Everything is logical: in `dir="rtl"` the edge icon moves to the right and Cancel and the action swap sides, because the footer is a plain row in DOM order. Keep Cancel first in the markup.
- The circle-alert icon is symmetrical and is not flipped.

## Common mistakes

- Do not expect a press outside to close it: it is ignored on purpose. Offer `AlertDialogCancel`.
- Do not leave out `AlertDialogTitle` or `AlertDialogDescription`: the dialog loses its name and description.
- Do not put `className` on the dialog expecting it on the overlay: `className` on `AlertDialogContent` styles the box only.
- Do not use plain `Button`s as the footer buttons: they will not close the dialog. Use `AlertDialogCancel` and `AlertDialogAction`.
- Do not use `Dialog` for a destructive confirmation; use this one with `destructive`.

## Example

```tsx
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export function DeleteProject() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline" />}>Delete project</AlertDialogTrigger>
      <AlertDialogContent destructive icon>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
          <AlertDialogDescription>Its files and history are removed for everyone.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: "Alert Dialog", 8 variants.

Built on Base UI's Alert Dialog. Base UI owns the behaviour: the
`alertdialog` role, naming it by its title and describing it by its
description, trapping focus inside, moving focus in on open (to the first
button, Cancel) and back to the trigger on close, closing on Escape, locking
the page's scroll, and ignoring presses outside. This file owns the look.

Figma axis → code:
 - `Align` (Edge / Center) → `align` on `AlertDialogContent`.
 - `Destructive` (False / True) → `destructive`: the main action turns from
   Solid Primary to Solid Destructive.
 - `Icon` → `icon`: Figma's circle-alert, 24px, in the title's colour.
   In `edge` it sits beside one column that holds the title, the
   description and any additional content, centred on the title's first
   line; in `center` it sits above the title.
 - `Additional Content` and its slot → anything placed between
   `AlertDialogHeader` and `AlertDialogFooter`. It sits 16px from both, as
   wide as the text column.
 - `Direction` → the page's `dir`, never a prop. Read where the content is
   written and handed to the portalled dialog, so the actions mirror.
```
