# Sheet

A panel on Base UI that slides in from an edge of the screen: top, bottom, or the logical start and end, which follow the reading direction. A header with a close button, a scrolling body and a footer that stays at the bottom, mirrored for RTL.

## Install

```bash
npx @smicolon/fasla-ui@latest add sheet
```

- Packages it needs: `@base-ui/react`, `lucide-react`.
- Other Fasla UI components it needs (installed with it): `button`.
- Installs to: `components/ui/sheet.tsx`.

## Import and parts

Import from `@/components/ui/sheet`: `Sheet`, `SheetTrigger`, `SheetClose`, `SheetContent`, `SheetHeader`, `SheetFooter`, `SheetTitle`, `SheetDescription`.

- Nest them as `Sheet` > `SheetTrigger` + `SheetContent` > `SheetHeader` (`SheetTitle` + `SheetDescription`) + content of your own + optional `SheetFooter`. Import from `"@/components/ui/sheet"`.
- `SheetClose` closes the sheet from anywhere inside; pass `render={<Button variant="outline" tone="primary" />}` to make it a Button. `SheetTrigger` takes `render` the same way.
- `SheetContent` portals the overlay and the panel to `<body>`. The header and footer stay pinned while what sits between them scrolls.
- `SheetFooter` stacks its actions full width, 16px apart: write the main action first.
- A plain `Button` in the footer does not close the sheet: wrap it in `SheetClose`.

## Props

### `SheetProps`

Also takes every prop of `React.ComponentPropsWithoutRef<typeof DialogPrimitive.Root>`; they go to the element underneath.

No props of its own.

### `SheetTriggerProps`

Also takes every prop of `React.ComponentPropsWithoutRef<typeof DialogPrimitive.Trigger>`; they go to the element underneath.

No props of its own.

### `SheetCloseProps`

Also takes every prop of `React.ComponentPropsWithoutRef<typeof DialogPrimitive.Close>`; they go to the element underneath.

No props of its own.

### `SheetContentProps`

Also takes every prop of `Omit<PopupProps, "className" \| "render">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `side` | `"top" \| "bottom" \| "start" \| "end"` | no | Figma `Side`: the edge it slides in from. `start` and `end` follow the reading direction: `end` is the right edge in left-to-right, the left edge in right-to-left. |
| `showCloseButton` | `boolean` | no | Figma's Close: the × button at the end of the header. |
| `closeLabel` | `string` | no | The close button's name for screen readers. Defaults to the page's language: "Close", or "إغلاق" under an Arabic `lang`. |
| `container` | `React.ComponentPropsWithoutRef<typeof DialogPrimitive.Portal>["container"]` | no | Where the sheet renders. Default `<body>`. |
| `className` | `string` | no | Classes for the sheet's panel. |

### `SheetHeaderProps`

Also takes every prop of `React.HTMLAttributes<HTMLDivElement>`; they go to the element underneath.

No props of its own.

### `SheetFooterProps`

Also takes every prop of `React.HTMLAttributes<HTMLDivElement>`; they go to the element underneath.

No props of its own.

### `SheetTitleProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>, "className">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `className` | `string` | no | - |

### `SheetDescriptionProps`

Also takes every prop of `Omit< React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>, "className" >`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `className` | `string` | no | - |

Props the script cannot list (they come from the library underneath):

- `open` and `defaultOpen` on `Sheet`: control or start the sheet. `onOpenChange(open, eventDetails)` reports every change.
- `modal` and `disablePointerDismissal` on `Sheet`: choose whether the page is locked and whether a press outside closes it.
- `initialFocus` and `finalFocus` on `SheetContent`: choose what takes focus on open and on close.
- `handle` on `Sheet` and `SheetTrigger`: lets a trigger elsewhere open the sheet.

## Variants and sizes

