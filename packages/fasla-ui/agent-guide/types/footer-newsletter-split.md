# Footer Newsletter Split

## Component

- Component: `FooterNewsletterSplit`
- Registry name: `footer-newsletter-split`
- Import: `import { FooterNewsletterSplit } from "@/components/blocks/footer-newsletter-split"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `footerNewsletterSplitCopy` (the default copy, English and Arabic)
- Source in the registry: `registry/blocks/footer-newsletter-split/FooterNewsletterSplit.tsx`
- Description: A newsletter form beside the link grid, with sending, sent, error and invalid states.

## Install

```bash
npx @smicolon/fasla-ui@latest add footer-newsletter-split
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `fasla-logo`, `footer`, `social-icons` (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/fasla-logo.json https://fasla.smicolon.com/r/footer.json https://fasla.smicolon.com/r/social-icons.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Footer family guide](../families/footer.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **Fasla's logo**, drawn by the shared `FooterLogo` or by `FaslaLogo` directly, with no prop to replace or hide it. The user's brand is not Fasla. Edit the source (rule 1): change `FooterLogo` once in the shared `footer` item to draw the user's logo, and edit `footer-newsletter-split` and `footer-wide-sitemap-mega`, which import `FaslaLogo` themselves. In the closing message say that you edited the source and which logo you used, and ask the user for the logo if you do not have it. Never ship Fasla's logo on the user's page
- **Social links** all go nowhere (their address is `#`). Ask the user for the addresses of the channels they use and edit them into the source (the shared `FooterSocial` part takes an address per platform); pass `socials` only for those channels. Until you have the addresses, the icons stay visible, go nowhere, and are listed in the closing message as not wired (rule 22). Never write a `#` yourself
- **Newsletter form** shows "sent" without sending when no handler is passed. Pass `onSubscribe` only if the user gave a mailing-list backend. If not, leave the form as the block draws it, unwired, and say in the closing message that it shows "sent" although nothing is sent (rule 22)

## Slots

Content the block takes. Every `FooterNewsletterSplitProps` field below marked "from the default copy" is a `FooterNewsletterSplitCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `headline` | `string` | optional | from the default copy |  | Headline |  |
| `sub` | `string` | optional | from the default copy |  | Supporting sentence, applied by name |  |
| `placeholder` | `string` | optional | from the default copy |  | Input placeholder | The email field's placeholder. |
| `emailLabel` | `string` | optional | from the default copy |  |  | The email field's accessible name. |
| `submitLabel` | `string` | optional | from the default copy |  | Button label, applied by name |  |
| `microcopy` | `string` | optional | from the default copy | yes |  | The small print under the form. Hidden when empty. |
| `sentMessage` | `string` | optional | from the default copy |  |  | What replaces the form after it is sent. |
| `errorMessage` | `string` | optional | from the default copy |  |  | The line under the field when sending failed. |
| `invalidMessage` | `string` | optional | from the default copy |  |  | The line under the field when the address isn't an address. |
| `columns` | `FooterColumn[]` | optional | from the default copy |  | Link label (`columns[].links[].label`); Column title (`columns[].title`); Links per column (`columns[].links`); Columns | The link columns, in reading order. |
| `copyright` | `string` | optional | from the default copy |  | Copyright line |  |
| `legal` | `FooterLink[]` | optional | from the default copy |  | Link label (`legal[].label`); Legal links |  |
| `legalLabel` | `string` | optional | from the default copy |  |  | The accessible name of the legal links. |
| `locale` | `FooterLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `socials` | `SocialPlatform[]` | optional |  |  | Socials (items) | The social marks, in order. |
| `status` | `FooterFormStatus` | optional |  |  |  | Holds the form in a chosen state. |
| `onSubscribe` | `(email: string) => void \| Promise<void>` | optional |  |  |  | Called with the address. Return a promise: the form shows its spinner until it settles, and its error line if it throws. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "children">, Partial<FooterNewsletterSplitCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `columns[].links[].label`, `legal[].label` | Link label (required) | 1–4 words · 4–35 characters | 1–6 words · 5–38 characters |
| `columns[].title` | Column title (required) | 1–2 words · 4–16 characters | 1–3 words · 5–15 characters |
| `headline` | Headline (optional) | 3–10 words · 15–60 characters | 2–9 words · 11–51 characters |
| `sub` | Supporting sentence (optional, applied by name) | 8–29 words · 55–170 characters | 8–23 words · 56–135 characters |
| `submitLabel` | Button label (optional, applied by name) | 1–4 words · 2–28 characters | 1–5 words · 2–35 characters |
| `placeholder` | Input placeholder (optional) | 1–8 words · 15–58 characters | 1–10 words · 15–56 characters |
| `copyright` | Copyright line (optional) | 3–8 words · 12–52 characters | 3–9 words · 12–51 characters |
| `columns[].links` | Links per column (required) | drawn as 5 links, no cap in the code | drawn as 5 links, no cap in the code |
| `columns` | Columns (required) | drawn as 3 columns, no cap in the code | drawn as 3 columns, no cap in the code |
| `legal` | Legal links (required) | drawn as 3 legal links, no cap in the code | drawn as 3 legal links, no cap in the code |
| `socials` | Socials (items) (optional) | drawn as 5 items, no cap in the code | drawn as 5 items, no cap in the code |

Items: `socials`: drawn as 5, no cap in the code (advisory, not a limit).

Slots with no documented limit: `emailLabel`, `microcopy`, `sentMessage`, `errorMessage`, `invalidMessage`, `legalLabel`, `status`, `onSubscribe`.

The limits are ranges measured from the built layouts, not hard caps.

## Sub-parts

Types this file imports from the shared `footer` item (defined there, not here):

### `FooterLink`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `string` |  |
| `href` | `string` |  |

### `FooterColumn`

| Field | Type | Notes |
| --- | --- | --- |
| `title` | `string` |  |
| `links` | `FooterLink[]` |  |

Internal components (not exported unless noted):

- `SplitColumn` takes `{ column: FooterColumn }`
- `SocialMarks` takes `{ platforms: SocialPlatform[] }`

## Atoms it imports

- the shared `footer` item: `FOOTER_COMMON`, `FOOTER_FORM_COPY`, `FooterColumnTitle`, `FooterCopyright`, `FooterLinkItem`, `FooterNewsletterForm`, `FooterRule`, `FooterSection`, `FooterColumn`, `FooterFormStatus`, `FooterLink`, `FooterLocale`
- [`fasla-logo`](../atoms/fasla-logo.md): `FaslaLogo`
- [`social-icons`](../atoms/social-icons.md): `SOCIAL_PLATFORM_NAMES`, `SocialIcon`, `SocialPlatform`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop

This file also uses Tailwind's window prefixes: `md:` (1 class), `lg:` (1 class). What they set follows the window's width, not the block's: the widths come from the project's Tailwind `screens` (rule 8).
