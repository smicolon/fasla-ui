# Footer Four-Column Directory

## Component

- Component: `FooterFourColumnDirectory`
- Registry name: `footer-four-column-directory`
- Import: `import { FooterFourColumnDirectory } from "@/components/blocks/footer-four-column-directory"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `footerFourColumnDirectoryCopy` (the default copy, English and Arabic)
- Source in the registry: `registry/blocks/footer-four-column-directory/FooterFourColumnDirectory.tsx`
- Description: The brand block with five social marks beside four link columns, a hairline and the legal bar.

## Install

```bash
npx @smicolon/fasla-ui@latest add footer-four-column-directory
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `footer`, `social-icons` (the install brings them with the block)
- npm packages it needs: none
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

- **Social links** all go nowhere (their address is `#`). Ask the user for the addresses of the channels they use and edit them into the source (the shared `FooterSocial` part takes an address per platform); pass `socials` only for those channels. Until you have the addresses, the icons stay visible, go nowhere, and are listed in the closing message as not wired (rule 22). Never write a `#` yourself
- **Four-Column Directory with two columns leaves the far third empty**: the block is drawn for four columns, so the brand block and two short columns sit to one side. Use it for 3 or 4 columns

## Slots

Content the block takes. Every `FooterFourColumnDirectoryProps` field below marked "from the default copy" is a `FooterFourColumnDirectoryCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `blurb` | `string` | optional | from the default copy | yes | Brand blurb | The sentence beside the logo. Hidden when empty. |
| `columns` | `FooterColumn[]` | optional | from the default copy |  | Link label (`columns[].links[].label`); Column title (`columns[].title`); Links per column (`columns[].links`); Columns | The link columns, in reading order. |
| `copyright` | `string` | optional | from the default copy |  | Copyright line | The copyright line. |
| `legal` | `FooterLink[]` | optional | from the default copy |  | Link label (`legal[].label`); Legal links | The legal links. |
| `legalLabel` | `string` | optional | from the default copy |  |  | The accessible name of the legal links. |
| `locale` | `FooterLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `socials` | `SocialPlatform[]` | optional |  |  | Socials (items) | The social marks, in order. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "children">, Partial<FooterFourColumnDirectoryCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `columns[].links[].label`, `legal[].label` | Link label (required) | 1–4 words · 4–35 characters | 1–6 words · 5–38 characters |
| `columns[].title` | Column title (required) | 1–2 words · 4–16 characters | 1–3 words · 5–15 characters |
| `blurb` | Brand blurb (optional) | 4–22 words · 30–145 characters | 3–20 words · 21–133 characters |
| `copyright` | Copyright line (optional) | 3–8 words · 12–52 characters | 3–9 words · 12–51 characters |
| `columns[].links` | Links per column (required) | drawn as 6 links, no cap in the code | drawn as 6 links, no cap in the code |
| `columns` | Columns (required) | drawn as 4 columns, no cap in the code | drawn as 4 columns, no cap in the code |
| `legal` | Legal links (required) | drawn as 3 legal links, no cap in the code | drawn as 3 legal links, no cap in the code |
| `socials` | Socials (items) (optional) | drawn as 5 items, no cap in the code | drawn as 5 items, no cap in the code |

Items: `socials`: drawn as 5, no cap in the code (advisory, not a limit).

Slots with no documented limit: `legalLabel`.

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

## Atoms it imports

- the shared `footer` item: `FOOTER_COMMON`, `FooterBrand`, `FooterLegalBar`, `FooterLinkColumn`, `FooterRule`, `FooterSection`, `FooterSocial`, `FooterColumn`, `FooterLink`, `FooterLocale`
- [`social-icons`](../atoms/social-icons.md): `SocialPlatform`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop

This file also uses Tailwind's window prefixes: `md:` (1 class), `lg:` (2 classes). What they set follows the window's width, not the block's: the widths come from the project's Tailwind `screens` (rule 8).