- `side` on `SheetContent`: `end` (default), `start`, `top`, `bottom`. `start` and `end` follow the reading direction: `end` is the right edge in left-to-right and the left edge in right-to-left.
- `start` and `end` are 384px wide and as tall as the window; `top` and `bottom` are as wide as the window and as tall as their content. All keep 48px of overlay free on a small screen so a press outside can close them.
- `showCloseButton` (default `true`) shows the × at the end of the header, 16px from the edge. `closeLabel` sets its name.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Open / closed | `defaultOpen`, or `open` with `onOpenChange` | While closed only the trigger is in the page. The panel slides in over 260ms. With reduced motion it does not move; it fades over 120ms. |
| Hover | Real pointer hover on the trigger, the × or the footer buttons; nothing to set | Each is a Button and shows the Button hover. The panel has none. |
| Keyboard focus | Real focus; nothing to set | Focus moves to the content first on open, is trapped, and returns to the trigger on close. Buttons show a visible ring; a focused field is kept clear of the pinned header and footer. |
| Disabled | `disabled` on the trigger or on a footer Button | The button is dimmed and cannot be pressed. The sheet has no disabled state of its own. |
| Error | None: a sheet has no error state | Show the error inside your content, or on the field that caused it. |
| Loading | None: a sheet has no loading state | Give the footer's main Button `loading`, or show a loading message in the content. |

## Accessibility

- Base UI gives the panel `role="dialog"`, names it by `SheetTitle` and describes it by `SheetDescription`. Always render a title.
- Focus is trapped inside, moves in on open and returns to the trigger on close. Escape and a press on the overlay close it. The × is last in the DOM, so focus reaches the content first.
- The × is named "Close", or "إغلاق" under an Arabic `lang`. Pass `closeLabel` for your own name.
- The header keeps 48px clear at the end, so a long title wraps before it reaches the ×.
- The page's scroll is locked while it is open.

## Right to left

- There is no direction prop. The sheet is portalled to `<body>`, so it reads `dir`, `lang` and the font from where `SheetContent` is written, before its first render, and follows them if they change while it is open.
- `start` and `end` swap edges in `dir="rtl"`, and the slide flips with them (the source flips the translate under `:dir(rtl)`). `top` and `bottom` do not change.
- The × stays at the end edge, which is the left in RTL. The close label switches to Arabic by `lang`, so set `lang="ar"` along with `dir="rtl"`.

## Common mistakes

- Do not use `side="left"` or `"right"`: the values are `start`, `end`, `top` and `bottom`.
- Do not leave out `SheetTitle`: the sheet loses its name.
- Do not expect a plain `Button` in `SheetFooter` to close the sheet: use `SheetClose render={<Button ... />}`.
- Do not use a sheet for a yes-or-no confirmation: use `AlertDialog` or `Dialog`.
- Do not set the width with `className` on a `start` or `end` sheet and expect the phone cap to hold: the 48px free overlay comes from the default width classes.

## Example

```tsx
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function FiltersSheet() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Filters</SheetTrigger>
      <SheetContent side="end">
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>Narrow the list.</SheetDescription>
        </SheetHeader>
        <div className="px-4">Alex Doe</div>
        <SheetFooter>
          <SheetClose render={<Button />}>Apply</SheetClose>
          <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: "Sheet", 8 variants: Side × Direction.

Built on Base UI's Dialog. Base UI owns the behaviour: the `dialog` role,
naming it by its title and describing it by its description, trapping focus
inside, moving focus in on open and back to the trigger on close, closing on
Escape and on a press on the overlay, and locking the page's scroll. This
file owns the look.

Figma axis → code:
 - `Side` (Top / Bottom / Start / End) → `side` on `SheetContent`. Start and
   End are logical: End is the right edge on a left-to-right page and the
   left edge on a right-to-left one, and the slide follows it.
 - `Direction` → the page's `dir`, never a prop. Read where the content is
   written and handed to the portalled sheet.
 - Close → `showCloseButton`: Figma's Icon Button (Ghost, Secondary, xs)
   with a 16px ×, 16px from the end edge, on the title's first line.
 - Header, Content Area, Footer → `SheetHeader`, anything of your own, and
   `SheetFooter`. The footer stays at the bottom; everything between it and
   the header scrolls.
```
