# Authentications Forgot Password

## Component

- Component: `AuthForgotPassword`
- Registry name: `auth-forgot-password`
- Import: `import { AuthForgotPassword } from "@/components/blocks/auth-forgot-password"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `authForgotPasswordCopy` (the default copy, English and Arabic), `AuthForgotPasswordLink`, `AuthForgotPasswordHelpLink`
- Source in the registry: `registry/blocks/auth-forgot-password/AuthForgotPassword.tsx`
- Description: An email field that sends a reset link, with a way back to sign in and two ways to get help.

## Install

```bash
npx @smicolon/fasla-ui@latest add auth-forgot-password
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

Content the block takes. Every `AuthForgotPasswordProps` field below marked "from the default copy" is a `AuthForgotPasswordCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `backLink` | `AuthForgotPasswordLink \| null` | optional | from the default copy | yes |  | The link over the heading, back to sign in. Hidden when null. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The page's heading, an `h1`. |
| `description` | `React.ReactNode` | optional | from the default copy | yes | Supporting line | The line under the heading. Hidden when empty. |
| `emailLabel` | `React.ReactNode` | optional | from the default copy |  | Field label (per field) |  |
| `emailPlaceholder` | `string` | optional | from the default copy |  |  |  |
| `submitLabel` | `React.ReactNode` | optional | from the default copy |  | Primary button label |  |
| `pendingLabel` | `string` | optional | from the default copy |  |  | Read out while `onSubmit` runs. |
| `sentLabel` | `React.ReactNode` | optional | from the default copy |  |  | The button's label for a moment once the link is sent. |
| `error` | `React.ReactNode` | optional | from the default copy |  |  | Shown under the button when `onSubmit` rejects. |
| `helpHeading` | `React.ReactNode` | optional | from the default copy |  |  | The small heading over the help links. |
| `helpLinks` | `AuthForgotPasswordHelpLink[]` | optional | from the default copy | yes | Help links (items) | The ways to get help under the rule. The rule and the list are hidden when empty. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `onSubmit` | `(values: { email: string }) => Promise<void> \| void` | optional |  |  |  | Runs when the form is sent, with the email. While its promise is pending the button shows its spinner; once it resolves the button says `sentLabel` for a moment. A rejection shows `error`. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title" \| "onSubmit">, Partial<AuthForgotPasswordCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Heading (required) | 2–5 words · up to 34 characters | 2–5 words · up to 34 characters |
| `description` | Supporting line (optional) | 8–16 words · up to 120 characters | 3–15 words · up to 95 characters |
| `emailLabel` | Field label (per field) (required per field) | 1–3 words · up to 24 characters | 1–3 words · up to 26 characters |
| `submitLabel` | Primary button label (required) | 1–4 words · up to 28 characters | 1–3 words · up to 32 characters |
| `helpLinks` | Help links (items) (optional) | drawn as 2 items, no cap in the code | drawn as 2 items, no cap in the code |

Items: `helpLinks`: drawn as 2, no cap in the code (advisory, not a limit).

Slots with no documented limit: `backLink`, `emailPlaceholder`, `pendingLabel`, `sentLabel`, `error`, `helpHeading`, `onSubmit`.

The limits are measured from the shipped copy with room to spare: past them the card grows rather than breaks, but stops reading as one glance. The Arabic numbers are Arabic-only.

## Sub-parts

### `AuthForgotPasswordLink`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `href` | `string` |  |

### `AuthForgotPasswordHelpLink`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `href` | `string` |  |
| `icon`? | `React.ReactNode` | A 14px glyph before the label. |

## Atoms it imports

- [`button`](../atoms/button.md): `Button`
- [`input`](../atoms/input.md): `Input`
- icons (lucide-react): `ArrowLeft`, `Building2`, `Check`, `CircleHelp`, `KeyRound`, `Mail`

## Breakpoints

No container breakpoints in the source.

The block follows the window's width, not its own, through Tailwind's responsive prefixes: `md:` (4 classes), `lg:` (2 classes). The widths come from the project's Tailwind `screens`; Tailwind's defaults are sm 640px, md 768px, lg 1024px, xl 1280px and 2xl 1536px.

The source's own comment: "Mobile first: the base classes are Figma's Mobile (360), `md:` its Tablet (768) and `lg:` its Desktop (1440)."
