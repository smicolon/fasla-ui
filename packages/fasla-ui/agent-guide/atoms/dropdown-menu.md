# Dropdown Menu

A menu of actions on Base UI, opened from a button: labels, groups, separators, icons, shortcuts, destructive and disabled items, checkbox items with a check or a switch, radio groups and submenus, mirrored for RTL.

## Install

```bash
npx @smicolon/fasla-ui@latest add dropdown-menu
```

- Packages it needs: `@base-ui/react`, `lucide-react`.
- Other Fasla UI components it needs (installed with it): `select`, `switch`.
- Installs to: `components/ui/dropdown-menu.tsx`.

## Import and parts

Import from `@/components/ui/dropdown-menu`: `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuGroup`, `DropdownMenuLabel`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent`.

- Nest them as `DropdownMenu` > `DropdownMenuTrigger` + `DropdownMenuContent`. Inside the content go the rows.
- `DropdownMenuItem` is one action. `DropdownMenuCheckboxItem` is an on/off setting. `DropdownMenuRadioGroup` holds `DropdownMenuRadioItem` rows, of which one is chosen.
- `DropdownMenuGroup` wraps related rows; a `DropdownMenuLabel` inside it names the group. A `DropdownMenuLabel` outside any group is a plain heading. `DropdownMenuSeparator` draws a line between groups.
- `DropdownMenuShortcut` goes inside an item, after its text, and shows the keys at the row's end.
- A submenu is `DropdownMenuSub` > `DropdownMenuSubTrigger` (a row with a chevron) + `DropdownMenuSubContent`. Put the `DropdownMenuSub` inside the parent `DropdownMenuContent`.
- `DropdownMenuTrigger` renders a `<button>`. To use your own element, pass `render`: `<DropdownMenuTrigger render={<Button variant="outline" />}>Options</DropdownMenuTrigger>`. Do not put a Button inside it: that nests a button in a button.

## Props

### `DropdownMenuProps`

Also takes every prop of `React.ComponentPropsWithoutRef<typeof MenuPrimitive.Root>`; they go to the element underneath.

No props of its own.

### `DropdownMenuTriggerProps`

Also takes every prop of `React.ComponentPropsWithoutRef<typeof MenuPrimitive.Trigger>`; they go to the element underneath.

No props of its own.

### `DropdownMenuContentProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof MenuPrimitive.Popup>, "className">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `side` | `PositionerProps["side"]` | no | Side of the trigger the menu opens on. `inline-start` and `inline-end` follow the reading direction. |
| `align` | `PositionerProps["align"]` | no | Where the menu lines up along that side. |
| `sideOffset` | `number` | no | Distance from the trigger to the menu, in px. |
| `alignOffset` | `number` | no | Shifts the menu along `align`, in px. |
| `collisionAvoidance` | `PositionerProps["collisionAvoidance"]` | no | How the menu avoids the window edge. By default it flips to the other side of the trigger when there is no room. Pass `{ side: "none" }` to keep it where it is. |
| `container` | `Container` | no | Where the menu renders, and its submenus with it. Default `<body>`. |
| `className` | `string` | no | - |

### `DropdownMenuGroupProps`

Also takes every prop of `React.ComponentPropsWithoutRef<typeof MenuPrimitive.Group>`; they go to the element underneath.

No props of its own.

### `DropdownMenuLabelProps`

Also takes every prop of `Omit<React.HTMLAttributes<HTMLDivElement>, "className">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `inset` | `boolean` | no | Lines the label up with rows that have an icon or an indicator. |
| `className` | `string` | no | - |

### `DropdownMenuItemProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof MenuPrimitive.Item>, "className">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive"` | no | `destructive` sets the text in `destructive`, for an action that deletes or cannot be undone. |
| `icon` | `React.ReactNode` | no | A 16px icon before the text, usually a lucide icon. |
| `inset` | `boolean` | no | Lines the text up with rows that have an icon or an indicator. |
| `className` | `string` | no | - |

### `DropdownMenuCheckboxItemProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof MenuPrimitive.CheckboxItem>, "className">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `indicator` | `"check" \| "switch"` | no | How the row shows it is on: a check before the text (Figma's Checkbox type), or our Switch at the end of the row (Figma's Switch). |
| `className` | `string` | no | - |

### `DropdownMenuRadioGroupProps`

Also takes every prop of `React.ComponentPropsWithoutRef<typeof MenuPrimitive.RadioGroup>`; they go to the element underneath.

