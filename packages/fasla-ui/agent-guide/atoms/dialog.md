# Dialog

A modal dialog on Base UI for focused tasks and forms: three widths, a header with an optional back and close button, content that scrolls between a pinned header and footer, and horizontal or stacked actions, mirrored for RTL.

## Install

```bash
npx @smicolon/fasla-ui@latest add dialog
```

- Packages it needs: `@base-ui/react`, `lucide-react`.
- Other Fasla UI components it needs (installed with it): `button`.
- Installs to: `components/ui/dialog.tsx`.

## Import and parts

Import from `@/components/ui/dialog`: `Dialog`, `DialogTrigger`, `DialogClose`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`.

- Nest them as `Dialog` > `DialogTrigger` + `DialogContent` > `DialogHeader` (`DialogTitle` + optional `DialogDescription`) + content of your own + optional `DialogFooter`. Import from `"@/components/ui/dialog"`.
- `DialogClose` closes the dialog from anywhere inside; pass `render={<Button variant="outline" />}` to make it a Button. `DialogTrigger` takes `render` the same way.
- `DialogContent` portals the overlay and the box to `<body>`. The header and footer stay pinned while the content between them scrolls.
- `DialogHeader` holds the title over the description. With `onBack` it adds a back button before the title.
- `DialogFooter` holds the actions. Its own `showCloseButton` adds an outline Close button.

## Props

### `DialogProps`

Also takes every prop of `React.ComponentPropsWithoutRef<typeof DialogPrimitive.Root>`; they go to the element underneath.

No props of its own.

### `DialogTriggerProps`

Also takes every prop of `React.ComponentPropsWithoutRef<typeof DialogPrimitive.Trigger>`; they go to the element underneath.

No props of its own.

### `DialogCloseProps`

Also takes every prop of `React.ComponentPropsWithoutRef<typeof DialogPrimitive.Close>`; they go to the element underneath.

No props of its own.

### `DialogContentProps`

Also takes every prop of `Omit<PopupProps, "className" \| "render">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `size` | `"lg" \| "xl" \| "2xl"` | no | Figma `Size`: `lg` is 512px wide, `xl` 672px, `2xl` 1148px. |
| `showCloseButton` | `boolean` | no | Figma's Close: the × button at the end of the header, on the title's line. |
| `closeLabel` | `string` | no | The close button's name for screen readers. Defaults to the page's language: "Close", or "إغلاق" under an Arabic `lang`. |
| `container` | `React.ComponentPropsWithoutRef<typeof DialogPrimitive.Portal>["container"]` | no | Where the dialog renders. Default `<body>`. |
| `className` | `string` | no | Classes for the dialog box. |

### `DialogHeaderProps`

Also takes every prop of `React.HTMLAttributes<HTMLDivElement>`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `onBack` | `React.MouseEventHandler<HTMLButtonElement>` | no | Figma's Back header type: a back button before the title, for a step in a flow. Called when it is pressed; the dialog stays open. |
| `backLabel` | `string` | no | The back button's name for screen readers. Defaults to the page's language: "Back", or "رجوع" under an Arabic `lang`. |

### `DialogFooterProps`

Also takes every prop of `React.HTMLAttributes<HTMLDivElement>`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `layout` | `"horizontal" \| "stacked"` | no | Figma `Horizontal`. `horizontal` puts the actions in a row at the end, 8px apart, with a third action at the start: write them third, then Cancel, then the main action. `stacked` makes each one full width, one under the other: write the main action first, then Cancel, then a third. |
| `showCloseButton` | `boolean` | no | Adds an Outline "Close" button that closes the dialog, as shadcn's footer does. |

### `DialogTitleProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>, "className">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `className` | `string` | no | - |

### `DialogDescriptionProps`

Also takes every prop of `Omit< React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>, "className" >`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `className` | `string` | no | - |

Props the script cannot list (they come from the library underneath):

- `open` and `defaultOpen` on `Dialog`: control or start the dialog. `onOpenChange(open, eventDetails)` reports every change.
- `modal` (`true`, `false` or `'trap-focus'`, default `true`) and `disablePointerDismissal` (boolean) on `Dialog`: choose whether the page is locked and whether a press outside closes it.
- `initialFocus` and `finalFocus` on `DialogContent`: choose what takes focus on open and on close.
- `handle` on `Dialog` and `DialogTrigger`: lets a trigger elsewhere open the dialog.

## Variants and sizes

