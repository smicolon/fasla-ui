# Pagination

A composable row of page links built on Button: Previous and Next with a label or icon only, an ellipsis for skipped pages, three variants, two shapes and four sizes, mirrored for RTL.

## Install

```bash
npx @smicolon/fasla-ui@latest add pagination
```

- Packages it needs: `lucide-react`.
- Other Fasla UI components it needs (installed with it): `button`.
- Installs to: `components/ui/pagination.tsx`.

## Import and parts

Import from `@/components/ui/pagination`: `Pagination`, `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis`.

- Nest them as `Pagination` (the `nav`) > `PaginationContent` (the `ul`) > `PaginationItem` (an `li`) holding one of `PaginationLink`, `PaginationPrevious`, `PaginationNext` or `PaginationEllipsis`.
- `PaginationLink` is one page; its text is the page number. Give it `isActive` on the current page.
- `PaginationPrevious` and `PaginationNext` draw a label and a chevron. `iconOnly` keeps the chevron alone.
- Import all of them from `"@/components/ui/pagination"`. The file also installs the `button` component, which every part uses.

## Props

### `PaginationProps`

Also takes every prop of `React.ComponentPropsWithoutRef<"nav">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `variant` | `"default" \| "solid" \| "outlined"` | no | Figma `Variants`. `default`: Ghost pages and a Solid current page. `solid`: Soft pages and a Solid current page. `outlined`: Outline pages and a Soft current page, with Outline Previous and Next. |
| `shape` | `"square" \| "rounded"` | no | Figma `Shape`: `square` is Button's standard radius, `rounded` its full radius. |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | no | Figma `size`: the Button size of every part, 26, 32, 36 or 40px tall. |

### `PaginationLinkProps`

Also takes every prop of `PaginationAnchorProps`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `isActive` | `boolean` | no | The page the reader is on. Marks it `aria-current="page"` and draws it in the current-page look. |

### `PaginationStepProps`

Also takes every prop of `PaginationAnchorProps`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `text` | `React.ReactNode` | no | The label. Defaults to the page's language: "Previous" / "Next", or "السابق" / "التالي" under an Arabic `lang`. |
| `iconOnly` | `boolean` | no | Figma `Next - Pre icon button`: the chevron alone, in Icon Button's square. The label is kept for screen readers. |

## Variants and sizes

- `variant` goes on `Pagination` and every part inside takes it: `default` (ghost pages, solid current page), `solid` (soft pages, solid current page), `outlined` (outline pages, soft current page, outline Previous and Next). Default `default`.
- `shape` is `square` (Button's standard radius) or `rounded` (its full radius). Default `square`.
- `size` is `xs`, `sm`, `md` or `lg`: 26, 32, 36 or 40px tall. Default `md`. Set it once on `Pagination`, not on the parts.
- The parts are Fasla's Button, so Button's states, focus ring and radius apply. A page number is 14px at every size and a wide number (100) widens its box.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | Real pointer hover; nothing to set | Button's own hover for the chosen `variant`. |
| Keyboard focus | Real focus; nothing to set | Button's visible focus ring on the link. |
| Current page | `isActive` on `PaginationLink` | The current-page look for the variant, with `aria-current="page"`. In Windows high contrast it uses the system selection colours. |
| Disabled | `disabled` on `PaginationLink`, `PaginationPrevious` or `PaginationNext` | Dimmed, `aria-disabled`, out of the tab order, and ignores clicks. Use it on Previous on the first page and Next on the last. |
| Error | None: pagination has no error state | Show the error in the list the pages control. |
| Loading | None: pagination has no loading state | Disable the parts while the page loads, or keep them as they are. |
| Ellipsis | `PaginationEllipsis` in an item | A non-interactive three-dot mark in the `primary` colour, sized to the box of the current `size`. |

## Accessibility

- `Pagination` is a `nav` landmark named "Pagination" by default. Pass `aria-label` in the page's language on other languages.
- Only the current page has `aria-current="page"`. The row is a list, so screen readers count the items.
- Previous and Next read "Previous" and "Next", or "السابق" and "التالي" under an Arabic `lang`. With `iconOnly` the label stays for screen readers. `PaginationEllipsis` reads "More pages" or "مزيد من الصفحات".
- A link needs an `href`. Without one, and without `asChild` or `disabled`, the component warns in the console in development.
- A disabled part is `aria-disabled` and skipped by Tab.

## Right to left

- The row is in DOM order, so `dir="rtl"` mirrors it: write the pages 1, 2, 3 in reading order. Previous and Next swap sides by themselves.
- The chevrons flip by their own direction so each points outward.
- Write page numbers in Western digits (1, 2, 3) on Arabic pages too: the source says so.
- The source uses logical properties only. Do not add `rtl:` classes.

## Common mistakes

- Do not leave out `href`. Give it a URL, or use `asChild` with a router's `Link` or a `<button>` that changes state on click.
- Do not set `variant`, `shape` or `size` on a part. Set them on `Pagination`, so the row stays one look.
- Do not mark more than one page `isActive`.
- Do not make the ellipsis clickable. It is not interactive; link the pages around it.
- Do not use Eastern Arabic digits for page numbers, and pass `aria-label` in Arabic on Arabic pages.

## Example

```tsx
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

export function ResultPages() {
  return (
    <Pagination variant="outlined" shape="rounded" aria-label="Pagination">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="https://example.com/results?page=1" disabled />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="https://example.com/results?page=1" isActive>
            1
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="https://example.com/results?page=2">2</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="https://example.com/results?page=9">9</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="https://example.com/results?page=2" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: `Pagination`, 48 variants: Direction × size ×
Variants × Shape, plus the `Next - Pre button` and `Next - Pre icon button`
booleans; and `Pagination Ellipsis`, one per size.

Composable, with shadcn's part names. Figma axis → code:
 - `Variants` Default / Solid / Outlined → `variant` on `Pagination`.
 - `Shape` Square / Rounded → `shape`: Button's `standard` and `rounded` radius.
 - `size` xs / sm / md / lg → `size`. Figma's default is xs, the smallest;
   the code's is md, as on Button and Input.
 - `Next - Pre button` → `PaginationPrevious` and `PaginationNext`, a label
   and a chevron. `Next - Pre icon button` → the same parts with `iconOnly`.
 - `Direction` → the page's `dir`, never a prop. The row is in DOM order,
   so `dir="rtl"` mirrors it, and each chevron flips to point outward. The
   flip reads the chevron's own direction (`:dir(rtl)`), not Tailwind's
   `rtl:`, which matches any `dir="rtl"` ancestor.

Every link, Previous and Next is Fasla's Button, so the colours, states,
focus ring and radius are the Button's own; nothing is restyled here. Each
`variant` is Figma's choice of Button Type, all in the Primary style:

  variant pages current page Previous / Next
  default Ghost Solid Ghost
  solid Soft Solid Ghost
  outlined Outline Soft Outline

Page links are Icon Buttons with a number in place of the icon: Figma's
`Tailwind En/SM/Medium`, 14px at every size. Every gap is `spacing/1`, 4px.
```
