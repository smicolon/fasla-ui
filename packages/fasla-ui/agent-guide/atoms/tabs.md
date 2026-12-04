# Tabs

Accessible, keyboard-navigable tabs (also called pills): boxed, bordered and lifted styles in three sizes, with optional icons.

## Install

```bash
npx @smicolon/fasla-ui@latest add tabs
```

- Packages it needs: `@base-ui/react`, `class-variance-authority`.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/tabs.tsx`.

## Import and parts

Import from `@/components/ui/tabs`: `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`, `tabsListVariants`, `tabsTriggerVariants`.

- Nest them as `Tabs` > `TabsList` > `TabsTrigger` (one per tab, each with a `value`), then one `TabsContent` per tab (with the same `value`) as a sibling of the list inside `Tabs`.
- Import `Tabs`, `TabsList`, `TabsTrigger` and `TabsContent` from `"@/components/ui/tabs"`.
- Put a lucide icon before the label in a `TabsTrigger`; it is sized for the tab's `size`.
- Every part must sit inside `Tabs`: a `TabsTrigger` outside it throws.

## Props

### `TabsProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>, "className" \| "orientation">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `defaultValue` | `TabsPrimitive.Tab.Value` | no | The tab active on first render. Without it (and without `value`), the first enabled tab is activated — Figma's rule is that a group always has an active tab. |
| `className` | `string` | no | - |

### `TabsListProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>, "className">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `variant` | `"lifted" \| "boxed" \| "bordered"` | no | How the active tab is shown: lifted out of a baseline, a boxed pill, or an underline. Declared here rather than inherited from `VariantProps`, which widens every variant with `\| null` and shows a meaningless option in Storybook. |
| `size` | `"sm" \| "md" \| "lg"` | no | Size of every tab in the group |
| `activateOnFocus` | `boolean` | no | Whether moving focus with the arrow keys also selects the tab. On by default, so the panel follows the keys; turn it off when showing a panel is slow, and Enter or Space selects instead. |
| `className` | `string` | no | - |

### `TabsTriggerProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof TabsPrimitive.Tab>, "className">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `className` | `string` | no | - |

### `TabsContentProps`

Also takes every prop of `Omit<React.ComponentPropsWithoutRef<typeof TabsPrimitive.Panel>, "className">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `className` | `string` | no | - |

Props the script cannot list (they come from the library underneath):

- `value` (`TabsTab.Value`) and `onValueChange` on `Tabs`: the controlled active tab. `onValueChange(value, eventDetails)` can be cancelled with `eventDetails.cancel()` for a user change.
- `defaultValue` on `Tabs`: the tab active on first render, uncontrolled. Without `value` or `defaultValue` the first enabled tab is active.
- `disabled` on `TabsTrigger`: the tab cannot be selected. `value` is required.
- `loopFocus` (default `true`) on `TabsList`: whether arrow keys wrap from the last tab to the first.
- `keepMounted` (default `false`) on `TabsContent`: keep a hidden panel in the DOM.

## Variants and sizes

`tabsListVariants`:

| Axis | Values | Default |
| --- | --- | --- |
| `variant` | `boxed`, `bordered`, `lifted` | `boxed` |

`tabsTriggerVariants`:

| Axis | Values | Default |
| --- | --- | --- |
| `variant` | `boxed`, `bordered`, `lifted` | `boxed` |
| `size` | `sm`, `md`, `lg` | `md` |

- `variant` goes on `TabsList` and every tab in it takes it: `boxed` (default; a pill in a muted track), `bordered` (an underline) or `lifted` (the active tab rises from a baseline).
- `size` goes on `TabsList`: `sm` (28px tall), `md` (30px, default) or `lg` (32px).
- `activateOnFocus` on `TabsList` (default `true`): arrow keys also select. Set `false` to select with Enter or Space.
- Set `variant` and `size` on `TabsList`, not on a trigger. Do not mix styles in one group.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Active / inactive | `defaultValue`, or `value` and `onValueChange` | The active tab carries `data-active` and the style of its `variant`; its panel shows. |
| Hover | Real pointer hover; nothing to set | Boxed: a `background/60` fill. Bordered and lifted: a `muted` fill and a faint `primary` line. |
| Keyboard focus | Real focus; nothing to set | A 3px ring in `ring/50` on the tab. Boxed adds a 1px `ring` outline. The panel is focusable and shows the same ring. |
| Disabled | `disabled` on a `TabsTrigger` | `muted-foreground` text, no pointer events, never selected by pointer or keys. |
| Error | None: tabs have no error state | Show the error inside the `TabsContent`. |
| Loading | None: tabs have no loading state | Show a loading message inside the `TabsContent`. |

## Accessibility

- Base UI gives the roles: `tablist`, `tab` and `tabpanel`, and links each tab to its panel.
- Only the active tab is in the tab order. Arrow keys move between tabs and wrap at the ends; Home and End jump to the first and last. Disabled tabs are skipped.
- With the default `activateOnFocus`, an arrow key also selects the tab. With `false`, Enter or Space selects.
- A panel is focusable while shown, so a keyboard user can reach panel text from the tab.
- A tab's name is its text: an icon-only tab needs `aria-label`. The lifted corners are `aria-hidden`.

## Right to left

- The arrow keys reverse under `dir="rtl"`: the atom reads the nearest `dir` and passes it to Base UI, and re-reads it when focus enters the tabs.
- The lifted style's side corners use logical corners and mirror by themselves. The source has no `rtl:` classes.
- Write the tabs in reading order; the row mirrors.

## Common mistakes

- Do not give two tabs the same `value`, or a `TabsContent` a `value` no tab has.
- Do not use a `TabsTrigger` or `TabsContent` outside `Tabs`: it throws.
- Do not set `value` without `onValueChange`: the tabs then cannot change.
- Do not put `variant` or `size` on a `TabsTrigger`. Set them on `TabsList`.
- Do not make an icon-only tab without `aria-label`.

## Example

```tsx
import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function AccountTabs() {
  const [tab, setTab] = useState<string>("profile")
  return (
    <Tabs value={tab} onValueChange={(value) => setTab(String(value))}>
      <TabsList variant="bordered" size="md">
        <TabsTrigger value="profile">Profile</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
        <TabsTrigger value="team" disabled>
          Team
        </TabsTrigger>
      </TabsList>
      <TabsContent value="profile">Alex Doe, name@example.com</TabsContent>
      <TabsContent value="billing">No invoices yet.</TabsContent>
      <TabsContent value="team">Team settings.</TabsContent>
    </Tabs>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: "Tabs & Pills" — `Tabs / Tab item` and `Tabs Component`.
"Pills" is another name for the same component.

Built on Base UI's Tabs, which owns the behaviour: the tablist, tab and
tabpanel roles and the ids that link them, the roving tab stop, the arrow,
Home and End keys, and the fallback to the first enabled tab. This file
owns the look.

Figma axis → code:
 - `Style` (Lifted / Boxed / Bordered) → `variant` ("lifted" | "boxed" |
   "bordered") on `TabsList`, shared by every tab in it — Figma's doc says
   never to mix styles in one group.
 - `size` (sm / md / lg) → `size` on `TabsList`, for the same reason.
 - `State` → real interaction: inactive / Active (`data-active`), Hover,
   Focus (`:focus-visible`), disabled (`data-disabled`).
 - `Direction` → the page's `dir`, never a prop.
 - `Has Icon` → put a lucide icon before the label; it is sized for you.
 - The composite set's `Tabs` (2–8) and `Active Tab` axes are content.
```
