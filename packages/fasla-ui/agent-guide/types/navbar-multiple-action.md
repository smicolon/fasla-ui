# Navbar Multiple Action

## Component

- Component: `NavbarMultipleAction`
- Registry name: `navbar-multiple-action`
- Import: `import { NavbarMultipleAction } from "@/components/blocks/navbar-multiple-action"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `navbarMultipleActionCopy` (the default copy, English and Arabic)
- Source in the registry: `registry/blocks/navbar-multiple-action/NavbarMultipleAction.tsx`
- Description: The links with a line under the current one, and Log in and Sign up buttons.

## Install

```bash
npx @smicolon/fasla-ui@latest add navbar-multiple-action
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `button`, `navbar` (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/button.json https://fasla.smicolon.com/r/navbar.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Navbar family guide](../families/navbar.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **Multiple Action's Sheet "Log in" does not close the Sheet**. Wire `onLogInClick` only when the project has a log-in handler (otherwise leave the button as it is and say so, rule 22); close the menu through `menuOpen` and `onMenuOpenChange` if the project needs it.

## Slots

Content the block takes. Every `NavbarMultipleActionProps` field below marked "from the default copy" is a `NavbarMultipleActionCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `links` | `NavbarLinkItem[]` | optional | from the default copy |  | Link label (repeats) (`links[].label`); Link label (repeats) (`links[].items[].label`), applied by name; Links per bar | The links, in reading order. The `current` one is underlined. |
| `logInLabel` | `string` | optional | from the default copy |  | Button label, applied by name | The Outline button's label. |
| `signUpLabel` | `string` | optional | from the default copy |  | Button label, applied by name | The Solid button's label. |
| `locale` | `Locale` | optional |  |  |  | Which language the default copy and labels are in. The page's `dir` sets the direction. |
| `logo` | `React.ReactNode` | optional |  |  |  | Your logo, a link home: Figma shows the 34px Fasla Logo. Nothing shows without it. |
| `logoHref` | `string` | optional | "/" |  |  | Where the logo links. |
| `labels` | `Partial<NavbarLabels>` | optional |  |  |  | The names only assistive tech reads, in place of `locale`'s. |
| `onLogInClick` | `React.MouseEventHandler<HTMLButtonElement>` | optional |  |  |  | Called when the Outline button is pressed, in the bar or in the Sheet. |
| `onSignUpClick` | `React.MouseEventHandler<HTMLButtonElement>` | optional |  |  |  | Called when the Solid button is pressed. |
| `menuOpen` | `boolean` | optional |  |  |  | Whether the menu's Sheet is open, to control it. |
| `onMenuOpenChange` | `(open: boolean) => void` | optional |  |  |  | Called when the menu's Sheet opens or closes. |

Props `extends React.HTMLAttributes<HTMLElement>, Partial<NavbarMultipleActionCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `links[].label` | Link label (repeats) (in some layouts) | 1–2 words · up to 10 characters | 1–2 words · up to 10 characters |
| `links[].items[].label` | Link label (repeats) (in some layouts, applied by name) | 1–2 words · up to 10 characters | 1–2 words · up to 10 characters |
| `links` | Links per bar (in some layouts) | 3–4 links | 3–4 links |
| `logInLabel`, `signUpLabel` | Button label (8 layouts, applied by name) | 1–2 words · up to 13 characters | 1–2 words · up to 12 characters |

Slots with no documented limit: `logo`, `logoHref`, `labels`, `onLogInClick`, `onSignUpClick`, `menuOpen`, `onMenuOpenChange`.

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

- the shared `navbar` item: `NavbarBar`, `NavbarLinks`, `NavbarLogo`, `NavbarMenu`, `navbarLabels`, `NavbarLabels`, `NavbarLinkItem`
- [`button`](../atoms/button.md): `Button`

## Breakpoints

No container breakpoints in the source.

The block follows the window's width, not its own, through Tailwind's responsive prefixes: `md:` (4 classes), `lg:` (1 class). The widths come from the project's Tailwind `screens`; Tailwind's defaults are sm 640px, md 768px, lg 1024px, xl 1280px and 2xl 1536px.

The source's own comment: "Mobile first: the base classes are Figma's Mobile (360), `md:` its Tablet (768) and `lg:` its Desktop (1440)."
