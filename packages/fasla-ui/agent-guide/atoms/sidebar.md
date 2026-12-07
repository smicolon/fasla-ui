# Sidebar

App navigation that collapses to icons: titled groups of items with sub-items, a selected state, notification dots, an optional plan card and a profile footer, with tooltips when collapsed and mirrored for RTL.

## Install

```bash
npx @smicolon/fasla-ui@latest add sidebar
```

- Packages it needs: `@base-ui/react`, `lucide-react`.
- Other Fasla UI components it needs (installed with it): `avatar`, `tooltip`.
- Installs to: `components/ui/sidebar.tsx`.

## Import and parts

Import from `@/components/ui/sidebar`: `Sidebar`, `SidebarHeader`, `SidebarContent`, `SidebarGroup`, `SidebarItem`, `SidebarSubItem`, `SidebarPlanCard`, `SidebarFooter`, `SidebarProfile`, `useSidebar`.

- Nest them as `Sidebar` > `SidebarHeader`, `SidebarContent` > `SidebarGroup` > `SidebarItem` (> `SidebarSubItem`), then optionally `SidebarPlanCard`, and `SidebarFooter` > `SidebarProfile`.
- `Sidebar` is an `<aside>` holding a bordered panel: 256px wide, 80px collapsed, as tall as its container (give the parent a height).
- `SidebarHeader` takes `logo` (shown expanded) and `logoIcon` (shown collapsed) and draws the collapse toggle itself.
- `SidebarContent` is the `<nav>` that scrolls. `SidebarGroup` takes a `label` and a list of `SidebarItem`s.
- `SidebarItem` takes `label`, `icon`, `selected`, `badge`, and `href` (a link) or `render` (such as a router link). With `SidebarSubItem` children it becomes a disclosure instead of a link.
- `SidebarPlanCard` is the optional plan panel; it renders nothing while collapsed. `SidebarProfile` is a button with an avatar, a name and a line under it; it is usually the child of `SidebarFooter`.
- `useSidebar()` returns `collapsed` and `setCollapsed` for the enclosing `Sidebar` (a not-collapsed default outside one).

## Props

### `SidebarProps`

Also takes every prop of `React.HTMLAttributes<HTMLElement>`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `collapsed` | `boolean` | no | Collapses it to icons only. Pair with `onCollapsedChange`. |
| `defaultCollapsed` | `boolean` | no | Starts collapsed, when you do not control `collapsed`. |
| `onCollapsedChange` | `(collapsed: boolean) => void` | no | Called with the new state when it collapses or expands. |
| `children` | `React.ReactNode` | yes | - |

### `SidebarHeaderProps`

Also takes every prop of `Omit<React.HTMLAttributes<HTMLDivElement>, "children">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `logo` | `React.ReactNode` | no | The full logo, shown expanded. Figma: the English lockup 90px wide, the Arabic 28px tall. |
| `logoIcon` | `React.ReactNode` | no | The logo's icon alone, shown collapsed. Figma: 28 × 28px. |
| `collapseLabel` | `string` | no | The toggle's accessible name while expanded. Default "Collapse sidebar", or Arabic under an Arabic `lang`. |
| `expandLabel` | `string` | no | The toggle's accessible name while collapsed. Default "Expand sidebar", or Arabic under an Arabic `lang`. |

### `SidebarContentProps`

Also takes every prop of `React.HTMLAttributes<HTMLElement>`; they go to the element underneath.

No props of its own.

### `SidebarGroupProps`

Also takes every prop of `Omit<React.HTMLAttributes<HTMLDivElement>, "children">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | no | The section title (Figma "Title"). Collapsed, it becomes a divider and stays the group's accessible name. |
| `children` | `React.ReactNode` | yes | `SidebarItem`s. |

### `SidebarItemProps`

