# Fasla Logo

The Fasla logo: the English and Arabic lockups and the icon on its own. The lockup follows the page's direction by default; the wordmark follows the theme.

## Install

```bash
npx @smicolon/fasla-ui@latest add fasla-logo
```

- Packages it needs: none.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/fasla-logo.tsx`.

## Import and parts

Import from `@/components/ui/fasla-logo`: `FaslaLogo`.

- Import `FaslaLogo`. It is one component with no parts: `<FaslaLogo />`.
- `FaslaLogo` draws an inline SVG. The red mark has fixed brand colours; the wordmark follows the text colour (`text-primary` by default).
- It is not interactive. To make it a link, wrap it in your own `<a>` and keep the logo's `title` as the link's name.

## Props

### `FaslaLogoProps`

Also takes every prop of `React.SVGProps<SVGSVGElement>`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `variant` | `"lockup" \| "icon"` | no | Figma `Logo Icon Only`: the full lockup, or the red mark alone. |
| `direction` | `"auto" \| "ltr" \| "rtl"` | no | Figma `Direction`: the English lockup ("fasla") or the Arabic one («فاصلة»). `auto` follows the page's `dir`. The icon is the same in both. |
| `title` | `string` | no | The accessible name. Pass "" when text beside the logo already names it. |

## Variants and sizes

- `variant`: `lockup` (default) is the mark plus the word; `icon` is the red mark alone, the same in both directions.
- `direction`: `auto` (default) follows the page's `dir`; `ltr` forces the English lockup ("fasla"); `rtl` forces the Arabic lockup. The Arabic lockup is its own drawing, with the mark on the right.
- With `auto`, the component renders both drawings and CSS shows the one that matches the nearest `dir`, so server and client HTML agree. Both carry your `className`.
- Size: 44px tall by default (`h-11`), width follows. Set the height with `className` (`h-6`, `h-8`), never the width.
- Colour: only the wordmark changes. Use a text colour class such as `text-foreground-inverse` on a dark band. The red mark stays red.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | None: the logo is a static image | If it is a link, style the link. |
| Keyboard focus | None: the SVG sets `focusable="false"` | Focus belongs to the link you wrap around it. |
| Disabled | None: the logo is not a control | Nothing to set. |
| Error | None: the logo has no error state | Nothing to set. |
| Loading | None: the logo has no loading state | Render the logo itself; it is inline and needs no loading. |

## Accessibility

- The SVG has `role="img"` and `aria-label` from `title`, which defaults to "Fasla".
- Pass `title=""` when text beside the logo already names it: the SVG is then `aria-hidden`. Do this when the logo sits inside a link that has its own text.
- In `auto` direction the hidden drawing is `display: none`, so a screen reader reads the logo once.
- The user should translate `title` if the page is not in English.

## Right to left

- The logo never mirrors. `direction="auto"` swaps to the Arabic lockup (a separate drawing) when the nearest `dir` is `rtl`.
- It uses Tailwind's `rtl:` variant for the swap, so `dir="rtl"` must be on an ancestor (the page, usually).
- Use `direction="ltr"` or `"rtl"` to pin one lockup on a page of the other language. The `icon` is the same in both.

## Common mistakes

- Do not size it with `w-*`: set the height (`h-8`) and let the width follow the proportions.
- Do not flip the logo with `-scale-x-100` or `rtl:` classes for Arabic: use `direction`, which swaps to the real Arabic drawing.
- Do not recolour the red mark with a class: only the wordmark takes the text colour.
- Do not leave the default `title` when the logo sits next to the word "Fasla" in a link: pass `title=""` so it is not read twice.
- Do not redraw the logo from an image or a font: use this component.

## Example

```tsx
import { FaslaLogo } from "@/components/ui/fasla-logo"

export function SiteHeader() {
  return (
    <header className="flex items-center justify-between p-4">
      <a href="/" aria-label="Home">
        <FaslaLogo title="" className="h-8" />
      </a>
      <FaslaLogo variant="icon" className="h-6" />
    </header>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Built from the Figma `Fasla Logo` set: the lockup in each
direction and the icon on its own, with the paths exported from Figma.

- `lockup`, English: the red mark, then "fasla" (273×88).
- `lockup`, Arabic: the red mark on the right, where Arabic starts, then
  «فاصلة» (307×88).
- `icon`: the red mark alone (88×88), the same in both directions.

The mark is brand artwork, so its red and white are written out; the
wordmark is `primary`, as Figma binds it, so it reads in dark mode too. The
logo never mirrors: the Arabic lockup is its own drawing.
```
