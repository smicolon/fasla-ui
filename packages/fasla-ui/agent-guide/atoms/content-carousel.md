# Content Carousel

A horizontal card browser with previous and next arrows, showing one, two or three content slots per view.

## Install

```bash
npx @smicolon/fasla-ui@latest add content-carousel
```

- Packages it needs: `lucide-react`.
- Other Fasla UI components it needs (installed with it): `button`, `carousel`.
- Installs to: `components/ui/content-carousel.tsx`.

## Import and parts

Import from `@/components/ui/content-carousel`: `ContentCarousel`, `ContentCarouselItem`, `ContentCarouselPrevious`, `ContentCarouselNext`.

- Nest them as `ContentCarousel` > `ContentCarouselItem` (one per card). The root draws the previous arrow, the track and the next arrow itself; do not add them.
- `ContentCarouselItem` is a bordered card slot with no padding. Put an image edge to edge, or give your own content its padding.
- `ContentCarouselPrevious` and `ContentCarouselNext` are exported for custom layouts. They read the surrounding carousel, so they work only inside a `ContentCarousel` (or a `Carousel` from the `carousel` atom).
- It builds on the `carousel` and `button` atoms. The arrows are `Button` (outline, `icon-sm`, rounded).

## Props

### `ContentCarouselProps`

Also takes every prop of `React.HTMLAttributes<HTMLDivElement>`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `itemsPerView` | `1 \| 2 \| 3` | no | Figma's `Type` axis: how many cards share the view. Declared as a literal union rather than derived, so `4` is a type error, not a layout surprise. |
| `activeIndex` | `number` | no | The controlled index of the first visible card. |
| `defaultActiveIndex` | `number` | no | The card to start on when the index is uncontrolled. |
| `onActiveIndexChange` | `(index: number) => void` | no | Called whenever the first visible card changes. |
| `previousLabel` | `string` | no | Accessible name for the previous arrow. |
| `nextLabel` | `string` | no | Accessible name for the next arrow. |
| `children` | `React.ReactNode` | yes | - |

### `ContentCarouselItemProps`

Also takes every prop of `React.HTMLAttributes<HTMLDivElement>`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | no | - |

Props the script cannot list (they come from the library underneath):

- `aria-label` (string): names the whole carousel. The root is a `region`, so give it one.
- `className` goes on the root row. Other root props (`activeIndex`, `defaultActiveIndex`, `onActiveIndexChange`) are in the props table and come from the `carousel` atom.

## Variants and sizes

- `itemsPerView` is `1`, `2` or `3` (default `1`). It sets how many cards share the view; the cards split the width less the 16px gaps. Any other number is a type error, and at run time it falls back to `1`.
- Active card: `defaultActiveIndex` (uncontrolled) or `activeIndex` with `onActiveIndexChange` (controlled). The index is the first visible card.
- The arrows move one card at a time. The last stop is the last full view, not the last card: with three cards and `itemsPerView={2}`, Next stops after the second card starts the view.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | Real pointer hover; nothing to set | The arrows take the outline `Button`'s hover look. The cards have none. |
| Pressed | Real interaction | The arrows take the `Button`'s pressed look. |
| Keyboard focus | Real focus; nothing to set | The arrows and the track show the `Button`'s and the carousel's visible focus ring. |
| Disabled | Automatic at the ends; nothing to set | Previous is disabled on the first card and Next on the last full view, shown at 50%. Both are disabled when every card already fits. |
| Active card | `defaultActiveIndex`, or `activeIndex` and `onActiveIndexChange` | The track scrolls to the card and the arrows update. |
| Error | None: the carousel has no error state | Show the message outside the carousel. |
| Loading | None: the carousel has no loading state | Render skeletons inside the `ContentCarouselItem`s. |

## Accessibility

- The root is a `region` with role description "carousel". The cards are slide groups named "N / M", from the `carousel` atom.
- The arrows are real buttons named "Previous" and "Next". Set `previousLabel` and `nextLabel` for another language; the icons are `aria-hidden`.
- The track is a tab stop. ArrowLeft, ArrowRight, Home and End work from anywhere inside, and the arrow keys follow the computed direction.
- The user must give the `ContentCarousel` an `aria-label`, and translate `previousLabel` and `nextLabel`.

## Right to left

- The arrows swap sides because the row is a flex row, and the track scrolls from the right under `dir="rtl"`.
- The arrow icons mirror themselves in RTL (`[&:dir(rtl)]:-scale-x-100`), so Previous still points back along the line.
- The cards use logical properties only. The keyboard arrows swap meaning in RTL.

## Common mistakes

- Do not use `CarouselItem` as the child: use `ContentCarouselItem`, which draws the card and sets the width from `itemsPerView`.
- Do not add your own arrows: the root already has them. Use `previousLabel` and `nextLabel` to rename them.
- Do not pass `itemsPerView={4}`: only 1, 2 and 3 exist.
- Do not forget `aria-label` on the root, and do not leave the arrow names in English on an Arabic page.
- Do not pad the item to place an image: it has no padding, so put the image directly inside and add padding only to text.

## Example

```tsx
import { ContentCarousel, ContentCarouselItem } from "@/components/ui/content-carousel"

const cards = [
  { title: "First card", text: "A short line of sample text." },
  { title: "Second card", text: "Another short line of sample text." },
  { title: "Third card", text: "One more line of sample text." },
  { title: "Fourth card", text: "A last line of sample text." },
]

export function Stories() {
  return (
    <ContentCarousel aria-label="Stories" itemsPerView={2}>
      {cards.map((card) => (
        <ContentCarouselItem key={card.title}>
          <div className="flex flex-col gap-1 p-4">
            <h3 className="text-base font-semibold">{card.title}</h3>
            <p className="text-sm text-muted-foreground">{card.text}</p>
          </div>
        </ContentCarouselItem>
      ))}
    </ContentCarousel>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma's Content Carousel: previous arrow, a row of card slots, next arrow.
It rides the Carousel scroll-snap engine, so the cards also scroll by touch
and trackpad, and RTL needs nothing beyond the page's `dir` — the arrows
swap sides because the row is a flex row, and the icons mirror themselves.

Figma's `Type` axis (Single box / Two boxes / Three boxes) is
`itemsPerView`: how many cards share the view. Each card is a slot that
takes any child — an image, a testimonial, a custom layout.
```