No props of its own.

### `DropdownMenuRadioItemProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof MenuPrimitive.RadioItem>, "className">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `className` | `string` | no | - |

### `DropdownMenuSeparatorProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof MenuPrimitive.Separator>, "className">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `className` | `string` | no | - |

### `DropdownMenuShortcutProps`

Also takes every prop of `React.HTMLAttributes<HTMLSpanElement>`; they go to the element underneath.

No props of its own.

### `DropdownMenuSubProps`

Also takes every prop of `React.ComponentPropsWithoutRef<typeof MenuPrimitive.SubmenuRoot>`; they go to the element underneath.

No props of its own.

### `DropdownMenuSubTriggerProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof MenuPrimitive.SubmenuTrigger>, "className">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `icon` | `React.ReactNode` | no | A 16px icon before the text, usually a lucide icon. |
| `inset` | `boolean` | no | Lines the text up with rows that have an icon or an indicator. |
| `className` | `string` | no | - |

### `DropdownMenuSubContentProps`

Also takes every prop of `Omit<DropdownMenuContentProps, "side" \| "align">`; they go to the element underneath.

No props of its own.

Props the script cannot list (they come from the library underneath):

- `DropdownMenu` takes Base UI's Menu root props: `open`, `defaultOpen`, `onOpenChange(open, details)`, `modal`, `disabled`, `loopFocus` (default true), `highlightItemOnHover` (default true), `onItemHighlighted`, `orientation`, `closeParentOnEsc`.
- `DropdownMenuTrigger` also takes `render`, `disabled`, `openOnHover`, `delay` and `closeDelay`.
- `DropdownMenuItem`: `onClick`, `disabled`, `label` (text used for type-ahead when the children are not plain text), `closeOnClick` (default true), `id`.
- `DropdownMenuCheckboxItem`: `checked`, `defaultChecked`, `onCheckedChange(checked, details)`, `disabled`, `label`, `closeOnClick` (default false).
- `DropdownMenuRadioGroup`: `value`, `defaultValue`, `onValueChange(value, details)`, `disabled`. `DropdownMenuRadioItem`: `value`, `disabled`, `label`, `closeOnClick` (default false).
- `DropdownMenuSubTrigger`: `disabled`, `label`, `openOnHover` (default true), `delay`, `closeDelay`.

## Variants and sizes

