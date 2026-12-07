# Footer Contact-First

## Component

- Component: `FooterContactFirst`
- Registry name: `footer-contact-first`
- Import: `import { FooterContactFirst } from "@/components/blocks/footer-contact-first"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `footerContactFirstCopy` (the default copy, English and Arabic), `FooterOffice`
- Source in the registry: `registry/blocks/footer-contact-first/FooterContactFirst.tsx`
- Description: A large email link and two offices with photos and addresses, over the legal bar.

## Install

```bash
npx @smicolon/fasla-ui@latest add footer-contact-first
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `footer`, `social-icons` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/footer.json https://fasla.smicolon.com/r/social-icons.json`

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

## Slots

Content the block takes. Every `FooterContactFirstProps` field below marked "from the default copy" is a `FooterContactFirstCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `label` | `string` | optional | from the default copy |  | Eyebrow, applied by name | The small label above the address. |
| `email` | `string` | optional | from the default copy | yes | Contact line, applied by name | The address to write to, set large. Hidden when empty. |
| `sub` | `string` | optional | from the default copy | yes | Supporting sentence, applied by name | The sentence under it. Hidden when empty. |
| `offices` | `FooterOffice[]` | optional | from the default copy |  | Card or tile title (`offices[].city`), applied by name; Contact line (`offices[].email`), applied by name; Contact line (`offices[].address`), applied by name; Offices (items) | The offices, in reading order. |
| `copyright` | `string` | optional | from the default copy |  | Copyright line | The copyright line. |
| `legal` | `FooterLink[]` | optional | from the default copy | yes | Link label (`legal[].label`); Legal links | The legal links. Hidden when empty. |
| `legalLabel` | `string` | optional | from the default copy |  |  | The accessible name of the legal links. |
| `socialLabel` | `string` | optional | from the default copy |  |  | The accessible name of the social marks. |
| `officesLabel` | `string` | optional | from the default copy |  |  | The accessible name of the list of offices. |
| `locale` | `FooterLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `socials` | `SocialPlatform[]` | optional |  |  | Socials (items) | The social marks, in order. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "children">, Partial<FooterContactFirstCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `legal[].label` | Link label (required) | 1–4 words · 4–35 characters | 1–6 words · 5–38 characters |
| `label` | Eyebrow (optional, applied by name) | 1–4 words · 4–25 characters | 1–4 words · 6–20 characters |
| `sub` | Supporting sentence (optional, applied by name) | 8–29 words · 55–170 characters | 8–23 words · 56–135 characters |
| `offices[].city` | Card or tile title (required in card layouts, applied by name) | 1–6 words · 6–38 characters | 1–6 words · 6–33 characters |
| `offices[].email`, `offices[].address`, `email` | Contact line (optional, applied by name) | 1–6 words · 12–40 characters | 1–6 words · 10–39 characters |
| `copyright` | Copyright line (optional) | 3–8 words · 12–52 characters | 3–9 words · 12–51 characters |
| `legal` | Legal links (required) | drawn as 3 legal links, no cap in the code | drawn as 3 legal links, no cap in the code |
| `socials` | Socials (items) (optional) | drawn as 5 items, no cap in the code | drawn as 5 items, no cap in the code |
| `offices` | Offices (items) (optional) | drawn as 2 items, no cap in the code | drawn as 2 items, no cap in the code |

Items: `socials`: drawn as 5, no cap in the code (advisory, not a limit).

Items: `offices`: drawn as 2, no cap in the code (advisory, not a limit).

Slots with no documented limit: `legalLabel`, `socialLabel`, `officesLabel`.

The limits are ranges measured from the built layouts, not hard caps.

## Sub-parts

### `FooterOffice`

| Field | Type | Notes |
| --- | --- | --- |
| `city` | `string` | The city, as the office's heading. |
| `address` | `string[]` | The address, one line per entry. |
| `email` | `string` | The office's email address. |
| `image`? | `FooterPhoto` | The office's photo. Without one the slot shows the muted ground at the same size. |

Types this file imports from the shared `footer` item (defined there, not here):

### `FooterPhoto`

A photo a block takes as a prop: the file and its description in the block's language. Blocks ship none.

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` |  |

### `FooterLink`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `string` |  |
| `href` | `string` |  |

## Atoms it imports

- the shared `footer` item: `FooterCopyright`, `FooterLinkItem`, `FooterLogo`, `FooterRule`, `FooterSection`, `FooterLink`, `FooterLocale`, `FooterPhoto`
- [`social-icons`](../atoms/social-icons.md): `SOCIAL_PLATFORM_NAMES`, `SocialIcon`, `SocialPlatform`
- icons (lucide-react): `ArrowUpRightIcon`, `MailIcon`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop

This file also uses Tailwind's window prefixes: `md:` (1 class), `lg:` (2 classes). What they set follows the window's width, not the block's: the widths come from the project's Tailwind `screens` (rule 8).
