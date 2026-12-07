# Authentications Waitlist Early Access

## Component

- Component: `AuthWaitlistEarlyAccess`
- Registry name: `auth-waitlist-early-access`
- Import: `import { AuthWaitlistEarlyAccess } from "@/components/blocks/auth-waitlist-early-access"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `authWaitlistEarlyAccessCopy` (the default copy, English and Arabic), `AuthWaitlistEarlyAccessLink`, `AuthWaitlistEarlyAccessImage`, `AuthWaitlistEarlyAccessMember`, `AuthWaitlistEarlyAccessValues`, `AuthWaitlistEarlyAccessResult`
- Source in the registry: `registry/blocks/auth-waitlist-early-access/AuthWaitlistEarlyAccess.tsx`
- Description: A waitlist sign-up beside an art panel, with the queue and what members get on day one.

## Install

```bash
npx @smicolon/fasla-ui@latest add auth-waitlist-early-access
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `avatar`, `badge`, `button`, `input` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/avatar.json https://fasla.smicolon.com/r/badge.json https://fasla.smicolon.com/r/button.json https://fasla.smicolon.com/r/input.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Authentications family guide](../families/authentications.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **Avatars.** Where this Type shows a person without a photo, the block draws initials. On an Arabic page pass a portrait for every avatar this Type lets you fill (rule 14): the initials of a name that starts with the article "ال" come out as words ("لا"). Check the avatars in the screenshot.

## Slots

