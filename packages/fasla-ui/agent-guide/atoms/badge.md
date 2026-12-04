# Badge

A compact inline label for status, category or metadata: solid, soft and outline types in six semantic tones, with an optional icon, avatar and close button.

## Install

```bash
npx @smicolon/fasla-ui@latest add badge
```

- Packages it needs: `class-variance-authority`, `lucide-react`.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/badge.tsx`.

## Import and parts

Import from `@/components/ui/badge`: `Badge`, `badgeVariants`.

- `Badge` is one component and has no sub-parts: `import { Badge } from "@/components/ui/badge"`. It renders a `<span>`; the label is its children.
- `badgeVariants({ variant, tone, size, radius })` returns the same classes for another element.
- `icon` takes a leading icon element, `avatar` a leading image element (an `<img>`), and `onClose` adds a close button at the trailing edge. Icon and avatar can be used together.

## Props

### `BadgeProps`

Also takes every prop of `React.HTMLAttributes<HTMLSpanElement>`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `variant` | `"solid" \| "soft" \| "outline"` | no | Visual weight — Figma `Type`. Declared here rather than inherited from `VariantProps`, which widens every option with `\| null`. |
| `tone` | `Tone` | no | Semantic colour — Figma `Tone`. |
| `size` | `"sm" \| "md" \| "lg"` | no | Figma `Size`. |
| `radius` | `"rounded" \| "standard"` | no | Figma `Radius`: `rounded` is a pill, `standard` is `border radius/sm`. |
| `icon` | `React.ReactNode` | no | Leading icon. Sized to 12px and coloured with `currentColor`, so pass any SVG icon without size or colour of its own. Decorative: hidden from assistive technology. |
| `avatar` | `React.ReactNode` | no | Leading avatar — a single image. The badge owns its 12px size and circular clip; the child only supplies the picture, and its own `alt`. |
| `onClose` | `(event: React.MouseEvent<HTMLButtonElement>) => void` | no | Renders a close button at the trailing edge, and is called when it is pressed. |
| `closeLabel` | `string` | no | Accessible name for the close button — read by screen readers, never shown. Defaults to "Remove {label}" when the label is plain text, or "إزالة {label}" when the page's `lang` is Arabic; "Remove" / "إزالة" otherwise. |

## Variants and sizes

| Axis | Values | Default |
| --- | --- | --- |
| `variant` | `solid`, `soft`, `outline` | `solid` |
| `tone` | `primary`, `secondary`, `info`, `success`, `warning`, `destructive` | `primary` |
| `size` | `sm`, `md`, `lg` | `sm` |
| `radius` | `rounded`, `standard` | `rounded` |

- `variant` is `solid` (default), `soft` or `outline`. `tone` is `primary` (default), `secondary`, `info`, `success`, `warning` or `destructive`. Every variant works with every tone.
- `size` is `sm` (default), `md` or `lg`: minimum heights of 20, 22 and 26px. They are minimums, so Arabic text may grow the badge a little.
- `radius` is `rounded` (default; a pill) or `standard` (a small radius).
- There is no `default` or `destructive` variant name as in shadcn: the colour is the `tone`.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | None: a badge has no hover state | Nothing changes. Use a Button or a link if it must act. |
| Keyboard focus | Real focus (Tab) on the close button; needs `onClose` | A 1px ring 2px outside the badge in the tone's colour. A badge without `onClose` is not focusable. |
| Disabled | None: a badge has no disabled state | Not applicable. |
| Error | None: a badge has no error state | Use `tone="destructive"` to show a failed or dangerous status. |
| Loading | None: a badge has no loading state | Show a `Skeleton` in its place while the value loads. |
| Removable | `onClose` | A close button after the label; it calls `onClose` with the click event. |

## Accessibility

- The close button is a real `<button type="button">` with an accessible name. Without `closeLabel` the name is "Remove {label}" when the children are plain text, or "Remove" otherwise; it is the Arabic "إزالة" when the nearest `lang` is Arabic. Pass `closeLabel` to set it yourself, in the page's language.
- The `icon` is hidden from assistive technology, so it is decoration only; do not use an icon alone to carry meaning. The `avatar` is not hidden: give its `<img>` an `alt`.
- The close button's hit area is 24x24px although the glyph is 12px.
- A badge has no role of its own; colour alone must not be the only signal, so keep a text label.

## Right to left

- The row is a plain flex row in DOM order (icon, avatar, label, close), so `dir="rtl"` mirrors it by itself. Do not add `rtl:` classes.
- The close button's name follows the nearest `lang`, so an English island on an Arabic page stays English.
- Arabic text uses a taller line, so the badge grows from its minimum height; do not set a fixed height.

## Common mistakes

- Do not pass `variant="destructive"` or `"secondary"` as in shadcn: `variant` is `solid`, `soft` or `outline`; use `tone="destructive"`.
- Do not add `onClose` without a state change that removes the badge: the badge does not remove itself.
- Do not pass an icon with its own size or colour classes: the badge sets 12px and `currentColor`.
- Do not use `soft` or `outline` and hand-set text colours: the tone sets them.

## Example

```tsx
import { useState } from "react"
import { CheckIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export function Tags() {
  const [tags, setTags] = useState(["Design", "Research"])
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="soft" tone="success" icon={<CheckIcon />}>Paid</Badge>
      <Badge variant="outline" tone="destructive" size="md">Overdue</Badge>
      {tags.map((tag) => (
        <Badge
          key={tag}
          variant="soft"
          radius="standard"
          onClose={() => setTags((all) => all.filter((t) => t !== tag))}
        >
          {tag}
        </Badge>
      ))}
    </div>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Built against the Figma `Badge` set: Type × Tone × Size × Radius ×
Direction × Stats, 432 variants. Every colour below is the token the set binds.

Direction is not a prop. The row is a plain flex row in DOM order — icon,
avatar, label, close — so `dir="rtl"` on the page mirrors it into Figma's RTL
order (close, label, avatar, icon) with no RTL-specific class, and the type
ramp re-leads `text-xs` to Cairo's 20px line on its own.

Heights are minimums, not fixed. Figma pins md and lg to 22 and 26px, which
holds English (a 16px line) but squeezes Arabic's 20px line into md's padding.
Here RTL is allowed to grow: 24 / 24 / 28px against LTR's 20 / 22 / 26px.
```
