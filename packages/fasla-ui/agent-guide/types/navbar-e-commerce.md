# Navbar E-commerce

## Component

- Component: `NavbarECommerce`
- Registry name: `navbar-e-commerce`
- Import: `import { NavbarECommerce } from "@/components/blocks/navbar-e-commerce"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `navbarECommerceCopy` (the default copy, English and Arabic)
- Source in the registry: `registry/blocks/navbar-e-commerce/NavbarECommerce.tsx`
- Description: A shop's header: search, home, wishlist, cart and the account, over a row of categories.

## Install

```bash
npx @smicolon/fasla-ui@latest add navbar-e-commerce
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

- **The search is not a form**: the field is a plain input with no submit; typing works without any handler and does nothing else. Wire `searchValue` and `onSearchChange`, and make Enter do the search (wrap or edit the source and say so). With no search backend, leave the field visible and unwired and name it in the closing message (rule 22).
- **The account is only an avatar** in five Types: a plain element with the initials or the photo, no menu. Pass the signed-in user's `accountName` (and `avatar`); with no accounts on the site, choose a Type without an avatar. For a menu, use `navbar-multiple-icon`, or edit the source and say so.
- **The cart has no count**; three extra Sheet links (home, wishlist, account) do not close the Sheet when chosen. A count is the user's call: edit the source and say so. Leave the Sheet links or add the close call, and say so.

## Slots

Content the block takes. Every `NavbarECommerceProps` field below marked "from the default copy" is a `NavbarECommerceCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `categories` | `NavbarLinkItem[]` | optional | from the default copy |  | Category label (repeats) (`categories[].label`); Categories | The categories, in reading order, each with an icon after its name. The `current` one carries the `accent` fill. |
| `homeLabel` | `string` | optional | from the default copy |  |  | The home button's name. |
| `wishlistLabel` | `string` | optional | from the default copy |  |  | The wishlist button's name. |
| `cartLabel` | `string` | optional | from the default copy |  |  | The cart button's name. |
| `accountName` | `string` | optional | from the default copy |  |  | The account holder's name: the avatar's alternative text, and its initials while the photo loads. |
| `locale` | `Locale` | optional |  |  |  | Which language the default copy and labels are in. The page's `dir` sets the direction. |
| `logo` | `React.ReactNode` | optional |  |  |  | Your logo, a link home: Figma shows the 34px Fasla Logo. Nothing shows without it. |
| `logoHref` | `string` | optional | "/" |  |  | Where the logo links. |
| `labels` | `Partial<NavbarLabels>` | optional |  |  | Search placeholder (`labels.searchPlaceholder`) | The names only assistive tech reads, and the search placeholder, in place of `locale`'s. |
| `avatar` | `string` | optional |  |  |  | The account photo. Without it the avatar shows the name's initials. |
| `homeHref` | `string` | optional | "/" |  |  | Where home links. |
| `wishlistHref` | `string` | optional | "/wishlist" |  |  | Where the wishlist links. |
| `cartHref` | `string` | optional | "/cart" |  |  | Where the cart links. |
| `accountHref` | `string` | optional | "/account" |  |  | Where the account links, in the Sheet. |
| `searchValue` | `string` | optional |  |  |  | The search field's value, to control it. |
| `onSearchChange` | `React.ChangeEventHandler<HTMLInputElement>` | optional |  |  |  | Called as the search field changes. |
| `menuOpen` | `boolean` | optional |  |  |  | Whether the menu's Sheet is open, to control it. |
| `onMenuOpenChange` | `(open: boolean) => void` | optional |  |  |  | Called when the menu's Sheet opens or closes. |

Props `extends React.HTMLAttributes<HTMLElement>, Partial<NavbarECommerceCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `categories[].label` | Category label (repeats) (E-commerce only) | 1–2 words · up to 17 characters | 1–2 words · up to 15 characters |
| `categories` | Categories (E-commerce only) | 8 categories | 8 categories |
| `labels.searchPlaceholder` | Search placeholder (3 layouts) | 1–3 words · up to 24 characters | 1–3 words · up to 24 characters |

Slots with no documented limit: `homeLabel`, `wishlistLabel`, `cartLabel`, `accountName`, `logo`, `logoHref`, `avatar`, `homeHref`, `wishlistHref`, `cartHref`, `accountHref`, `searchValue`, `onSearchChange`, `menuOpen`, `onMenuOpenChange`.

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

- the shared `navbar` item: `NavbarAccount`, `NavbarBar`, `NavbarIconButton`, `NavbarLinks`, `NavbarLogo`, `NavbarMenu`, `NavbarSearch`, `navbarLabels`, `NavbarLabels`, `NavbarLinkItem`
- icons (lucide-react): `Baby`, `Bike`, `Brush`, `Computer`, `Heart`, `House`, `Laptop`, `Paintbrush`, `PencilRuler`, `ShoppingCart`

## Breakpoints

No container breakpoints in the source.

The block follows the window's width, not its own, through Tailwind's responsive prefixes: `md:` (10 classes), `lg:` (4 classes). The widths come from the project's Tailwind `screens`; Tailwind's defaults are sm 640px, md 768px, lg 1024px, xl 1280px and 2xl 1536px.

The source's own comment: "Mobile first: the base classes are Figma's Mobile (360), `md:` its Tablet (768) and `lg:` its Desktop (1440)."
