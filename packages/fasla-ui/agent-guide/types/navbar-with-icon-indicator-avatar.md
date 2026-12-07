# Navbar With Icon Indicator & Avatar

## Component

- Component: `NavbarWithIconIndicatorAvatar`
- Registry name: `navbar-with-icon-indicator-avatar`
- Import: `import { NavbarWithIconIndicatorAvatar } from "@/components/blocks/navbar-with-icon-indicator-avatar"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `navbarWithIconIndicatorAvatarCopy` (the default copy, English and Arabic)
- Source in the registry: `registry/blocks/navbar-with-icon-indicator-avatar/NavbarWithIconIndicatorAvatar.tsx`
- Description: The logo, a bell with its notification dot, and the account's avatar.

## Install

```bash
npx @smicolon/fasla-ui@latest add navbar-with-icon-indicator-avatar
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `navbar` (the install brings them with the block)
- npm packages it needs: none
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

- **The bell does nothing without a handler** (`onNotificationsClick`). Wire it to the user's code, or leave it visible and unwired and name it in the closing message (rule 22).
- **The unread dot is drawn by default** (`unread` is true) and has no count. Pass `unread` from the real state (false when none). Do not add a number unless the user asks.
- **The account is only an avatar** in five Types: a plain element with the initials or the photo, no menu. Pass the signed-in user's `accountName` (and `avatar`); with no accounts on the site, choose a Type without an avatar. For a menu, use `navbar-multiple-icon`, or edit the source and say so.

## Slots

Content the block takes. Every `NavbarWithIconIndicatorAvatarProps` field below marked "from the default copy" is a `NavbarWithIconIndicatorAvatarCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `accountName` | `string` | optional | from the default copy |  |  | The account holder's name: the avatar's alternative text, and its initials while the photo loads. |
| `locale` | `Locale` | optional |  |  |  | Which language the default copy and labels are in. The page's `dir` sets the direction. |
| `logo` | `React.ReactNode` | optional |  |  |  | Your logo, a link home: Figma shows the 34px Fasla Logo. Nothing shows without it. |
| `logoHref` | `string` | optional | "/" |  |  | Where the logo links. |
| `labels` | `Partial<NavbarLabels>` | optional |  |  |  | The names only assistive tech reads, in place of `locale`'s. |
| `avatar` | `string` | optional |  |  |  | The account photo. Without it the avatar shows the name's initials. |
| `unread` | `boolean` | optional | true |  |  | Shows the notification dot on the bell. |
| `onNotificationsClick` | `React.MouseEventHandler<HTMLButtonElement>` | optional |  |  |  | Called when the bell is pressed. |

Props `extends React.HTMLAttributes<HTMLElement>, Partial<NavbarWithIconIndicatorAvatarCopy>`

## Limits

No slot of this Type has a limit of its own in the limits file.

Slots with no documented limit: `accountName`, `logo`, `logoHref`, `labels`, `avatar`, `unread`, `onNotificationsClick`.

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

- the shared `navbar` item: `NavbarAccount`, `NavbarBar`, `NavbarLogo`, `NavbarNotifications`, `navbarLabels`, `NavbarLabels`

## Breakpoints

No container breakpoints in the source.