- `size` on `DialogContent`: `lg` (512px wide, default), `xl` (672px), `2xl` (1148px). These are maximum widths: on a phone the box keeps a 16px gutter. The height is 634px at most for every size, and shorter on a short window.
- `showCloseButton` on `DialogContent` (default `true`) shows the × at the end of the header, on the title's line. `closeLabel` sets its name.
- `layout` on `DialogFooter`: `horizontal` (default) puts the actions in a row at the end, 8px apart; a third action is sent to the start. Write it as third, Cancel, main. `stacked` makes each action full width, one under the other: write the main action first, then Cancel, then a third.
- `onBack` and `backLabel` on `DialogHeader`: with `onBack` a back button shows before the title. It calls `onBack` and leaves the dialog open.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Open / closed | `defaultOpen`, or `open` with `onOpenChange` | While closed only the trigger is in the page. Open, the dialog fades and grows from 98% over 150ms; with reduced motion it only fades. |
| Hover | Real pointer hover on the trigger, the × or the footer buttons; nothing to set | Each is a Button and shows the Button hover. The dialog box has none. |
| Keyboard focus | Real focus; nothing to set | Focus moves into the dialog on open, is trapped, and returns to the trigger on close. Buttons show a visible ring. A field reached by keyboard is kept clear of the pinned header and footer. |
| Disabled | `disabled` on the trigger or on a footer Button | The button is dimmed and cannot be pressed. The dialog has no disabled state of its own. |
| Error | None: a dialog has no error state | Show the error inside your content, or on the field that caused it. |
| Loading | None: a dialog has no loading state | Give the footer's main Button `loading`, or show a loading message in the content. |

## Accessibility

- Base UI gives the popup `role="dialog"`, names it by `DialogTitle` and describes it by `DialogDescription`. Always render a title.
- Focus is trapped inside, moves in on open and returns to the trigger on close. Escape and a press on the overlay close it.
- The × is named "Close", or "إغلاق" under an Arabic `lang`; the back button is "Back" or "رجوع". Pass `closeLabel` or `backLabel` for your own text.
- The title and the description are each one line cut with an ellipsis: keep them short, because the cut text is still the accessible name.
- The page's scroll is locked while it is open.

## Right to left

- There is no direction prop. The dialog is portalled to `<body>`, so it reads `dir`, `lang` and the font from where `DialogContent` is written and follows them if they change while it is open.
- The × sits at the end of the header (the left in `dir="rtl"`), and the footer row mirrors because it is a plain row in DOM order.
- The back chevron points to the start and is flipped in `dir="rtl"` by the source.
- Close and back labels switch to Arabic by `lang`, so set `lang="ar"` along with `dir="rtl"`.

## Common mistakes

- Do not leave out `DialogTitle`: the dialog loses its name.
- Do not write long titles or descriptions: each is cut to one line.
- Do not use `Dialog` for an irreversible confirmation: use `AlertDialog`, which ignores presses outside.
- Do not mix up the `layout` order: in `horizontal` write a third action, Cancel, then the main action; in `stacked` write the main action first.
- Do not put your own `Button` in the footer to close the dialog: wrap it with `DialogClose render={<Button ... />}`.

## Example

```tsx
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export function EditProfile() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Edit profile</DialogTrigger>
      <DialogContent size="lg">
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Change your display name.</DialogDescription>
        </DialogHeader>
        <p>Alex Doe, name@example.com</p>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Save</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: "Dialog", 6 variants: Size × Direction, built from
"Dialog Header" and "Footer Actions".

Built on Base UI's Dialog. Base UI owns the behaviour: the `dialog` role,
naming it by its title and describing it by its description, trapping focus
inside, moving focus in on open and back to the trigger on close, closing on
Escape and on a press on the overlay, and locking the page's scroll. This
file owns the look.

Figma axis → code:
 - `Size` (L / XL / 2XL) → `size` on `DialogContent`: `lg`, `xl`, `2xl`.
 - Dialog Header `Close` → `showCloseButton` on `DialogContent`.
 - Dialog Header `Type` (Default / Back) → `onBack` on `DialogHeader`: with
   it, a back button sits before the title.
 - Dialog Header `Description` → whether a `DialogDescription` is there.
 - `Slot` → anything between `DialogHeader` and `DialogFooter`. It scrolls
   when the dialog is taller than the window; the header and footer stay.
 - `Show Footer` → whether a `DialogFooter` is there.
 - Footer Actions `Horizontal` → `layout` on `DialogFooter`. `Actions`,
   `Secondary Action` and `3rd Action` are the Buttons you put in it.
 - `Direction` → the page's `dir`, never a prop. Read where the content is
   written and handed to the portalled dialog, so everything mirrors.
```