Also takes every prop of `ItemLinkProps`, `Omit<React.HTMLAttributes<HTMLElement>, "children" \| "onToggle">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | yes | The item's text. Collapsed, it is the tooltip and the accessible name. |
| `icon` | `React.ReactNode` | no | A 16px icon before the label. Collapsed, the icon is all that shows, so give every item one. |
| `selected` | `boolean` | no | Marks the current page: the `sidebar-primary` fill and `aria-current="page"`. Keep it to one item. |
| `badge` | `boolean` | no | Shows the notification dot at the end of the row. |
| `badgeLabel` | `string` | no | The dot's name for screen readers. Default "New", or Arabic under an Arabic `lang`. |
| `open` | `boolean` | no | Whether its sub-items are showing. Pair with `onOpenChange`. |
| `defaultOpen` | `boolean` | no | Starts with its sub-items showing. Default: open when one of them is selected. |
| `onOpenChange` | `(open: boolean) => void` | no | Called when its sub-items open or close. |
| `children` | `React.ReactNode` | no | `SidebarSubItem`s. Given any, the item opens and closes them instead of linking. |

### `SidebarSubItemProps`

Also takes every prop of `ItemLinkProps`, `Omit<React.HTMLAttributes<HTMLElement>, "children">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `label` | `React.ReactNode` | yes | The sub-item's text. |
| `selected` | `boolean` | no | Marks the current page. Its parent item opens to show it, and shows as selected when collapsed. |
| `badge` | `boolean` | no | Shows the notification dot at the end of the row. |
| `badgeLabel` | `string` | no | The dot's name for screen readers. Default "New", or Arabic under an Arabic `lang`. |

### `SidebarPlanCardProps`

Also takes every prop of `Omit<React.HTMLAttributes<HTMLDivElement>, "title">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | yes | The plan's name, such as "Pro Plan". |
| `description` | `React.ReactNode` | no | A line under it, such as "3 team members". |
| `footer` | `React.ReactNode` | no | The line under the divider, such as "Next renewal: 10 Mar". |
| `footerIcon` | `React.ReactNode` | no | A 16px icon before `footer`. |

### `SidebarFooterProps`

Also takes every prop of `React.HTMLAttributes<HTMLDivElement>`; they go to the element underneath.

No props of its own.

### `SidebarProfileProps`

Also takes every prop of `Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `name` | `string` | yes | The person's name. Collapsed, it is the button's accessible name. |
| `description` | `React.ReactNode` | no | A line under the name, such as the workspace. |
| `avatar` | `Omit<AvatarProps, "size">` | no | The Avatar, at 32px. Its name defaults to `name`. |

## Variants and sizes

- There are no variant props. The one display switch is collapsed or expanded: `collapsed` with `onCollapsedChange` (controlled), or `defaultCollapsed` (uncontrolled). The header toggle changes it.
- Collapsed, each item is a 40px icon cell with a tooltip, so give every item an `icon`. Group titles become dividers, the plan card hides and the profile shows its avatar only.
- A `SidebarItem` with sub-items: `open` with `onOpenChange`, or `defaultOpen`. It starts open when one of its sub-items is `selected`.
- `selected` marks the current page (keep it to one item). Use it on a `SidebarSubItem` for a nested page.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | Real pointer hover; nothing to set | The row takes the sidebar's accent fill. A selected row keeps its fill. |
| Selected | `selected` on `SidebarItem` or `SidebarSubItem` | The `sidebar-primary` fill, with `aria-current="page"`. Collapsed, an item whose sub-item is selected shows selected too. |
| Keyboard focus | Real focus; nothing to set | A `ring` border and a 3px halo. Under forced colours a 2px outline instead. |
| Expanded / collapsed | `collapsed` and `onCollapsedChange`, or `defaultCollapsed` | The width eases between 256px and 80px; labels give way to icons. Under reduced motion it changes at once. |
| Sub-items open / closed | `open` and `onOpenChange`, or `defaultOpen` | The sub-items ease open and the chevron turns up. Pressing a collapsed item that has sub-items expands the sidebar with them open. |
| Badge | `badge` on an item or sub-item | An 8px red dot at the end of the row, with a screen-reader name (default "New"; set `badgeLabel`). Collapsed shows the name only, no dot. |
| Disabled | None: the sidebar parts have no disabled prop | Leave the item out, or keep it and do not give it an `href` or `onClick`. |
| Error | None: the sidebar has no error state | Show the problem in the page, not in the nav. |
| Loading | None: the sidebar has no loading state | Render the groups once the data is there, or use skeleton blocks in their place. |

## Accessibility

