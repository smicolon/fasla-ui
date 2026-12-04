# Avatar

A user's photo, initials or icon, in three sizes and two radii, with an optional border and presence dot. Falls back from photo to initials to icon on its own.

## Install

```bash
npx @smicolon/fasla-ui@latest add avatar
```

- Packages it needs: `class-variance-authority`, `lucide-react`.
- Other Fasla UI components it needs (installed with it): `status-indicator`.
- Installs to: `components/ui/avatar.tsx`.

## Import and parts

Import from `@/components/ui/avatar`: `Avatar`, `avatarVariants`.

- `Avatar` is one component and has no sub-parts: `import { Avatar } from "@/components/ui/avatar"`. It renders a `<span>` and takes the photo as `src`, not as a child.
- `avatarVariants({ size, radius, border })` returns the classes of the inner box; you rarely need it.
- The status dot is built in (`status`). It uses the `StatusIndicator` atom, which the install brings with it.

## Props

### `AvatarProps`

Also takes every prop of `Omit<React.HTMLAttributes<HTMLSpanElement>, "children">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `variant` | `"image" \| "initials" \| "icon"` | no | Figma `Style` — named `variant`, as Badge names Figma's Type, so React's inline `style` stays available. `image` shows the photo, falling back to initials, then the icon. `initials` always shows the initials (the icon if there is no name); `icon` always shows the icon. |
| `size` | `"32" \| "24" \| "12"` | no | Figma `Size`, in px. |
| `radius` | `"standard" \| "rounded"` | no | Figma `Radius`: `standard` is `border radius/md` (`xs` at 12), `rounded` a circle. |
| `border` | `boolean` | no | Figma `Border`: a `ring` stroke inside the edge. |
| `src` | `string` | no | The photo, for `variant="image"`. While it loads, or if it fails, the avatar shows its fallback. |
| `srcSet` | `ImgAttributes["srcSet"]` | no | Passed to the `<img>`: responsive sources for sharper photos on dense screens. |
| `sizes` | `ImgAttributes["sizes"]` | no | Passed to the `<img>`, alongside `srcSet`. |
| `loading` | `ImgAttributes["loading"]` | no | Passed to the `<img>`. `"lazy"` defers photos below the fold, as in a long list. |
| `decoding` | `ImgAttributes["decoding"]` | no | Passed to the `<img>`. |
| `crossOrigin` | `ImgAttributes["crossOrigin"]` | no | Passed to the `<img>`, for photos served from another origin. |
| `referrerPolicy` | `ImgAttributes["referrerPolicy"]` | no | Passed to the `<img>`. |
| `name` | `string` | no | The person's name. It is the photo's `alt`, the source of the initials — the first letters of the first and last words, one letter at size 12 — and the accessible name of every variant. Pass `""` when a label beside the avatar already names the person. |
| `status` | `Status` | no | Shows the status dot. Off unless set: a dot on every avatar would claim presence nobody measured. Its name — "Online" / "متصل" and so on — follows the page language. |
| `statusLabel` | `string` | no | Overrides the dot's accessible name. Pass `""` to silence it, as `name=""` silences the avatar. |

## Variants and sizes

| Axis | Values | Default |
| --- | --- | --- |
| `size` | `32`, `24`, `12` | `32` |
| `radius` | `standard`, `rounded` | `standard` |
| `border` | `true`, `false` | `false` |

- `variant` is `image` (default), `initials` or `icon`. `image` shows the photo when `src` loads; while it loads or if it fails it shows initials from `name`, then the user icon if there is no name. `initials` and `icon` show that content whatever else is passed.
- `size` is the string `"32"` (default), `"24"` or `"12"`, in pixels: write `size="24"`, not `size={24}`. Initials are two letters at 32 and 24 and one letter at 12.
- `radius` is `standard` (default; a rounded square) or `rounded` (a circle). `border` is a boolean: a ring drawn inside the edge, over the photo (2px at 32, 1px at 24 and 12).
- `status` is `online`, `away`, `busy` or `offline`. No dot unless it is set. The dot is 8px at 32 and 24 and 4px at 12; on `standard` at 32 and 24 it hangs 2px past the end and bottom edges, otherwise it sits flush in the corner.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | None: an avatar has no hover state | Nothing changes on hover. Wrap it in a link or button if it must be clickable. |
| Keyboard focus | None: an avatar is not focusable | Put it inside a link or button and style that element's focus. |
| Disabled | None: an avatar has no disabled state | Not applicable; disable the control around it. |
| Error | Real image failure (a `src` that does not load); nothing to set | The photo is dropped and the fallback shows: initials from `name`, then the user icon. |
| Loading | `src` set and not yet loaded; nothing to set | The fallback (initials or icon on a `muted` fill) shows until the photo loads, then the photo replaces it. A new `src` or `srcSet` starts again from the fallback. |
| Status | `status="online" \| "away" \| "busy" \| "offline"` | A coloured dot on the end-bottom corner, named for screen readers. |
| Border | `border` | A ring in the `ring` colour inside the edge. |

## Accessibility

- `name` is the photo's `alt`, the source of the initials, and the accessible name of every variant. Without a photo the name is carried by hidden text; the visible initials and the icon are `aria-hidden`.
- Pass `name=""` when a label beside the avatar already names the person, so it is not read twice. Without any `name` the avatar has no accessible name.
- The status dot has a name that follows the page language ("Online" / "متصل" and so on). Override it with `statusLabel`, or pass `statusLabel=""` to silence it when text beside it already says the status.
- While the photo loads the `<img>` is hidden from assistive technology and has an empty `alt`; it takes the name only once shown.

## Right to left

- The status dot sits on the logical end corner, so `dir="rtl"` moves it to the bottom-left with no extra class.
- Initials come from the first letters of the first and last words. Arabic has no case, and its two initials are joined as in the design.
- The type ramp re-leads Arabic initials on its own. The user icon is symmetrical and does not flip.

## Common mistakes

- Do not write `size={32}`: `size` is the string `"32"`, `"24"` or `"12"`.
- Do not pass the photo as a child: use `src` (and `name`). Children are not accepted.
- Do not leave out `name` on a photo avatar: the image has no alt and the avatar has no accessible name. Use `name=""` only when the person is named next to it.
- Do not set `status` on every avatar by default: the dot claims presence. Set it only from real data.
- Do not use the old shadcn parts (`AvatarImage`, `AvatarFallback`): this atom does not export them.

## Example

```tsx
import { Avatar } from "@/components/ui/avatar"

export function Team() {
  return (
    <div className="flex items-center gap-3">
      <Avatar src="https://example.com/alex.jpg" name="Alex Doe" status="online" />
      <Avatar name="Sam Roe" radius="rounded" border />
      <Avatar variant="icon" size="24" name="Guest" />
      <Avatar variant="initials" size="12" name="Alex Doe" />
    </div>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Built against the Figma `Avatar` set: Direction × Radius × Style ×
Border × Size, 72 variants, plus the `Status Indicator` boolean. Every colour
and radius below is the token the set binds.

`variant` is Figma's Style. `image`, the default, shows the photo when `src`
loads, and while it loads or if it fails falls back to initials from `name`,
then to the user icon when there is no name either — so the avatar is never
empty. `initials` and `icon` show that content whatever else is passed.

Direction is not a prop either. The dot sits on the logical end corner, so
`dir="rtl"` moves it to the bottom-left with no RTL-specific class, and the
type ramp re-leads the initials to Cairo's line on its own.
```
