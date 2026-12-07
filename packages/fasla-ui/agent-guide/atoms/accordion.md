# Accordion

Stacked headings that each show or hide a section of content: default, split, outline and table styles, a chevron or plus-and-minus indicator, one or many items open, mirrored for RTL.

## Install

```bash
npx @smicolon/fasla-ui@latest add accordion
```

- Packages it needs: `@base-ui/react`, `class-variance-authority`, `lucide-react`.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/accordion.tsx`.

## Import and parts

Import from `@/components/ui/accordion`: `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`, `accordionVariants`, `accordionItemVariants`, `accordionTriggerVariants`.

- Nest them as `Accordion` > `AccordionItem` (each with a `value`) > `AccordionTrigger` + `AccordionContent`.
- `AccordionTrigger` is the heading's button, inside an `h3`, and adds the open and closed mark by itself. Put a 16px icon or an avatar before the title and the row spaces it.
- A nested `Accordion` inside an `AccordionContent` makes a multi-level list.

## Props

### `AccordionProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Root>, "className" \| "orientation" \| "loopFocus">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `variant` | `"default" \| "split" \| "outline" \| "table"` | no | How the items look. `default` separates them with a line. `split` shows each item as a raised card, with a gap between them. `outline` draws a border round each item, with a gap between them. `table` puts the whole group in one bordered box. |
| `indicator` | `"chevron" \| "plus"` | no | The mark at the end of each heading. `chevron` points down and turns up while the item is open. `plus` turns into a minus while it is open. |
| `multiple` | `boolean` | no | Lets several items stay open at once. Off by default, so opening one item closes the one that was open. |
| `className` | `string` | no | - |

### `AccordionItemProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>, "className">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `className` | `string` | no | - |

### `AccordionTriggerProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>, "className">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `className` | `string` | no | - |

### `AccordionContentProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Panel>, "className">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `className` | `string` | no | Goes on the inner box, which holds the padding, so the panel can close to 0. |

## Variants and sizes

`accordionVariants`:

| Axis | Values | Default |
| --- | --- | --- |
| `variant` | `default`, `split`, `outline`, `table` | `default` |

`accordionItemVariants`:

| Axis | Values | Default |
| --- | --- | --- |
| `variant` | `default`, `split`, `outline`, `table` | `default` |

`accordionTriggerVariants`:

| Axis | Values | Default |
| --- | --- | --- |
| `variant` | `default`, `split`, `outline`, `table` | `default` |

- `variant` `default` separates items with a line, `split` shows each item as a raised card with a gap, `outline` draws a border round each item with a gap, `table` puts the whole group in one bordered box.
- `indicator` `chevron` points down and turns up while open; `plus` turns into a minus. It works on every variant.
- Open state: `defaultValue` (uncontrolled) or `value` with `onValueChange` (controlled), an array of the open items' `value`s. `multiple` lets several stay open; off by default.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Closed / open | `defaultValue`, or `value` and `onValueChange` | The panel animates its height, and the mark turns or swaps. Under reduced motion it does not animate. |
| Hover | Real pointer hover | The title underlines. |
| Keyboard focus | Real focus; nothing to set | A visible focus ring on the heading button. |
| Disabled | `disabled` on the `Accordion` or on one `AccordionItem` | The heading cannot be opened and is dimmed. |
| Error | None: an accordion has no error state | Show the error message inside the `AccordionContent`, or next to the accordion. |
| Loading | None: an accordion has no loading state | Show a loading message or a skeleton inside the `AccordionContent` while the content loads. |

## Accessibility

- Base UI gives the heading a button with `aria-expanded` and links it to its panel; the panel has the region role.
- There is no arrow-key roving: Tab moves between the headings, as the current WAI-ARIA pattern recommends. Enter and Space open and close.
- The open and closed mark is `aria-hidden`: the state is in `aria-expanded`, not in the icon.
- Keep each title short and unique: it is the only name of the button.

## Right to left

- The mark sits at the end of the heading and swaps sides under the page's `dir="rtl"` by itself. The chevron is symmetrical, so turning it needs no RTL case.
- Never add `rtl:` classes: the source uses logical properties only.

## Common mistakes

- Do not give two items the same `value`.
- Do not put interactive controls inside `AccordionTrigger`: it is already a button.
- Do not set `value` without `onValueChange`: the accordion then cannot be opened.

## Example

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function Questions() {
  return (
    <Accordion variant="outline" indicator="plus" defaultValue={["setup"]}>
      <AccordionItem value="setup">
        <AccordionTrigger>How do I get started?</AccordionTrigger>
        <AccordionContent>Install the component, then pass your own text.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="billing">
        <AccordionTrigger>Can I change the layout?</AccordionTrigger>
        <AccordionContent>Yes. The file is yours after you add it.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: `Accordion` and its row, `Accordion Item`.

Built on Base UI's Accordion, which owns the behaviour: the button and
region roles and the ids that link them, `aria-expanded`, single or
multiple open items, Enter and Space, and the panel height it measures for
the open and close animation. There is no keyboard logic here; Tab moves
between the headings, as the WAI-ARIA pattern now recommends. This file
owns the look.

Figma axis → code:
 - `Variants` Default / Split / Outline / Table Accordion → `variant`
   ("default" | "split" | "outline" | "table") on `Accordion`.
 - `Variants` Plus Minus → `indicator="plus"`. It is the Default layout with
   Lucide Plus and Minus in place of the chevron, so it works on every
   variant.
 - `Variants` Avatar, Icons and Multi-level are compositions, not props: an
   Avatar or icon inside `AccordionTrigger`, a second Accordion inside
   `AccordionContent`.
 - Item `Opened` → `value` / `defaultValue`; `State` → real hover and
   keyboard focus; `Direction` → the page's `dir`, never a prop.

Figma draws every stroke inside its frame, overlapping the padding. Here
the dividers and outlines are ordinary borders outside it, so the padding
is Figma's and each bordered row is 1px taller than its frame.
```