- `Sidebar` is an `<aside>`, `SidebarContent` a `<nav>`. Name the nav with `aria-label` when the page has another navigation landmark.
- Each `SidebarGroup` has `role="group"` named by its `label` (still its name when collapsed, where the title is visually hidden). Items sit in a list.
- The current page gets `aria-current="page"`. A sub-item parent is a button with the Collapsible's `aria-expanded`; its chevron is `aria-hidden`.
- The toggle is a button with `aria-expanded`. Its name is "Collapse sidebar" or "Expand sidebar" (Arabic under an Arabic `lang`); set `collapseLabel` and `expandLabel` for other languages.
- Collapsed, the item's label is kept as hidden text and shown in a tooltip, so the name stays. Icons are `aria-hidden`.
- `SidebarProfile` is named by its `name`. The avatar is `aria-hidden`.
- The user must give every item a real `label` and an `icon` (needed when collapsed), and translate `badgeLabel`.

## Right to left

- Direction comes from the page's `dir`. Insets are logical (`ps-`, `border-s`, `text-start`), so the sidebar, rows and sub-item rails mirror by themselves.
- The toggle icons, the item chevron and the tooltip side (`inline-end`) flip in RTL. The chevron turns the other way when open.
- The logo and icon you pass are not flipped. Pass an Arabic logo for the Arabic page.
- Never add `rtl:` classes.

## Common mistakes

- Do not give a `Sidebar` a parent with no height: it is `h-full`, so it collapses to nothing.
- Do not leave out `icon` on an item: collapsed, the cell is empty.
- Do not mark more than one item `selected`.
- Do not put `href` on an item that has sub-items: it opens and closes them instead of linking. Put the link on a sub-item.
- Do not set `collapsed` without `onCollapsedChange`: the toggle then cannot collapse it.
- Do not put `SidebarItem` straight in `SidebarContent`: wrap items in a `SidebarGroup` (it provides the list).

## Example

```tsx
import { LayoutDashboardIcon, SettingsIcon, UsersIcon } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarProfile,
  SidebarSubItem,
} from "@/components/ui/sidebar"

export function AppSidebar() {
  return (
    <div className="h-[560px]">
      <Sidebar>
        <SidebarHeader
          logo={<span className="text-lg font-semibold">Acme</span>}
          logoIcon={<span className="text-lg font-semibold">A</span>}
        />
        <SidebarContent aria-label="Main">
          <SidebarGroup label="General">
            <SidebarItem label="Dashboard" icon={<LayoutDashboardIcon />} href="/dashboard" selected />
            <SidebarItem label="Team" icon={<UsersIcon />} badge>
              <SidebarSubItem label="Members" href="/team/members" />
              <SidebarSubItem label="Invites" href="/team/invites" />
            </SidebarItem>
            <SidebarItem label="Settings" icon={<SettingsIcon />} href="/settings" />
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarProfile name="Alex Doe" description="name@example.com" />
        </SidebarFooter>
      </Sidebar>
    </div>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Figma: "Side Bar", Direction × State × Plan card, and its item,
"Side Bar Inside Item", State × Sub-item × Direction with the
Icon, Badge and Have sub-items booleans.

Figma property → code:
 - Side Bar `State` (Expanded / Collapsed) → `collapsed` / `defaultCollapsed`
   on `Sidebar`, switched by the toggle `SidebarHeader` draws.
 - Side Bar `Plan card` → `SidebarPlanCard`, rendered only when you add it.
 - Item `State` Selected → `selected`; Hover and Focus are `:hover` and
   keyboard focus (`:focus-visible`), never props.
 - Item `Sub-item` → `SidebarSubItem`, inside a `SidebarItem`.
 - Item `Have sub-items?` → giving a `SidebarItem` sub-items as children.
 - Item `Icon` / `Select Icon` → `icon`; `Badge` → `badge`; `Label` → `label`.
 - `Direction` → the page's `dir`, never a prop. Every inset is logical, so
   the sidebar mirrors itself; the toggle and the sub-item chevron flip.

Sizes, as Figma draws them: the sidebar is 256px wide with an 8px gutter
round a bordered panel (240px), and 80px collapsed round a 64px panel. Rows
are 40px tall with 16px either side; the header is 64px.
```
