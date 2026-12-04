# Skeleton

Loading placeholders that replace shadcn's Skeleton: a plain block plus text, avatar, list item and card shapes that stay still under reduced motion.

## Install

```bash
npx @smicolon/fasla-ui@latest add skeleton
```

- Packages it needs: none.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/skeleton.tsx`.

## Import and parts

Import from `@/components/ui/skeleton`: `Skeleton`, `SkeletonText`, `SkeletonAvatar`, `SkeletonListItem`, `SkeletonCard`.

- `import { Skeleton, SkeletonText, SkeletonAvatar, SkeletonListItem, SkeletonCard } from "@/components/ui/skeleton"`.
- `Skeleton` is one block (a `<div>`): size it with `className`, for example `h-4 w-48`. It has no size of its own.
- `SkeletonText` is `lines` full-width 16px bars (default 2), 8px apart.
- `SkeletonAvatar` is a 48px circle. `SkeletonListItem` is an avatar and `lines` text bars in a row. `SkeletonCard` is a 122px media block above `lines` text bars, with no border or background, so it can sit inside a `Card`.

## Props

### `SkeletonProps`

Also takes every prop of `React.HTMLAttributes<HTMLDivElement>`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `variant` | `"default" \| "circular" \| "rectangular"` | no | The shape of the skeleton |
| `animate` | `boolean` | no | Whether to animate the skeleton |

## Variants and sizes

- `Skeleton` `variant` is `default` (small radius), `circular` (full) or `rectangular` (square corners). The compositions do not take a `variant`; it is dropped and never reaches the DOM.
- `animate` (default `true`) turns the pulse on or off. On a composition it reaches every block inside. The pulse only runs when the user has not asked for reduced motion.
- `lines` (default 2) is on `SkeletonText`, `SkeletonListItem` and `SkeletonCard`.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | None: a skeleton has no hover state | Nothing changes. |
| Keyboard focus | None: a skeleton is not focusable | Not applicable. |
| Disabled | None: a skeleton has no disabled state | Not applicable. |
| Error | None: a skeleton has no error state | Replace the skeleton with the real error message when loading fails. |
| Loading | The skeleton itself is the loading state; `animate` controls the pulse | A `secondary` block that pulses. `animate={false}` shows it still. |

## Accessibility

- Every skeleton and composition is `aria-hidden`, so a screen reader hears nothing from them.
- Announce the loading on the region instead: set `aria-busy="true"` on the container while loading, and remove it when the content arrives.
- The pulse is behind `motion-safe:`, so it stops under `prefers-reduced-motion`.

## Right to left

- The compositions use flex in DOM order, so in `dir="rtl"` the avatar of `SkeletonListItem` moves to the right with no `rtl:` classes.
- Text bars are full width and symmetrical, so nothing else changes.

## Common mistakes

- Do not forget to size a bare `Skeleton`: without `h-*` and `w-*` it has no height and does not show.
- Do not leave the skeleton in place after loading: render the real content instead, and keep the same sizes so the layout does not jump.
- Do not pass `variant` to `SkeletonText`, `SkeletonListItem` or `SkeletonCard`: it is ignored. Use `Skeleton` for shapes.
- Do not rely on the skeleton for the announcement: it is `aria-hidden`. Set `aria-busy` on the loading region.

## Example

```tsx
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton, SkeletonCard, SkeletonListItem } from "@/components/ui/skeleton"

export function LoadingView() {
  return (
    <div aria-busy="true" className="flex flex-col gap-4">
      <SkeletonListItem lines={2} />
      <Skeleton className="h-4 w-48" />
      <Skeleton variant="circular" className="size-10" />
      <Card className="w-80">
        <CardContent className="pt-6">
          <SkeletonCard lines={3} />
        </CardContent>
      </Card>
    </div>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Skeleton — a loading placeholder that stands in for content until it arrives.

Matches the Figma set (Skeleton):
- every block is `secondary`, the token Figma binds (`theme/secondary`),
  solid rather than a tint, so it reads the same on any surface;
- bars are 16px tall with a 4px radius, stacked 8px apart;
- the list item puts a 48px circle 16px before its lines;
- the card puts a 122px media block 16px above its lines.

Blocks are decorative, so each is `aria-hidden`. Announce loading on the
region that is loading instead, with `aria-busy="true"`.

The pulse is Tailwind's built-in `animate-pulse`, behind `motion-safe:`, so
it stops when the user has asked for reduced motion.

Every composition lays out with flex and logical order only, so in RTL the
circle moves to the inline start (the right) with no `rtl:` overrides.
```