- `DropdownMenuItem` `variant` is `default` or `destructive`. Destructive sets the text and the icon in `destructive`, highlighted too. Use it for an action that deletes or cannot be undone.
- `DropdownMenuCheckboxItem` `indicator` is `check` (default: a check before the text) or `switch` (a Switch at the end of the row, a picture of the row's state).
- `icon` puts a 16px icon before the text on an item or a submenu trigger. `inset` lines the text up with rows that have an icon or an indicator; use it on rows and labels that have none.
- `DropdownMenuContent` opens `side="bottom"` `align="start"`, 4px from the trigger, at least 128px wide. Give it a width with `className`. `DropdownMenuSubContent` has no `side` or `align`: it opens at the end of the line.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover and highlight | Real pointer hover or the arrow keys; nothing to set | The row takes the `accent` fill and `accent-foreground` text. In forced colours it gets a 2px outline instead. |
| Keyboard focus | Real keyboard use inside the open menu | Focus is shown as the highlight above. The trigger's own focus look is the trigger's: a Button given through `render` keeps its ring. |
| Open and closed | `open` with `onOpenChange`, or `defaultOpen`; or press the trigger | The menu fades in under the trigger. Under reduced motion it appears at once. While open, the rest of the page is inert; pass `modal={false}` on `DropdownMenu` to keep it live. |
| Pressed | Real press on a row | An item runs its `onClick` and closes the menu. A checkbox or radio row toggles or chooses and leaves the menu open. |
| Disabled | `disabled` on a row, a sub trigger, the radio group or the whole menu | Half opacity, and the row takes no presses. |
| Checked | `checked` or `defaultChecked` on a checkbox row; `value` on the radio group | A check or a dot in a 16px slot before the text, or a Switch at the row's end. The slot is always there, so the text does not move. |
| Submenu open | Hover, press, or the arrow key that points into it | The sub trigger row stays highlighted while its submenu is open. |
| Error | None: a menu has no error state | Show a failure in a toast or message outside the menu. |
| Loading | None: a menu has no loading state | Disable the rows that wait on data, or put a disabled item with the text "Loading…" in the content. |

## Accessibility

- Base UI gives the roles: menu, menuitem, menuitemcheckbox and menuitemradio. It owns opening on press and the arrow keys, moving the highlight with the arrow keys, Home, End and type-ahead, closing on Escape and on a press outside, and returning focus to the trigger.
- An icon-only trigger needs an `aria-label` that names the menu.
- A `DropdownMenuLabel` inside a `DropdownMenuGroup` or `DropdownMenuRadioGroup` names that group for screen readers.
- Item icons are hidden from assistive technology, so the text must say what the row does.
- With `indicator="switch"` the Switch is hidden and inert: the row is the one checkbox that screen readers and the keyboard use. Never expect to press the Switch.
- `DropdownMenuShortcut` only shows the keys. It does not listen for them or set `aria-keyshortcuts`: add your own key handler.

## Right to left

- Set `dir` on a wrapper above the `DropdownMenuTrigger`. The menu is portalled to `<body>`, so it reads the trigger's direction, language and font and re-applies them; an Arabic page gets a right-to-left menu in its font.
- `align="start"` and the submenu's `inline-end` side follow the direction: a submenu opens on the right in LTR and on the left in RTL.
- The sub trigger's chevron mirrors in RTL. Other icons, the check and the dot are symmetrical or sit in logical slots and swap sides by themselves.
- The shortcut keys always read left to right, so `⇧⌘P` keeps its order on an Arabic page, while the shortcut itself sits at the row's end.
- `inset` uses a logical padding, so it indents from the start side in both directions.

## Common mistakes

- Do not put a `DropdownMenuItem` outside a `DropdownMenuContent`: the rows need the open menu around them.
- Do not use `asChild`-style wrapping for a custom trigger: use `render`.
- Do not use a checkbox or radio row for an action: those leave the menu open. Use `DropdownMenuItem`.
- Do not rely on `DropdownMenuShortcut` to run anything: wire the keys yourself.
- Do not leave an icon-only trigger without an `aria-label`.

## Example

```tsx
import { CopyIcon, SettingsIcon, Trash2Icon } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function ActionsMenu() {
  const [pinned, setPinned] = useState(true)
  const [sort, setSort] = useState("name")

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>Options</DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Alex Doe</DropdownMenuLabel>
          <DropdownMenuItem icon={<SettingsIcon />}>Settings</DropdownMenuItem>
          <DropdownMenuItem icon={<CopyIcon />}>
            Duplicate
            <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
          Pin to top
        </DropdownMenuCheckboxItem>
        <DropdownMenuRadioGroup value={sort} onValueChange={setSort}>
          <DropdownMenuLabel>Sort by</DropdownMenuLabel>
          <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="date">Date</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger inset>Share</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Copy link</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuItem variant="destructive" icon={<Trash2Icon />}>
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: "Dropdown" (20 variants), with its parts on the same
page: "Dropdown Item" (24 variants), "Dropdown Label"
and "Dropdown Separator".

Built on Base UI's Menu, which owns the behaviour: the menu, menuitem,
menuitemcheckbox and menuitemradio roles, opening on press and on the
arrow keys, moving the highlight with the arrow keys, Home, End and
type-ahead, opening a submenu with the arrow that points into it, closing
on Escape and on a press outside, returning focus to the trigger, and
placing the menu against the trigger. This file owns the look. The parts
and their names follow shadcn's DropdownMenu.

The surface and the rows are Select's (`menuPopupClasses`,
`menuItemClasses`): Figma draws the two menus with the same popover, border,
radius, shadow, 4px padding and 32px rows.

Figma → code:
 - The Dropdown set's Variants are compositions of these parts, not props.
 - Dropdown Item `Type`: Default → `DropdownMenuItem`; Destructive →
   `variant="destructive"`; Checkbox → `DropdownMenuCheckboxItem`; Radio →
   `DropdownMenuRadioItem` in a `DropdownMenuRadioGroup`.
 - `State`: Hover is Base UI's highlight — the pointer or the arrow keys;
   Disabled → `disabled`.
 - The booleans: `Icon` → `icon`; `Shortcut` → `DropdownMenuShortcut`;
   `Sub-menu` → `DropdownMenuSubTrigger`, whose chevron mirrors in RTL;
   `Switch` → `indicator="switch"` on a checkbox item; `Checked` →
   `checked`.
 - `Direction` → the trigger's `dir`, never a prop.
```
