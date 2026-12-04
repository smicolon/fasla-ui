# Button

A button in five types (solid, soft, outline, ghost, link) and three tones, four sizes and the matching icon-button sizes, two radii, and a loading state.

## Install

```bash
npx @smicolon/fasla-ui@latest add button
```

- Packages it needs: `@radix-ui/react-slot`, `class-variance-authority`, `lucide-react`.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/button.tsx`.

## Import and parts

Import from `@/components/ui/button`: `Button`, `buttonVariants`.

- `Button` is one element. `buttonVariants({ variant, tone, size, radius })` returns the same classes for another element, such as a link.
- `asChild` renders its only child (a link, a router link) with the button's look and behaviour instead of a `<button>`.

## Props

### `ButtonProps`

Also takes every prop of `React.ButtonHTMLAttributes<HTMLButtonElement>`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `tone` | `"primary" \| "secondary" \| "destructive"` | no | Figma `Style`. Each variant has its own default: Primary for `default`, `link` and `soft`, Secondary for `outline` and `ghost`. |
| `variant` | `"default" \| "secondary" \| "destructive" \| "outline" \| "ghost" \| "link" \| "soft"` | no | Figma `Type`: `default` is Solid; `outline`, `ghost`, `soft` and `link` are the other four. shadcn's `secondary` and `destructive` still work: they are Solid in the Secondary and Destructive tones. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "icon-xs" \| "icon-sm" \| "icon-md" \| "icon-lg" \| "default" \| "icon"` | no | Figma `Size`: `xs` 26px, `sm` 32px, `md` 36px, `lg` 40px. The `icon-*` sizes are Icon Button, square at the same heights, and need an accessible name — `aria-label` or visually hidden text. shadcn's `default` and `icon` still work as `md` and `icon-md`. |
| `radius` | `"standard" \| "rounded"` | no | Figma `Radius`: `standard` is `border radius/md`, `rounded` is a pill. |
| `asChild` | `boolean` | no | Renders its only child instead of a `<button>`, with the button's styles. |
| `loading` | `boolean` | no | Shows a spinner, disables the button and announces `loadingLabel`. |
| `loadingLabel` | `string` | no | Screen-reader text announced while loading |

## Variants and sizes

| Axis | Values | Default |
| --- | --- | --- |
| `type` | `solid`, `soft`, `outline`, `ghost`, `link` | `solid` |
| `tone` | `primary`, `secondary`, `destructive` | `primary` |
| `size` | `xs`, `sm`, `md`, `lg`, `icon-xs`, `icon-sm`, `icon-md`, `icon-lg` | `md` |
| `radius` | `standard`, `rounded` | `standard` |

- `variant` picks the type: `default` is solid, `secondary` and `destructive` are solid in those tones, `outline`, `ghost`, `soft` and `link` are the other four. `tone` (`primary`, `secondary`, `destructive`) reaches the other colour of a type, so `variant="outline" tone="destructive"` is an outline destructive button. Each variant has its own default tone.
- `size` `xs`, `sm`, `md`, `lg` are 26, 32, 36 and 40px high. The `icon-*` sizes are square at the same heights and hold one 16px icon and no label.
- shadcn's `default` and `icon` sizes still work: they are `md` and `icon-md`. Write `md` and `icon-md` in new code.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | Real pointer hover; nothing to set | Solid, link: fades to 90%. Outline and ghost: a tinted fill. Soft: a deeper tint. |
| Pressed | Real press; nothing to set | Solid fades to 80%; secondary, outline and ghost add a translucent fill. |
| Keyboard focus | Real focus (Tab); nothing to set | A 2px ring in the `ring` colour, 2px outside the button. Only on keyboard focus. |
| Disabled | `disabled` (or `aria-disabled` on a slotted link) | Half opacity, no pointer events. A disabled slotted link also leaves the tab order and cannot navigate. |
| Loading | `loading`, with `loadingLabel` for the words a screen reader announces (default "Loading") | A spinner before the label and the button disabled. An icon button shows the spinner instead of its icon. Pass `loadingLabel` in the page's language. |
| Error | None: a button has no error state | Use `variant="destructive"` or `tone="destructive"` for a dangerous action, and show the error next to the form, not on the button. |

## Accessibility

- An icon-only button (`size` starting `icon-`) needs an accessible name: `aria-label`, or visually hidden text inside it. In development the button warns once if it has none.
- `loading` writes a `role="status"` text with `loadingLabel`, so the change is announced even when `aria-label` names the button.
- A slotted child (`asChild`) that is disabled or loading gets `aria-disabled`, `tabIndex=-1` and a blocked click. A slotted loading child is also marked `aria-busy`.
- Focus is visible on keyboard focus only, and in forced-colours (Windows high contrast) the button keeps a border and a system focus outline.
- Animations stop under `prefers-reduced-motion`.

## Right to left

- Direction is not a prop. The row is a plain flex row in DOM order, so the page's `dir="rtl"` mirrors the icon and the label by itself.
- Put an icon before or after the label in the order you want it to read; do not flip it with `rtl:` classes. A directional icon (an arrow) needs its own mirrored glyph in RTL.
- The type ramp re-leads Arabic text to Cairo's line height on its own; do not set a line height on the button.

## Common mistakes

- Do not write `size="icon"` without an `aria-label`.
- Do not use `disabled` on a link: use `asChild` with `loading` or `disabled`, which sets `aria-disabled`.
- Do not set colours by hand with class names: pick `variant` and `tone`.

## Example

```tsx
import { ArrowRightIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Actions() {
  return (
    <div className="flex items-center gap-2">
      <Button>Save changes</Button>
      <Button variant="outline" tone="destructive">Delete</Button>
      <Button size="icon-md" variant="ghost" aria-label="Next page">
        <ArrowRightIcon />
      </Button>
      <Button loading loadingLabel="Saving">Save changes</Button>
      <Button asChild variant="link">
        <a href="https://example.com/help">Help</a>
      </Button>
    </div>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Built against the Figma `Button` set (1,200 variants) and `Icon
Button` set (480 variants): Type × Style × Size × State × Radius,
plus Direction on Button. Every colour below is the token the sets bind.

`variant` keeps shadcn's names, each pinned to one Figma Type and Style, and
adds Figma's Soft. `tone` reaches the other Styles of a Type, so
`variant="outline" tone="destructive"` is Outline/Destructive.

The icon sizes are Figma's Icon Button: the same Types, Styles and states,
square, with one 16px icon and no label.

Direction is not a prop. The row is a plain flex row in DOM order, so
`dir="rtl"` on the page mirrors it into Figma's RTL variant, and the type
ramp re-leads the label to Cairo's line on its own.
```
