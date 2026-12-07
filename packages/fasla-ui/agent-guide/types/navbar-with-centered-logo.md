# Navbar With Centered Logo

## Component

- Component: `NavbarWithCenteredLogo`
- Registry name: `navbar-with-centered-logo`
- Import: `import { NavbarWithCenteredLogo } from "@/components/blocks/navbar-with-centered-logo"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `navbarWithCenteredLogoCopy` (the default copy, English and Arabic)
- Source in the registry: `registry/blocks/navbar-with-centered-logo/NavbarWithCenteredLogo.tsx`
- Description: The logo in the middle, the menu button at the start, search and the avatar at the end.

## Install

```bash
npx @smicolon/fasla-ui@latest add navbar-with-centered-logo
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `navbar` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/navbar.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Navbar family guide](../families/navbar.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **The search button does nothing without a handler** (`onSearchClick`). Wire it to the user's code, or leave it visible and unwired and name it in the closing message (rule 22).
- **The account is only an avatar** in five Types: a plain element with the initials or the photo, no menu. Pass the signed-in user's `accountName` (and `avatar`); with no accounts on the site, choose a Type without an avatar. For a menu, use `navbar-multiple-icon`, or edit the source and say so.

## Slots

Content the block takes. Every `NavbarWithCenteredLogoProps` field below marked "from the default copy" is a `NavbarWithCenteredLogoCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `links` | `NavbarLinkItem[]` | optional | from the default copy |  | Link label (repeats) (`links[].label`); Link label (repeats) (`links[].items[].label`), applied by name; Links per bar | The links the menu opens, in reading order. The `current` one is marked. |
| `accountName` | `string` | optional | from the default copy |  |  | The account holder's name: the avatar's alternative text, and its initials while the photo loads. |
| `locale` | `Locale` | optional |  |  |  | Which language the default copy and labels are in. The page's `dir` sets the direction. |
| `logo` | `React.ReactNode` | optional |  |  |  | Your logo, a link home: Figma shows the 34px Fasla Logo. Nothing shows without it. |
| `logoHref` | `string` | optional | "/" |  |  | Where the logo links. |
| `labels` | `Partial<NavbarLabels>` | optional |  |  |  | The names only assistive tech reads, in place of `locale`'s. |
| `avatar` | `string` | optional |  |  |  | The account photo. Without it the avatar shows the name's initials. |
| `onSearchClick` | `React.MouseEventHandler<HTMLButtonElement>` | optional |  |  |  | Called when the search button is pressed. |
| `menuOpen` | `boolean` | optional |  |  |  | Whether the menu's Sheet is open, to control it. |
| `onMenuOpenChange` | `(open: boolean) => void` | optional |  |  |  | Called when the menu's Sheet opens or closes. |

Props `extends React.HTMLAttributes<HTMLElement>, Partial<NavbarWithCenteredLogoCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `links[].label` | Link label (repeats) (in some layouts) | 1–2 words · up to 10 characters | 1–2 words · up to 10 characters |
| `links[].items[].label` | Link label (repeats) (in some layouts, applied by name) | 1–2 words · up to 10 characters | 1–2 words · up to 10 characters |
| `links` | Links per bar (in some layouts) | 3–4 links | 3–4 links |

Slots with no documented limit: `accountName`, `logo`, `logoHref`, `labels`, `avatar`, `onSearchClick`, `menuOpen`, `onMenuOpenChange`.

The Arabic numbers are measured on the Arabic Desktop variants; the English figures are English-only.

## Sub-parts

Types this file imports from the shared `navbar` item (defined there, not here):

### `NavbarLinkItem`

One destination in the bar, or in the Sheet.

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `string` |  |
| `href` | `string` |  |
| `current`? | `boolean` | The page the visitor is on: the link carries the layout's active style and `aria-current="page"`. |
| `items`? | `{ label: string; href: string }[]` | Figma's chevron: the link opens a menu of these pages instead. |
| `icon`? | `React.ReactNode` | An icon after the label, as the E-commerce categories have. Sized to 22px. |

### `NavbarLabels`

The words only assistive tech reads, the Sheet's title and the search placeholder.

| Field | Type | Notes |
| --- | --- | --- |
| `nav` | `string` | The bar's `nav` landmark. |
| `openMenu` | `string` | The menu button. |
| `closeMenu` | `string` | The Sheet's close button. |
| `menuTitle` | `string` | The Sheet's title, and its `nav` landmark. |
| `search` | `string` | The search field's name. |
| `searchPlaceholder` | `string` | The search field's placeholder, the one label on screen. |
| `notifications` | `string` | The bell. |
| `unread` | `string` | The notification dot, read after the bell. |
| `account` | `string` | The account button. |

## Atoms it imports

- the shared `navbar` item: `NavbarAccount`, `NavbarBar`, `NavbarIconButton`, `NavbarLogo`, `NavbarMenu`, `navbarLabels`, `NavbarLabels`, `NavbarLinkItem`
- icons (lucide-react): `Search`

## Breakpoints

No container breakpoints in the source.
