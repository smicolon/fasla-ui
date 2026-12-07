# Authentications Minimal Centered Sign In

## Component

- Component: `AuthMinimalCenteredSignIn`
- Registry name: `auth-minimal-centered-sign-in`
- Import: `import { AuthMinimalCenteredSignIn } from "@/components/blocks/auth-minimal-centered-sign-in"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `authMinimalCenteredSignInCopy` (the default copy, English and Arabic), `AuthMinimalCenteredSignInLink`, `AuthMinimalCenteredSignInValues`
- Source in the registry: `registry/blocks/auth-minimal-centered-sign-in/AuthMinimalCenteredSignIn.tsx`
- Description: A quiet sign-in column with no card: a large heading, two pill fields and one large button.

## Install

```bash
npx @smicolon/fasla-ui@latest add auth-minimal-centered-sign-in
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `button`, `input` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/button.json https://fasla.smicolon.com/r/input.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Authentications family guide](../families/authentications.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **Default addresses go nowhere** (`#terms`, `#privacy`, `#forgot-password`, `#sign-up`, `#support`, `#sso`). Ask the user for the real addresses and pass them. Until you have them, the control stays as the Type draws it, goes nowhere, and is listed in the closing message as not wired (rule 22). Never write a `#` yourself.

## Slots

Content the block takes. Every `AuthMinimalCenteredSignInProps` field below marked "from the default copy" is a `AuthMinimalCenteredSignInCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The column's heading, an `h1`. |
| `description` | `React.ReactNode` | optional | from the default copy | yes | Supporting line | The line under the heading. Hidden when empty. |
| `emailLabel` | `React.ReactNode` | optional | from the default copy |  | Field label (per field) |  |
| `emailPlaceholder` | `string` | optional | from the default copy |  |  |  |
| `passwordLabel` | `React.ReactNode` | optional | from the default copy |  | Field label (per field) |  |
| `passwordPlaceholder` | `string` | optional | from the default copy |  |  |  |
| `showPassword` | `string` | optional | from the default copy |  |  | The eye button's name while the password is hidden. |
| `hidePassword` | `string` | optional | from the default copy |  |  | The eye button's name while the password shows. |
| `submitLabel` | `React.ReactNode` | optional | from the default copy |  | Primary button label |  |
| `pendingLabel` | `string` | optional | from the default copy |  |  | Read out while `onSubmit` runs. |
| `error` | `React.ReactNode` | optional | from the default copy |  |  | Shown under the button when `onSubmit` rejects. |
| `forgotPassword` | `AuthMinimalCenteredSignInLink \| null` | optional | from the default copy | yes |  | The first link under the form. Hidden when null. |
| `signUp` | `AuthMinimalCenteredSignInLink \| null` | optional | from the default copy | yes |  | The second, quieter link, to sign up. Hidden when null. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `logo` | `React.ReactNode` | optional |  |  |  | Your logo, over the heading: Figma shows the 36px icon-only Fasla Logo. Nothing shows without it. |
| `onSubmit` | `(values: AuthMinimalCenteredSignInValues) => Promise<void> \| void` | optional |  |  |  | Runs when the form is sent. While its promise is pending the button shows its spinner and the form is disabled; a rejection shows `error`. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title" \| "onSubmit">, Partial<AuthMinimalCenteredSignInCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Heading (required) | 2–5 words · up to 34 characters | 2–5 words · up to 34 characters |
| `description` | Supporting line (optional) | 8–16 words · up to 120 characters | 3–15 words · up to 95 characters |
| `emailLabel`, `passwordLabel` | Field label (per field) (required per field) | 1–3 words · up to 24 characters | 1–3 words · up to 26 characters |
| `submitLabel` | Primary button label (required) | 1–4 words · up to 28 characters | 1–3 words · up to 32 characters |

Slots with no documented limit: `emailPlaceholder`, `passwordPlaceholder`, `showPassword`, `hidePassword`, `pendingLabel`, `error`, `forgotPassword`, `signUp`, `logo`, `onSubmit`.

The limits are measured from the shipped copy with room to spare: past them the card grows rather than breaks, but stops reading as one glance. The Arabic numbers are Arabic-only.

## Sub-parts

### `AuthMinimalCenteredSignInLink`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `href` | `string` |  |

### `AuthMinimalCenteredSignInValues`

| Field | Type | Notes |
| --- | --- | --- |
| `email` | `string` |  |
| `password` | `string` |  |

## Atoms it imports

- [`button`](../atoms/button.md): `Button`
- [`input`](../atoms/input.md): `Input`
- icons (lucide-react): `Eye`, `EyeOff`

## Breakpoints

No container breakpoints in the source.

The block follows the window's width, not its own, through Tailwind's responsive prefixes: `md:` (4 classes), `lg:` (2 classes). The widths come from the project's Tailwind `screens`; Tailwind's defaults are sm 640px, md 768px, lg 1024px, xl 1280px and 2xl 1536px.

The source's own comment: "Mobile first: the base classes are Figma's Mobile (360), `md:` its Tablet (768) and `lg:` its Desktop (1440)."
