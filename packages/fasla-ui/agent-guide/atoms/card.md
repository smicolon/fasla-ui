# Card

A card component with header, content, and footer sections.

## Install

```bash
npx @smicolon/fasla-ui@latest add card
```

- Packages it needs: none.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/card.tsx`.

## Import and parts

Import from `@/components/ui/card`: `Card`, `CardHeader`, `CardFooter`, `CardTitle`, `CardDescription`, `CardContent`.

- `import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"`.
- `Card` is the surface: a `<div>` with a border, the card background and a shadow. Nest `CardHeader` (holding `CardTitle` and `CardDescription`), then `CardContent`, then `CardFooter`.
- Every part is a plain `<div>` that takes `className`, a ref and any div attribute. All parts are optional; use only the ones you need.
- `CardFooter` is a flex row (`items-center`) for actions such as Buttons.

## Props

This atom has no props interface of its own: it takes the props of the element underneath (see the parts above).

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | None: a card has no hover state | Nothing changes. Add a hover style yourself only if the whole card is a link. |
| Keyboard focus | None: a card is not focusable | Make a real link or button inside it focusable; do not put `tabIndex` on the card. |
| Disabled | None: a card has no disabled state | Not applicable. |
| Error | None: a card has no error state | Show an `Alert` inside `CardContent`, or an error message for the field. |
| Loading | None: a card has no loading state | Put `SkeletonCard` or `Skeleton` blocks inside the card while it loads. |

## Accessibility

- A card has no role and no landmark. `CardTitle` is a `<div>`, not a heading: if the title must be in the heading outline, put a heading element inside it.
- If the whole card acts as one link, put one real link inside it; do not make the `<div>` clickable without a role and keyboard handling.
- Text uses `card-foreground` on the `card` colour, so contrast follows the theme.

## Right to left

- `CardHeader` is a column and `CardContent` is a block, so they follow the page direction by themselves.
- `CardFooter` is a flex row in DOM order, so `dir="rtl"` reverses its buttons. No `rtl:` classes are needed.
- The padding is the same on both sides.

## Common mistakes

- Do not expect `CardTitle` to be an `<h3>`: it is a `<div>`. Put a heading inside it when a heading is needed.
- Do not write the card's border, radius or shadow with classes: it already has them. Override only with `className`.
- Do not put `CardContent` before `CardHeader`: its top padding is removed (`pt-0`), so it expects a header or other content above it.
- Do not nest a Card in a Card to make sections: use plain blocks, or a thin border between them (there is no Separator atom).

## Example

```tsx
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function PlanCard() {
  return (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Starter plan</CardTitle>
        <CardDescription>For small teams getting going.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm">Up to 5 members and 3 projects.</p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button>Choose plan</Button>
        <Button variant="outline">Compare</Button>
      </CardFooter>
    </Card>
  )
}
```
