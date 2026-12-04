# Authentications Tabbed Sign In / Sign Up

## Component

- Component: `AuthTabbedSignInSignUp`
- Registry name: `auth-tabbed-sign-in-sign-up`
- Import: `import { AuthTabbedSignInSignUp } from "@/components/blocks/auth-tabbed-sign-in-sign-up"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `authTabbedSignInSignUpCopy` (the default copy, English and Arabic), `AuthTabbedSignInSignUpLink`, `AuthTabbedSignInSignUpProvider`, `AuthTabbedSignInSignUpSignInValues`, `AuthTabbedSignInSignUpSignUpValues`
- Source in the registry: `registry/blocks/auth-tabbed-sign-in-sign-up/AuthTabbedSignInSignUp.tsx`
- Description: One card that switches between signing in and creating an account, with provider icon buttons below.

## Install

```bash
npx @smicolon/fasla-ui@latest add auth-tabbed-sign-in-sign-up
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `button`, `checkbox`, `input`, `social-icons`, `tabs` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/button.json https://fasla.smicolon.com/r/checkbox.json https://fasla.smicolon.com/r/input.json https://fasla.smicolon.com/r/social-icons.json https://fasla.smicolon.com/r/tabs.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Authentications family guide](../families/authentications.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `AuthTabbedSignInSignUpProps` field below marked "from the default copy" is a `AuthTabbedSignInSignUpCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The card's heading, an `h1`. |
| `description` | `React.ReactNode` | optional | from the default copy | yes | Supporting line | The line under the heading. Hidden when empty. |
| `signInTab` | `React.ReactNode` | optional | from the default copy |  |  | The tab names. |
| `signUpTab` | `React.ReactNode` | optional | from the default copy |  |  |  |
| `tabsLabel` | `string` | optional | from the default copy |  |  | Names the tab pair for screen readers. |
| `nameLabel` | `React.ReactNode` | optional | from the default copy |  | Field label (per field) |  |
| `namePlaceholder` | `string` | optional | from the default copy |  |  |  |
| `emailLabel` | `React.ReactNode` | optional | from the default copy |  | Field label (per field) |  |
| `emailPlaceholder` | `string` | optional | from the default copy |  |  |  |
| `passwordLabel` | `React.ReactNode` | optional | from the default copy |  | Field label (per field) |  |
| `passwordPlaceholder` | `string` | optional | from the default copy |  |  |  |
| `newPasswordPlaceholder` | `string` | optional | from the default copy |  |  | The Sign up panel's password placeholder: what the password needs. |
| `showPassword` | `string` | optional | from the default copy |  |  | The eye button's name while the password is hidden. |
| `hidePassword` | `string` | optional | from the default copy |  |  | The eye button's name while the password shows. |
| `rememberLabel` | `string` | optional | from the default copy |  |  |  |
| `forgotPassword` | `AuthTabbedSignInSignUpLink \| null` | optional | from the default copy | yes |  | The link at the end of the remember-me row. Hidden when null. |
| `signInLabel` | `React.ReactNode` | optional | from the default copy |  | Primary button label, applied by name |  |
| `signUpLabel` | `React.ReactNode` | optional | from the default copy |  | Primary button label, applied by name |  |
| `pendingLabel` | `string` | optional | from the default copy |  |  | Read out while a form's callback runs. |
| `error` | `React.ReactNode` | optional | from the default copy |  |  | Shown under a form's button when its callback rejects. |
| `dividerLabel` | `React.ReactNode` | optional | from the default copy |  |  | The words between the two rules over the providers. |
| `providers` | `AuthTabbedSignInSignUpProvider[]` | optional | from the default copy | yes | Provider button label (`providers[].label`); Providers (items) | The provider icon buttons. The divider and the row are hidden when empty. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `logo` | `React.ReactNode` | optional |  |  |  | Your logo, over the heading: Figma shows the 40px icon-only Fasla Logo. Nothing shows without it. |
| `defaultTab` | `AuthTabbedSignInSignUpTab` | optional | "sign-in" |  |  | The tab open on first render. |
| `onTabChange` | `(tab: AuthTabbedSignInSignUpTab) => void` | optional |  |  |  | Runs when a tab is chosen. |
| `onSignIn` | `(values: AuthTabbedSignInSignUpSignInValues) => Promise<void> \| void` | optional |  |  |  | Runs when the Sign in form is sent. While its promise is pending the button shows its spinner and the form is disabled; a rejection shows `error`. |
| `onSignUp` | `(values: AuthTabbedSignInSignUpSignUpValues) => Promise<void> \| void` | optional |  |  |  | Runs when the Sign up form is sent, the same way. |
| `onProviderSelect` | `(platform: SocialPlatform) => Promise<void> \| void` | optional |  |  |  | Runs when a provider button is pressed. That button shows its spinner while the promise is pending. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title" \| "onSubmit">, Partial<AuthTabbedSignInSignUpCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Heading (required) | 2–5 words · up to 34 characters | 2–5 words · up to 34 characters |
| `description` | Supporting line (optional) | 8–16 words · up to 120 characters | 3–15 words · up to 95 characters |
| `emailLabel`, `passwordLabel`, `nameLabel` | Field label (per field) (required per field) | 1–3 words · up to 24 characters | 1–3 words · up to 26 characters |
| `signInLabel`, `signUpLabel` | Primary button label (required, applied by name) | 1–4 words · up to 28 characters | 1–3 words · up to 32 characters |
| `providers[].label` | Provider button label (optional) | 1–3 words · up to 22 characters | 1–3 words · up to 26 characters |
| `providers` | Providers (items) (optional) | drawn as 4 items, no cap in the code | drawn as 4 items, no cap in the code |