Content the block takes. Every `AuthWaitlistEarlyAccessProps` field below marked "from the default copy" is a `AuthWaitlistEarlyAccessCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `badge` | `React.ReactNode` | optional | from the default copy | yes |  | The badge over the heading. Hidden when empty. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The page's heading, an `h1`. |
| `description` | `React.ReactNode` | optional | from the default copy | yes | Supporting line | The line under the heading. Hidden when empty. |
| `emailLabel` | `React.ReactNode` | optional | from the default copy |  | Field label (per field) |  |
| `emailPlaceholder` | `string` | optional | from the default copy |  |  |  |
| `referralLabel` | `React.ReactNode` | optional | from the default copy |  | Field label (per field) |  |
| `referralPlaceholder` | `string` | optional | from the default copy |  |  |  |
| `referralHint` | `React.ReactNode` | optional | from the default copy |  |  | The line under the referral field. |
| `submitLabel` | `React.ReactNode` | optional | from the default copy |  | Primary button label |  |
| `pendingLabel` | `string` | optional | from the default copy |  |  | Read out while `onSubmit` runs. |
| `error` | `React.ReactNode` | optional | from the default copy |  |  | Shown under the button when `onSubmit` rejects. |
| `members` | `AuthWaitlistEarlyAccessMember[]` | optional | from the default copy |  | Members (items) | The faces under the form. The row is hidden when both this and `queueText` are empty. |
| `queueText` | `React.ReactNode` | optional | from the default copy |  |  | The line beside the faces. |
| `successHeading` | `React.ReactNode` | optional | from the default copy |  | Heading, applied by name | The heading that replaces the form once `onSubmit` resolves. |
| `successPositionLabel` | `React.ReactNode` | optional | from the default copy |  |  | The words over the queue number, once `onSubmit` resolves with a `position`. |
| `footerText` | `React.ReactNode` | optional | from the default copy |  | Closing link pair (the two together), applied by name | The question before the closing link. |
| `footerLink` | `AuthWaitlistEarlyAccessLink \| null` | optional | from the default copy |  | Closing link pair (the two together) (`footerLink.label`) | The closing link, to sign in. Hidden, with `footerText`, when null. |
| `perksTitle` | `React.ReactNode` | optional | from the default copy |  |  | The card's title on the art, from Tablet up. The card is hidden when this and `perks` are empty. |
| `perks` | `React.ReactNode[]` | optional | from the default copy |  | Perks (items) | What members get, as ticked lines in the card. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `logo` | `React.ReactNode` | optional |  |  |  | Your logo, over the badge: Figma shows the 30px-high Fasla Logo lockup. Nothing shows without it. |
| `image` | `AuthWaitlistEarlyAccessImage` | optional | none: a `muted` placeholder |  |  | The art panel's picture. None by default: the panel shows a `muted` placeholder of the same size. |
| `onSubmit` | `(values: AuthWaitlistEarlyAccessValues) => Promise<AuthWaitlistEarlyAccessResult \| void> \| AuthWaitlistEarlyAccessResult \| void` | optional |  |  |  | Runs when the form is sent. While its promise is pending the button shows its spinner and the form is disabled; a rejection shows `error`. When it resolves the form gives way to `successHeading`, and to the queue number when it resolves with a `position`. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title" \| "onSubmit">, Partial<AuthWaitlistEarlyAccessCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Heading (required) | 2–5 words · up to 34 characters | 2–5 words · up to 34 characters |
| `successHeading` | Heading (required, applied by name) | 2–5 words · up to 34 characters | 2–5 words · up to 34 characters |
| `description` | Supporting line (optional) | 8–16 words · up to 120 characters | 3–15 words · up to 95 characters |
| `emailLabel`, `referralLabel` | Field label (per field) (required per field) | 1–3 words · up to 24 characters | 1–3 words · up to 26 characters |
| `submitLabel` | Primary button label (required) | 1–4 words · up to 28 characters | 1–3 words · up to 32 characters |
| `footerLink.label` | Closing link pair (the two together) (optional) | up to 40 characters together | up to 44 characters together |
| `footerText` | Closing link pair (the two together) (optional, applied by name) | up to 40 characters together | up to 44 characters together |
| `members` | Members (items) (optional) | drawn as 4 items, no cap in the code | drawn as 4 items, no cap in the code |
| `perks` | Perks (items) (optional) | drawn as 3 items, no cap in the code | drawn as 3 items, no cap in the code |

Items: `members`: drawn as 4, no cap in the code (advisory, not a limit).

Items: `perks`: drawn as 3, no cap in the code (advisory, not a limit).

Slots with no documented limit: `badge`, `emailPlaceholder`, `referralPlaceholder`, `referralHint`, `pendingLabel`, `error`, `queueText`, `successPositionLabel`, `perksTitle`, `logo`, `image`, `onSubmit`.

The limits are measured from the shipped copy with room to spare: past them the card grows rather than breaks, but stops reading as one glance. The Arabic numbers are Arabic-only.

## Sub-parts

### `AuthWaitlistEarlyAccessLink`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `href` | `string` |  |

### `AuthWaitlistEarlyAccessImage`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the art. Pass "" for a purely decorative one. |

### `AuthWaitlistEarlyAccessMember`

| Field | Type | Notes |
| --- | --- | --- |
| `name` | `string` | The avatar's accessible name, and its initials when there is no photo. |
| `avatar`? | `string` | Their photo. |

### `AuthWaitlistEarlyAccessValues`

| Field | Type | Notes |
| --- | --- | --- |
| `email` | `string` |  |
| `referralCode` | `string` |  |

### `AuthWaitlistEarlyAccessResult`

What `onSubmit` may resolve with: the visitor's place in the queue.

| Field | Type | Notes |
| --- | --- | --- |
| `position`? | `number` |  |

Internal components (not exported unless noted):

- `QueueNumber` takes `{ value: number }`

## Atoms it imports

- [`avatar`](../atoms/avatar.md): `Avatar`
- [`badge`](../atoms/badge.md): `Badge`
- [`button`](../atoms/button.md): `Button`
- [`input`](../atoms/input.md): `Input`
- icons (lucide-react): `ArrowRight`, `Check`, `Mail`, `Sparkles`, `Ticket`

## Breakpoints

No container breakpoints in the source.

The block follows the window's width, not its own, through Tailwind's responsive prefixes: `md:` (11 classes), `lg:` (6 classes). The widths come from the project's Tailwind `screens`; Tailwind's defaults are sm 640px, md 768px, lg 1024px, xl 1280px and 2xl 1536px.

The source's own comment: "Mobile first: the base classes are Figma's Mobile (360), `md:` its Tablet (768) and `lg:` its Desktop (1440)."
