# Breadcrumb

A composable trail of links to the current page: chevron or custom separators, optional icons, an ellipsis for collapsed steps, mirrored for RTL.

## Install

```bash
npx @smicolon/fasla-ui@latest add breadcrumb
```

- Packages it needs: `@radix-ui/react-slot`, `lucide-react`.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/breadcrumb.tsx`.

## Import and parts

Import from `@/components/ui/breadcrumb`: `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis`.

- Nest them as `Breadcrumb` (the `nav`) > `BreadcrumbList` (the `ol`) > `BreadcrumbItem` (an `li`) holding a `BreadcrumbLink` or, for the last step, a `BreadcrumbPage`.
- Put a `BreadcrumbSeparator` between items. It is an `li` of its own, a sibling of the items, not inside one. It draws a chevron; pass any icon as its child to replace it.
- `BreadcrumbEllipsis` stands for steps left out. It is not interactive. To reach the hidden steps, wrap it in a menu trigger (for example `DropdownMenuTrigger`) that lists them as links.
- Import `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator` and `BreadcrumbEllipsis` from `"@/components/ui/breadcrumb"`.

## Props

### `BreadcrumbLinkProps`

Also takes every prop of `React.ComponentPropsWithoutRef<"a">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `asChild` | `boolean` | no | Render the child element — a router's `Link`, say — as the link, with these styles and props merged onto it. |
| `icon` | `React.ReactNode` | no | Leading icon (Figma `Has-Icon`). Sized to 14px and coloured with `currentColor` on `foreground`, so pass an SVG icon with no size or colour of its own. Decorative: hidden from assistive technology. |

### `BreadcrumbPageProps`

Also takes every prop of `React.ComponentPropsWithoutRef<"span">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `icon` | `React.ReactNode` | no | Leading icon (Figma `Has-Icon`), as on `BreadcrumbLink`. |

## Variants and sizes

- There are no `variant` or `size` props. The text is `text-sm`; icons and separators are 14px.
- `BreadcrumbLink` and `BreadcrumbPage` take `icon` for a leading icon (an SVG with no size or colour of its own). Figma's With Badge and Outline Badge styles are not props: put a `Badge` inside the link and the page.
- The collapsed trail is written by hand: the first item, a `BreadcrumbEllipsis` item, then the last two. There is no `count` prop.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | Real pointer hover; nothing to set | A `BreadcrumbLink` changes from `muted-foreground` to `foreground`. |
| Keyboard focus | Real focus; nothing to set | A 2px outline in the `ring` colour, 2px off the link. Only links take focus. |
| Current page | Use `BreadcrumbPage` for the last step | Drawn in `foreground`, not a link, and marked `aria-current="page"`. |
| Disabled | None: a breadcrumb has no disabled state | Leave the step out, or show it as plain text. |
| Error | None: a breadcrumb has no error state | Show the error elsewhere on the page. |
| Loading | None: a breadcrumb has no loading state | Render the trail once its labels are known. |
| Wrapping | Real: the row runs out of room | The list wraps to a second line instead of overflowing, and a label too long for one line breaks. |

## Accessibility

- `Breadcrumb` is a `nav` landmark named "Breadcrumb" by default. Pass `aria-label` in the page's language on non-English pages.
- The trail is an ordered list. `BreadcrumbSeparator` is `role="presentation"` and `aria-hidden`, so screen readers hear only the steps.
- `BreadcrumbPage` has `aria-current="page"`. Leading icons are `aria-hidden`.
- `BreadcrumbEllipsis` hides its glyph and has a screen-reader label: "More", or "المزيد" when the nearest `lang` is Arabic.
- An icon-only link has no name: the user must add `aria-label` to the `BreadcrumbLink`.

## Right to left

- The row is in DOM order, so `dir="rtl"` on the page mirrors it. Write the steps in reading order and do not reverse them.
- The default chevron flips itself, by the chevron's own direction. A custom separator icon is not flipped: pass a symmetrical one (a slash), or flip it yourself.
- The source uses logical properties only. Do not add `rtl:` classes.

## Common mistakes

- Do not put `BreadcrumbSeparator` inside a `BreadcrumbItem`: it is an `li`, so it goes between items.
- Do not make the last step a `BreadcrumbLink`. Use `BreadcrumbPage`, so the current page is marked.
- Do not forget `href` on a `BreadcrumbLink`, or use `asChild` with the router's `Link` so it navigates.
- Do not leave the default `aria-label` on an Arabic page. Pass the Arabic name.
- Do not make the ellipsis a button by itself. Wrap it in a menu trigger that lists the hidden steps as links.

## Example

```tsx
import { Home } from "lucide-react"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export function ProductTrail() {
  return (
    <Breadcrumb aria-label="Breadcrumb">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="https://example.com/" icon={<Home />}>
            Home
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="https://example.com/products">Products</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Sample item</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: `Breadcrumbs`, 32 variants: Direction × Style × Count,
plus a `Has-Icon` boolean.

Composable, as shadcn's Breadcrumb is: the developer writes the trail, so
there is no `count` prop. Figma axis → code:
 - `Count` 2 / 3 / 4 → that many `BreadcrumbItem`s. `+4` is the collapsed
   trail: the first item, `BreadcrumbEllipsis`, then the last two.
 - `Style` Default → the chevron `BreadcrumbSeparator` draws on its own.
   Custom Separator → `<BreadcrumbSeparator><SlashIcon /></BreadcrumbSeparator>`.
   With Badge and Outline Badge are compositions: a Soft or Outline `Badge`
   inside each link and the page, not variants of this component.
 - `Has-Icon` → the `icon` prop on `BreadcrumbLink` and `BreadcrumbPage`.
 - `Direction` → the page's `dir`, never a prop. The row is in DOM order,
   so `dir="rtl"` mirrors it, and the one chevron is flipped in CSS. The
   flip reads the chevron's own direction (`:dir(rtl)`), not Tailwind's
   `rtl:`, which matches any `dir="rtl"` ancestor: an English island on an
   Arabic page would get a backwards chevron.

Measurements, all Figma's: a 10px gap (`spacing/2,5`) between items and
separators, 4px (`spacing/1`) between an icon and its label, 14px icons,
separators and ellipsis. Labels are `text-sm`, so the type ramp gives
Arabic its 24px line (English 20px) with no RTL class here.

Colours, all bound in Figma: links `muted-foreground`, the current page
`foreground`, and every icon, separator and the ellipsis `foreground`.
```