Items: `providers`: drawn as 4, no cap in the code (advisory, not a limit).

Slots with no documented limit: `signInTab`, `signUpTab`, `tabsLabel`, `namePlaceholder`, `emailPlaceholder`, `passwordPlaceholder`, `newPasswordPlaceholder`, `showPassword`, `hidePassword`, `rememberLabel`, `forgotPassword`, `pendingLabel`, `error`, `dividerLabel`, `logo`, `defaultTab`, `onTabChange`, `onSignIn`, `onSignUp`, `onProviderSelect`.

The limits are measured from the shipped copy with room to spare: past them the card grows rather than breaks, but stops reading as one glance. The Arabic numbers are Arabic-only.

## Sub-parts

### `AuthTabbedSignInSignUpLink`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `href` | `string` |  |

### `AuthTabbedSignInSignUpProvider`

| Field | Type | Notes |
| --- | --- | --- |
| `platform` | `SocialPlatform` |  |
| `label` | `string` | The icon button's accessible name: name the provider. |

### `AuthTabbedSignInSignUpSignInValues`

| Field | Type | Notes |
| --- | --- | --- |
| `email` | `string` |  |
| `password` | `string` |  |
| `remember` | `boolean` |  |

### `AuthTabbedSignInSignUpSignUpValues`

| Field | Type | Notes |
| --- | --- | --- |
| `name` | `string` |  |
| `email` | `string` |  |
| `password` | `string` |  |

Internal components (not exported unless noted):

- `PanelForm` takes `React.FormHTMLAttributes<HTMLFormElement> & { panel: AuthTabbedSignInSignUpTab; onShown: (form: HTMLElement) => void }`
- `PasswordInput` takes `{ label: React.ReactNode placeholder: string showLabel: string hideLabel: string autoComplete: string }`

## Atoms it imports

- [`button`](../atoms/button.md): `Button`
- [`checkbox`](../atoms/checkbox.md): `Checkbox`
- [`input`](../atoms/input.md): `Input`
- [`social-icons`](../atoms/social-icons.md): `SocialIcon`, `SocialPlatform`
- [`tabs`](../atoms/tabs.md): `Tabs`, `TabsContent`, `TabsList`, `TabsTrigger`
- icons (lucide-react): `Eye`, `EyeOff`, `Lock`, `Mail`, `User`

## Breakpoints

No container breakpoints in the source.

The block follows the window's width, not its own, through Tailwind's responsive prefixes: `md:` (4 classes), `lg:` (2 classes). The widths come from the project's Tailwind `screens`; Tailwind's defaults are sm 640px, md 768px, lg 1024px, xl 1280px and 2xl 1536px.

The source's own comment: "Mobile first: the base classes are Figma's Mobile (360), `md:` its Tablet (768) and `lg:` its Desktop (1440)."
