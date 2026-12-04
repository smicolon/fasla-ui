# Carousel

A scroll-snap carousel with a dot stepper: one dot per slide, the active one stretched into a pill, in either direction.

## Install

```bash
npx @smicolon/fasla-ui@latest add carousel
```

- Packages it needs: none.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/carousel.tsx`.

## Import and parts

Import from `@/components/ui/carousel`: `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselDots`, `useCarousel`.

- Nest them as `Carousel` > `CarouselContent` > one `CarouselItem` per slide. Add `CarouselDots` inside the `Carousel`, after the content.
- `Carousel` is the root. It is a `region` with the role description "carousel", so give it an `aria-label` (or `aria-labelledby`).
- `CarouselContent` is the scrolling track. `CarouselItem` is one slide and takes any children.
- `CarouselDots` draws one dot button per reachable view. Inside a `Carousel` it reads the carousel. With a `count` of its own it works alone (a gallery or stepper you drive yourself) and needs no `Carousel` around it.
- `useCarousel()` returns `activeIndex`, `count`, `lastIndex` and `scrollTo(index)` for your own arrows. It throws outside a `Carousel`. A previous and next button of your own go inside the `Carousel`; the `content-carousel` atom ships ready-made arrows.

## Props

### `CarouselProps`

Also takes every prop of `React.HTMLAttributes<HTMLDivElement>`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `activeIndex` | `number` | no | The controlled index of the active slide. |
| `defaultActiveIndex` | `number` | no | The slide to start on when the index is uncontrolled. |
| `onActiveIndexChange` | `(index: number) => void` | no | Called whenever the active slide changes — navigation and manual scrolling alike. |
| `children` | `React.ReactNode` | yes | - |

### `CarouselContentProps`

Also takes every prop of `React.HTMLAttributes<HTMLDivElement>`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | no | The slides. An empty track is fine — the dots render nothing with it. |

### `CarouselItemProps`

Also takes every prop of `React.HTMLAttributes<HTMLDivElement>`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | no | - |

### `CarouselDotsProps`

Also takes every prop of `React.HTMLAttributes<HTMLDivElement>`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `count` | `number` | no | How many dots, for dots used on their own. Inside a `Carousel` leave it out: the carousel counts its own slides. Passing it makes the dots standalone, driven by `activeIndex` and `onActiveIndexChange`. |
| `activeIndex` | `number` | no | The active dot, when standalone. |
| `onActiveIndexChange` | `(index: number) => void` | no | Called with a dot's index when it is pressed, when standalone. |
| `label` | `(index: number, count: number) => string` | no | Accessible name per dot. The default is the slide's own "N / M". |

## Variants and sizes

- There are no variant props. Slides are full width by default (`basis-full`). For several slides per view, override the width on each `CarouselItem` with a class such as `basis-1/2` or `basis-1/3`.
- With several slides per view the track cannot start on the last slides, so the carousel measures the last reachable start. There is one dot per reachable view, and the arrows and End stop there.
- Active slide: `defaultActiveIndex` (uncontrolled, starts there without animation) or `activeIndex` with `onActiveIndexChange` (controlled). An index past the end is read as the last view.
- `onActiveIndexChange` also fires when the user swipes or scrolls the track by hand.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Active slide | `defaultActiveIndex`, or `activeIndex` and `onActiveIndexChange` | The active dot stretches into a 24px pill in the `primary` colour. The other dots are small circles. The track scrolls to the slide. |
| Hover | None: the carousel has no hover style | Nothing to set. Style the slide content yourself if you want a hover. |
| Keyboard focus | Real focus; nothing to set | The track (a tab stop) and each dot show a 2px `ring` outline, 2px clear of the edge. On a dot the ring goes round the dot itself. |
| Disabled | None: the carousel has no disabled state | Leave out the dots or your own arrows if there is nothing to move to. With one reachable view the dots show one dot. |
| Error | None: the carousel has no error state | Show the message outside the carousel, or as a slide. |
| Loading | None: the carousel has no loading state | Render a skeleton in each slide, or render no slides. With no slides, `CarouselDots` draws nothing. |
| Motion | Real interaction; the user's reduced-motion setting | Scrolling is smooth, and the dot width animates. Under reduced motion both happen at once. |

## Accessibility

- The root has `role="region"` and `aria-roledescription="carousel"`. Each slide has `role="group"` and `aria-roledescription="slide"`.
- Each slide is named "N / M" (digits, so no translation is needed). Pass your own `aria-label` on a `CarouselItem` to name it by its content.
- The track is a tab stop (`tabIndex` 0). From anywhere inside the carousel, ArrowLeft and ArrowRight move one slide, Home goes to the first and End to the last. Keys pressed inside an input, textarea, select or editable content are left alone.
- The arrow keys follow the computed direction: in RTL, ArrowLeft goes forward.
- Each dot is a `button` named "N / M", with `aria-current="true"` on the active one. Pass `label` to `CarouselDots` to name the dots in your own words and language.
- The dot hit box is 12 by 20px, under the 24px target size. The focusable track and the arrow keys are the equal alternative.
- The user must give the `Carousel` an accessible name.

## Right to left

- The layout uses logical properties only, with no `rtl:` classes. The track scrolls and snaps from the right under `dir="rtl"` by itself, and the dots keep their order along the line.
- The arrow keys swap meaning in RTL by themselves (the code reads the carousel's computed `direction`).
- Nothing in the carousel is an icon, so there is nothing to flip. Arrow buttons you add yourself must use icons that mirror.

## Common mistakes

- Do not leave the `Carousel` without an `aria-label`: it is a landmark region and has no other name.
- Do not put `CarouselDots` or `CarouselItem` outside a `Carousel` (the dots may stand alone only with a `count`). They throw.
- Do not set `activeIndex` without `onActiveIndexChange`: the carousel then keeps the index you give, and a swipe scrolls back.
- Do not size slides with a fixed `w-*` and expect one dot per slide: use `basis-*` on the `CarouselItem`. The dots count reachable views, not slides.
- Do not add a scrollbar or `overflow` to the slides' parent: `CarouselContent` is the scroller, and it hides its own scrollbar.

## Example

```tsx
import { Carousel, CarouselContent, CarouselDots, CarouselItem } from "@/components/ui/carousel"

const slides = [
  { title: "First slide", text: "A short line of sample text." },
  { title: "Second slide", text: "Another short line of sample text." },
  { title: "Third slide", text: "One more line of sample text." },
]

export function Highlights() {
  return (
    <Carousel aria-label="Highlights" className="flex flex-col gap-4">
      <CarouselContent>
        {slides.map((slide) => (
          <CarouselItem key={slide.title}>
            <div className="rounded-lg border bg-card p-6 text-card-foreground">
              <h3 className="text-lg font-semibold">{slide.title}</h3>
              <p className="text-sm text-muted-foreground">{slide.text}</p>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselDots />
    </Carousel>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
A scroll-snap carousel. The engine is the browser's: the track is a real
`overflow-x` scroller with `scroll-snap`, so touch, trackpad and scrollbar
gestures all work, and RTL comes free from logical layout — no `rtl:`
overrides and no physical offsets. The one thing it measures is how far
the track can scroll, so that several slides per view still end on a
reachable slide.

The active slide is *read back* from the scroller with an
IntersectionObserver rather than derived from React state, so it stays
right whichever way the user scrolls. Navigation (dots, arrows) scrolls
with `scrollIntoView` on the inline axis and lets the observer confirm.

Figma's `Active Item` axis is the `activeIndex` / `defaultActiveIndex` /
`onActiveIndexChange` trio; its `Direction` axis is the page's `dir`,
never a prop.
```
