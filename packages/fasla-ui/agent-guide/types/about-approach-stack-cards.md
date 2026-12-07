# About Approach Stack Cards

## Component

- Component: `AboutApproachStackCards`
- Registry name: `about-approach-stack-cards`
- Import: `import { AboutApproachStackCards } from "@/components/blocks/about-approach-stack-cards"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `aboutApproachStackCardsCopy` (the default copy, English and Arabic), `AboutApproachStackCardsPhoto`, `AboutApproachStackCardsCard`, `AboutApproachStackCardsSocial`
- Source in the registry: `registry/blocks/about-approach-stack-cards/AboutApproachStackCards.tsx`
- Description: Three numbered cards for a company's story, approach and philosophy, beside a tall photo and a rail of social links.

## Install

```bash
npx @smicolon/fasla-ui@latest add about-approach-stack-cards
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `button`, `social-icons` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/button.json https://fasla.smicolon.com/r/social-icons.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the About family guide](../families/about.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **A `#` or `mailto:` default address** (`#linkedin`, `#instagram`, a `mailto:` address of Fasla's). Ask the user for their profile addresses and e-mail and pass them. Until you have them, the control stays as the Type draws it, goes nowhere, and is listed in the closing message as not wired (rule 22). Never write a `#` yourself. Replace Fasla's `mailto:` address with the user's, or with `hello@example.com` tracked as sample (rules 16 and 25)

## Slots

Content the block takes. Every `AboutApproachStackCardsProps` field below marked "from the default copy" is a `AboutApproachStackCardsCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The section's heading, an `h2`. Figma's block has no visible heading, so this one is for screen readers only. |
| `cards` | `AboutApproachStackCardsCard[]` | optional | from the default copy |  | Value or row description (`cards[].description`); Value or row description (`cards[].title`), applied by name; Cards (items) | The cards, in order. Each is numbered 01, 02, 03… in its corner. |
| `socials` | `AboutApproachStackCardsSocial[]` | optional | from the default copy | yes | Tag or value label (`socials[].label`), applied by name; Socials (items) | The social links in the rail, from the top (the start on Mobile). The rail is hidden when empty. |
| `socialsLabel` | `string` | optional | from the default copy |  |  | The accessible name of the rail. |
| `empty` | `React.ReactNode` | optional | from the default copy |  |  | Shown in place of the cards when `cards` is empty, and of the photo when `photos` is. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photos` | `AboutApproachStackCardsPhoto[]` | optional | none: a `muted` placeholder |  | Number of photographs | The side photo: one slot, Figma's portrait beside the cards (400×520 on Desktop, a 280px-tall band on Tablet, 220 on Mobile). Photos past the first are not shown. None by default: a `muted` placeholder. An empty list shows the `empty` line in its place. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<AboutApproachStackCardsCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Heading (required) | 1–14 words · 5–64 characters | 1–11 words · 5–64 characters |
| `socials[].label` | Tag or value label (optional, applied by name) | 1–4 words · 4–22 characters | 1–3 words · 5–19 characters |
| `cards[].description` | Value or row description (required) | 7–34 words · 45–183 characters | 5–29 words · 32–165 characters |
| `cards[].title` | Value or row description (required, applied by name) | 7–34 words · 45–183 characters | 5–29 words · 32–165 characters |
| `photos` | Number of photographs (required) | 1 photos | 1 photos |
| `cards` | Cards (items) (optional) | drawn as 3 items, no cap in the code | drawn as 3 items, no cap in the code |
| `socials` | Socials (items) (optional) | drawn as 3 items, no cap in the code | drawn as 3 items, no cap in the code |

Count range in the limits file (`limits/about.json`): number of photographs, 1 to 3 photos for the family, this Type as drawn: 1. The row above is what this Type was drawn for. Whether it draws any count in the range (a list) or only its own (fixed) is in section 5 of the family guide.

Items: `cards`: drawn as 3, no cap in the code (advisory, not a limit).

Items: `socials`: drawn as 3, no cap in the code (advisory, not a limit).

Slots with no documented limit: `socialsLabel`, `empty`.

The English figures are for English text only; Arabic does not run to the same lengths in every slot (shorter story paragraph, long statement and value description; longer button label and photo caption), so the Arabic column carries its own ranges.

## Sub-parts

### `AboutApproachStackCardsPhoto`

| Field | Type | Notes |
| --- | --- | --- |
| `src` | `string` |  |
| `alt` | `string` | Describes the photo. Pass "" for a purely decorative one. |

### `AboutApproachStackCardsCard`

| Field | Type | Notes |
| --- | --- | --- |
| `title` | `React.ReactNode` | The card's title, an `h3`. |
| `description` | `React.ReactNode` | The paragraph under the title. |

### `AboutApproachStackCardsSocial`

| Field | Type | Notes |
| --- | --- | --- |
| `platform` | `"linkedin" \| "instagram" \| "email"` | Which mark the button shows: the platform's logo, or an envelope for `email`. |
| `href` | `string` |  |
| `label` | `string` | The link's accessible name, since the button shows only the mark. |

## Atoms it imports

- [`button`](../atoms/button.md): `buttonVariants`
- [`social-icons`](../atoms/social-icons.md): `SocialIcon`
- icons (lucide-react): `Mail`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop

This file also uses Tailwind's window prefixes: `md:` (2 classes), `lg:` (1 class). What they set follows the window's width, not the block's: the widths come from the project's Tailwind `screens` (rule 8).
