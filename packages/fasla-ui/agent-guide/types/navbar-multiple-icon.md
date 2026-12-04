# Navbar Multiple Icon

## Component

- Component: `NavbarMultipleIcon`
- Registry name: `navbar-multiple-icon`
- Import: `import { NavbarMultipleIcon } from "@/components/blocks/navbar-multiple-icon"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `navbarMultipleIconCopy` (the default copy, English and Arabic)
- Source in the registry: `registry/blocks/navbar-multiple-icon/NavbarMultipleIcon.tsx`
- Description: Notifications, messages, search and an account menu beside the logo.

## Install

```bash
npx @smicolon/fasla-ui@latest add navbar-multiple-icon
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

- **Icon buttons do nothing without a handler**: search (`onSearchClick`), bell (`onNotificationsClick`), messages (`onMessagesClick`). Wire them to the user's code, or leave them visible and unwired and name them in the closing message (rule 22).
- **The unread dot is drawn by default** (`unread` is true) and has no count. Pass `unread` from the real state (false when none). Do not add a number unless the user asks.
- **The account menu's "Log out" is a link** (`accountItems` are links with an address); there is no sign-out handler. Point it to the user's sign-out address, or edit the source to call the project's sign-out, only when the project has one; otherwise leave it as it is and say so (rule 22).

## Slots

Content the block takes. Every `NavbarMultipleIconProps` field below marked "from the default copy" is a `NavbarMultipleIconCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `accountName` | `string` | optional | from the default copy |  | Account name | The account holder's name, beside the avatar. |
| `accountItems` | `{ label: string; href: string }[]` | optional | from the default copy |  | Account items (items), passed in parts: the limit counts all parts together | The account menu's pages. |
| `messagesLabel` | `string` | optional | from the default copy |  |  | The messages button's name. |
| `locale` | `Locale` | optional |  |  |  | Which language the default copy and labels are in. The page's `dir` sets the direction. |
| `logo` | `React.ReactNode` | optional |  |  |  | Your logo, a link home: Figma shows the 34px Fasla Logo. Nothing shows without it. |
| `logoHref` | `string` | optional | "/" |  |  | Where the logo links. |
| `labels` | `Partial<NavbarLabels>` | optional |  |  |  | The names only assistive tech reads, in place of `locale`'s. |
| `avatar` | `string` | optional |  |  |  | The account photo. Without it the avatar shows the name's initials. |
| `unread` | `boolean` | optional | true |  |  | Shows the notification dot on the bell. |
| `onNotificationsClick` | `React.MouseEventHandler<HTMLButtonElement>` | optional |  |  |  | Called when the bell is pressed. |
| `onMessagesClick` | `React.MouseEventHandler<HTMLButtonElement>` | optional |  |  |  | Called when the messages button is pressed. |
| `onSearchClick` | `React.MouseEventHandler<HTMLButtonElement>` | optional |  |  |  | Called when the search button is pressed. |

Props `extends React.HTMLAttributes<HTMLElement>, Partial<NavbarMultipleIconCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `accountName` | Account name (Multiple Icon only) | 2 words · up to 16 characters | 2 words · up to 14 characters |
| `accountItems` | Account items (items) (optional) | drawn as 3 items, no cap in the code | drawn as 3 items, no cap in the code |

Items: `accountItems`: drawn as 3, no cap in the code (advisory, not a limit).

Passed in parts: `accountItems`. The limit counts all parts together.

Slots with no documented limit: `messagesLabel`, `logo`, `logoHref`, `labels`, `avatar`, `unread`, `onNotificationsClick`, `onMessagesClick`, `onSearchClick`.

The Arabic numbers are measured on the Arabic Desktop variants; the English figures are English-only.

## Sub-parts

Types this file imports from the shared `navbar` item (defined there, not here):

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

- the shared `navbar` item: `NavbarAccount`, `NavbarBar`, `NavbarIconButton`, `NavbarLogo`, `NavbarNotifications`, `navbarLabels`, `NavbarLabels`
- icons (lucide-react): `Mail`, `Search`

## Breakpoints

No container breakpoints in the source.

The block follows the window's width, not its own, through Tailwind's responsive prefixes: `md:` (3 classes), `lg:` (1 class). The widths come from the project's Tailwind `screens`; Tailwind's defaults are sm 640px, md 768px, lg 1024px, xl 1280px and 2xl 1536px.

The source's own comment: "Mobile first: the base classes are Figma's Mobile (360), `md:` its Tablet (768) and `lg:` its Desktop (1440)."
