# Authentications Social-First Sign In

## Component

- Component: `AuthSocialFirstSignIn`
- Registry name: `auth-social-first-sign-in`
- Import: `import { AuthSocialFirstSignIn } from "@/components/blocks/auth-social-first-sign-in"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `authSocialFirstSignInCopy` (the default copy, English and Arabic), `AuthSocialFirstSignInLink`, `AuthSocialFirstSignInProvider`
- Source in the registry: `registry/blocks/auth-social-first-sign-in/AuthSocialFirstSignIn.tsx`
- Description: Provider buttons first, then one email field, for a single screen that signs people in or up.

## Install

```bash
npx @smicolon/fasla-ui@latest add auth-social-first-sign-in
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `button`, `input`, `social-icons` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/button.json https://fasla.smicolon.com/r/input.json https://fasla.smicolon.com/r/social-icons.json`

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

Content the block takes. Every `AuthSocialFirstSignInProps` field below marked "from the default copy" is a `AuthSocialFirstSignInCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The column's heading, an `h1`. |
| `description` | `React.ReactNode` | optional | from the default copy | yes | Supporting line | The line under the heading. Hidden when empty. |
| `providers` | `AuthSocialFirstSignInProvider[]` | optional | from the default copy |  | Provider button label (`providers[].label`); Providers (items) | The pill buttons, in order. The rule under them hides with them when empty. |
| `dividerLabel` | `React.ReactNode` | optional | from the default copy |  |  | The word on the rule between the providers and the email field. |
| `emailLabel` | `React.ReactNode` | optional | from the default copy |  | Field label (per field) |  |
| `emailPlaceholder` | `string` | optional | from the default copy |  |  |  |
| `submitLabel` | `React.ReactNode` | optional | from the default copy |  | Primary button label |  |
| `pendingLabel` | `string` | optional | from the default copy |  |  | Read out while `onSubmit` runs. |
| `error` | `React.ReactNode` | optional | from the default copy |  |  | Shown under Continue when `onSubmit` rejects. |
| `legalLinks` | `AuthSocialFirstSignInLink[]` | optional | from the default copy | yes | Legal links (items) | The links at the foot, with a rule between each. Hidden when empty. |
| `legalLabel` | `string` | optional | from the default copy |  |  | The name assistive tech reads for the foot's links. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `logo` | `React.ReactNode` | optional |  |  |  | Your logo, over the heading: Figma shows the Fasla Logo lockup, 34px tall. Nothing shows without it. |
| `onProviderSelect` | `(method: AuthSocialFirstSignInMethod) => Promise<void> \| void` | optional |  |  |  | Runs when a provider button is pressed. That button shows its spinner and the rest of the column dims until the promise settles. |
| `onSubmit` | `(values: { email: string }) => Promise<void> \| void` | optional |  |  |  | Runs when the email is sent. While its promise is pending Continue shows its spinner; a rejection shows `error`. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title" \| "onSubmit">, Partial<AuthSocialFirstSignInCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Heading (required) | 2–5 words · up to 34 characters | 2–5 words · up to 34 characters |
| `description` | Supporting line (optional) | 8–16 words · up to 120 characters | 3–15 words · up to 95 characters |
| `emailLabel` | Field label (per field) (required per field) | 1–3 words · up to 24 characters | 1–3 words · up to 26 characters |
| `submitLabel` | Primary button label (required) | 1–4 words · up to 28 characters | 1–3 words · up to 32 characters |
| `providers[].label` | Provider button label (optional) | 1–3 words · up to 22 characters | 1–3 words · up to 26 characters |
| `providers` | Providers (items) (optional) | drawn as 4 items, no cap in the code | drawn as 4 items, no cap in the code |
| `legalLinks` | Legal links (items) (optional) | drawn as 2 items, no cap in the code | drawn as 2 items, no cap in the code |

Items: `providers`: drawn as 4, no cap in the code (advisory, not a limit).

Items: `legalLinks`: drawn as 2, no cap in the code (advisory, not a limit).

Slots with no documented limit: `dividerLabel`, `emailPlaceholder`, `pendingLabel`, `error`, `legalLabel`, `logo`, `onProviderSelect`, `onSubmit`.

The limits are measured from the shipped copy with room to spare: past them the card grows rather than breaks, but stops reading as one glance. The Arabic numbers are Arabic-only.

## Sub-parts

### `AuthSocialFirstSignInLink`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `href` | `string` |  |

### `AuthSocialFirstSignInProvider`

| Field | Type | Notes |
| --- | --- | --- |
| `method` | `AuthSocialFirstSignInMethod` |  |
| `label` | `React.ReactNode` | The button's text: name the provider. |

## Atoms it imports

- [`button`](../atoms/button.md): `Button`
- [`input`](../atoms/input.md): `Input`
- [`social-icons`](../atoms/social-icons.md): `SocialIcon`, `SocialPlatform`
- icons (lucide-react): `ArrowRight`, `Phone`

## Breakpoints

No container breakpoints in the source.

The block follows the window's width, not its own, through Tailwind's responsive prefixes: `md:` (4 classes), `lg:` (2 classes). The widths come from the project's Tailwind `screens`; Tailwind's defaults are sm 640px, md 768px, lg 1024px, xl 1280px and 2xl 1536px.

The source's own comment: "Mobile first: the base classes are Figma's Mobile (360), `md:` its Tablet (768) and `lg:` its Desktop (1440)."
