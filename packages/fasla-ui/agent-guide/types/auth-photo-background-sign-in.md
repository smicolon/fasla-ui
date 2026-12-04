# Authentications Photo Background Sign In

## Component

- Component: `AuthPhotoBackgroundSignIn`
- Registry name: `auth-photo-background-sign-in`
- Import: `import { AuthPhotoBackgroundSignIn } from "@/components/blocks/auth-photo-background-sign-in"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `authPhotoBackgroundSignInCopy` (the default copy, English and Arabic), `AuthPhotoBackgroundSignInLink`, `AuthPhotoBackgroundSignInImage`, `AuthPhotoBackgroundSignInProvider`, `AuthPhotoBackgroundSignInValues`
- Source in the registry: `registry/blocks/auth-photo-background-sign-in/AuthPhotoBackgroundSignIn.tsx`
- Description: A sign-in card over a full-bleed photo; pass your own photo.

## Install

```bash
npx @smicolon/fasla-ui@latest add auth-photo-background-sign-in
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `button`, `checkbox`, `input`, `social-icons` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/button.json https://fasla.smicolon.com/r/checkbox.json https://fasla.smicolon.com/r/input.json https://fasla.smicolon.com/r/social-icons.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Authentications family guide](../families/authentications.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `AuthPhotoBackgroundSignInProps` field below marked "from the default copy" is a `AuthPhotoBackgroundSignInCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The card's heading, an `h1`. |
| `description` | `React.ReactNode` | optional | from the default copy | yes | Supporting line | The line under the heading. Hidden when empty. |
| `emailLabel` | `React.ReactNode` | optional | from the default copy |  | Field label (per field) |  |
| `emailPlaceholder` | `string` | optional | from the default copy |  |  |  |
| `passwordLabel` | `React.ReactNode` | optional | from the default copy |  | Field label (per field) |  |
| `passwordPlaceholder` | `string` | optional | from the default copy |  |  |  |
| `showPassword` | `string` | optional | from the default copy |  |  | The eye button's name while the password is hidden. |
| `hidePassword` | `string` | optional | from the default copy |  |  | The eye button's name while the password shows. |
| `rememberLabel` | `string` | optional | from the default copy |  |  |  |
| `forgotPassword` | `AuthPhotoBackgroundSignInLink \| null` | optional | from the default copy | yes |  | The link at the end of the remember-me row. Hidden when null. |
| `submitLabel` | `React.ReactNode` | optional | from the default copy |  | Primary button label |  |
| `pendingLabel` | `string` | optional | from the default copy |  |  | Read out while `onSubmit` runs. |
| `error` | `React.ReactNode` | optional | from the default copy |  |  | Shown under the button when `onSubmit` rejects. |
| `dividerLabel` | `React.ReactNode` | optional | from the default copy |  |  | The word on the rule over the providers. |
| `providers` | `AuthPhotoBackgroundSignInProvider[]` | optional | from the default copy | yes | Provider button label (`providers[].label`); Providers (items) | The provider buttons. The rule and the row are hidden when empty. |
| `footerText` | `React.ReactNode` | optional | from the default copy |  | Closing link pair (the two together), applied by name | The question before the closing link. |
| `footerLink` | `AuthPhotoBackgroundSignInLink \| null` | optional | from the default copy |  | Closing link pair (the two together) (`footerLink.label`) | The closing link, to sign up. Hidden, with `footerText`, when null. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `logo` | `React.ReactNode` | optional |  |  |  | Your logo, over the heading: Figma shows the 40px icon-only Fasla Logo. Nothing shows without it. |
| `image` | `AuthPhotoBackgroundSignInImage` | optional | none: a `muted` placeholder |  |  | The photo behind the card, cropped to fill. None by default: a `muted` field of the same size. Choose a calm, dark photo the card can sit on. |
| `onSubmit` | `(values: AuthPhotoBackgroundSignInValues) => Promise<void> \| void` | optional |  |  |  | Runs when the form is sent. While its promise is pending the button shows its spinner and the form is disabled; a rejection shows `error`. |
| `onProviderSelect` | `(platform: SocialPlatform) => Promise<void> \| void` | optional |  |  |  | Runs when a provider button is pressed. That button shows its spinner while the promise is pending. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title" \| "onSubmit">, Partial<AuthPhotoBackgroundSignInCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Heading (required) | 2–5 words · up to 34 characters | 2–5 words · up to 34 characters |
| `description` | Supporting line (optional) | 8–16 words · up to 120 characters | 3–15 words · up to 95 characters |
| `emailLabel`, `passwordLabel` | Field label (per field) (required per field) | 1–3 words · up to 24 characters | 1–3 words · up to 26 characters |
| `submitLabel` | Primary button label (required) | 1–4 words · up to 28 characters | 1–3 words · up to 32 characters |
| `providers[].label` | Provider button label (optional) | 1–3 words · up to 22 characters | 1–3 words · up to 26 characters |
| `footerLink.label` | Closing link pair (the two together) (optional) | up to 40 characters together | up to 44 characters together |
| `footerText` | Closing link pair (the two together) (optional, applied by name) | up to 40 characters together | up to 44 characters together |
| `providers` | Providers (items) (optional) | drawn as 2 items, no cap in the code | drawn as 2 items, no cap in the code |

Items: `providers`: drawn as 2, no cap in the code (advisory, not a limit).

Slots with no documented limit: `emailPlaceholder`, `passwordPlaceholder`, `showPassword`, `hidePassword`, `rememberLabel`, `forgotPassword`, `pendingLabel`, `error`, `dividerLabel`, `logo`, `image`, `onSubmit`, `onProviderSelect`.

The limits are measured from the shipped copy with room to spare: past them the card grows rather than breaks, but stops reading as one glance. The Arabic numbers are Arabic-only.

## Sub-parts

### `AuthPhotoBackgroundSignInLink`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `href` | `string` |  |

### `AuthPhotoBackgroundSignInImage`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the photo. Pass "" for a purely decorative one. |

### `AuthPhotoBackgroundSignInProvider`

| Field | Type | Notes |
| --- | --- | --- |
| `platform` | `SocialPlatform` |  |
| `label` | `React.ReactNode` | The button's text: name the provider. |

### `AuthPhotoBackgroundSignInValues`

| Field | Type | Notes |
| --- | --- | --- |
| `email` | `string` |  |
| `password` | `string` |  |
| `remember` | `boolean` |  |

## Atoms it imports

- [`button`](../atoms/button.md): `Button`
- [`checkbox`](../atoms/checkbox.md): `Checkbox`
- [`input`](../atoms/input.md): `Input`
- [`social-icons`](../atoms/social-icons.md): `SocialIcon`, `SocialPlatform`
- icons (lucide-react): `Eye`, `EyeOff`, `Lock`, `Mail`

## Breakpoints

No container breakpoints in the source.

The block follows the window's width, not its own, through Tailwind's responsive prefixes: `md:` (8 classes), `lg:` (1 class). The widths come from the project's Tailwind `screens`; Tailwind's defaults are sm 640px, md 768px, lg 1024px, xl 1280px and 2xl 1536px.

The source's own comment: "Mobile first: the base classes are Figma's Mobile (360), `md:` its Tablet (768) and `lg:` its Desktop (1440)."
