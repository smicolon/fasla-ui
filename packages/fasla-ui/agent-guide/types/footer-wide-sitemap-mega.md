# Footer Wide Sitemap Mega

## Component

- Component: `FooterWideSitemapMega`
- Registry name: `footer-wide-sitemap-mega`
- Import: `import { FooterWideSitemapMega } from "@/components/blocks/footer-wide-sitemap-mega"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `footerWideSitemapMegaCopy` (the default copy, English and Arabic)
- Source in the registry: `registry/blocks/footer-wide-sitemap-mega/FooterWideSitemapMega.tsx`
- Description: A wide sitemap of up to six link columns with language and region pickers, a status line and the legal bar.

## Install

```bash
npx @smicolon/fasla-ui@latest add footer-wide-sitemap-mega
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `fasla-logo`, `footer`, `select`, `status-indicator` (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/fasla-logo.json https://fasla.smicolon.com/r/footer.json https://fasla.smicolon.com/r/select.json https://fasla.smicolon.com/r/status-indicator.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Footer family guide](../families/footer.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **Fasla's logo**, drawn by the shared `FooterLogo` or by `FaslaLogo` directly, with no prop to replace or hide it. The user's brand is not Fasla. Edit the source (rule 1): change `FooterLogo` once in the shared `footer` item to draw the user's logo, and edit `footer-newsletter-split` and `footer-wide-sitemap-mega`, which import `FaslaLogo` themselves. In the closing message say that you edited the source and which logo you used, and ask the user for the logo if you do not have it. Never ship Fasla's logo on the user's page
- **The status dot is always green** ("online"). The dot is a sample status shown as content, so the Type may be used; track the label with a `SAMPLE:` comment and say in the closing message that the dot is fixed to online and shows no real status. With a live status page, edit the source to wire the real status (rule 1) and say so
- **Region and language pickers** keep their choice but report it nowhere. If the user gave no backend for them, leave the pickers visible and unwired and name them in the closing message (rule 22). Wire them by editing the source (rule 1), only when the user gave something to change

## Slots

Content the block takes. Every `FooterWideSitemapMegaProps` field below marked "from the default copy" is a `FooterWideSitemapMegaCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `tagline` | `string` | optional | from the default copy | yes | Brand blurb, applied by name | The line beside the logo. Hidden when empty. |
| `languageLabel` | `string` | optional | from the default copy |  |  | The language Select's accessible name. |
| `regionLabel` | `string` | optional | from the default copy |  |  | The region Select's accessible name. |
| `languages` | `SelectOption[]` | optional | from the default copy |  | Selector value, applied by name; Languages (items) |  |
| `regions` | `SelectOption[]` | optional | from the default copy |  | Selector value, applied by name; Regions (items) |  |
| `defaultLanguage` | `string` | optional | from the default copy |  |  | The chosen language and region to start with. |
| `defaultRegion` | `string` | optional | from the default copy |  |  |  |
| `columns` | `FooterColumn[]` | optional | from the default copy |  | Link label (`columns[].links[].label`); Column title (`columns[].title`); Links per column (`columns[].links`); Columns | The sitemap's columns, in reading order. |
| `status` | `string` | optional | from the default copy |  |  | The words beside the status dot. |
| `copyright` | `string` | optional | from the default copy |  | Copyright line | The copyright line. |
| `legal` | `FooterLink[]` | optional | from the default copy |  | Link label (`legal[].label`); Legal links |  |
| `legalLabel` | `string` | optional | from the default copy |  |  | The accessible name of the legal links. |
| `locale` | `FooterLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "children">, Partial<FooterWideSitemapMegaCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `columns[].links[].label`, `legal[].label` | Link label (required) | 1–4 words · 4–35 characters | 1–6 words · 5–38 characters |
| `columns[].title` | Column title (required) | 1–2 words · 4–16 characters | 1–3 words · 5–15 characters |
| `tagline` | Brand blurb (optional, applied by name) | 4–22 words · 30–145 characters | 3–20 words · 21–133 characters |
| `languages`, `regions` | Selector value (optional, applied by name) | 1–3 words · 6–15 characters | 1–4 words · 6–13 characters |
| `copyright` | Copyright line (optional) | 3–8 words · 12–52 characters | 3–9 words · 12–51 characters |
| `columns[].links` | Links per column (required) | drawn as 7 links, no cap in the code | drawn as 7 links, no cap in the code |
| `columns` | Columns (required) | drawn as 6 columns, no cap in the code | drawn as 6 columns, no cap in the code |
| `legal` | Legal links (required) | drawn as 4 legal links, no cap in the code | drawn as 4 legal links, no cap in the code |
| `regions` | Regions (items) (optional) | drawn as 4 items, no cap in the code | drawn as 4 items, no cap in the code |
| `languages` | Languages (items) (optional) | drawn as 2 items, no cap in the code | drawn as 2 items, no cap in the code |

Items: `regions`: drawn as 4, no cap in the code (advisory, not a limit).

Items: `languages`: drawn as 2, no cap in the code (advisory, not a limit).

Slots with no documented limit: `languageLabel`, `regionLabel`, `defaultLanguage`, `defaultRegion`, `status`, `legalLabel`.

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

- `SitemapColumn` takes `{ column: FooterColumn }`

## Atoms it imports

- the shared `footer` item: `FooterColumnTitle`, `FooterCopyright`, `FooterDot`, `FooterLinkItem`, `FooterRule`, `FooterSection`, `FooterColumn`, `FooterLink`, `FooterLocale`
- [`fasla-logo`](../atoms/fasla-logo.md): `FaslaLogo`
- [`select`](../atoms/select.md): `Select`, `SelectOption`
- [`status-indicator`](../atoms/status-indicator.md): `StatusIndicator`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop

This file also uses Tailwind's window prefixes: `md:` (1 class), `lg:` (1 class). What they set follows the window's width, not the block's: the widths come from the project's Tailwind `screens` (rule 8).
