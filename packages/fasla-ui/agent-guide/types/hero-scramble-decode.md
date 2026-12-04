# Hero Scramble Decode

## Component

- Component: `HeroScrambleDecode`
- Registry name: `hero-scramble-decode`
- Import: `import { HeroScrambleDecode } from "@/components/blocks/hero-scramble-decode"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `heroScrambleDecodeCopy` (the default copy, English and Arabic), `HeroScrambleDecodeAction`, `DecodeFrame`
- Source in the registry: `registry/blocks/hero-scramble-decode/HeroScrambleDecode.tsx`
- Description: A dark type-led hero whose headline decodes from scrambled glyphs once in view, beside a still glyph field and decode meter; no photos needed.

## Install

```bash
npx @smicolon/fasla-ui@latest add hero-scramble-decode
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `button` (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/button.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Hero family guide](../families/hero.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

No row of that section names this Type by name; read the section anyway for the rows that cover the whole family.

## Slots

Content the block takes. Every `HeroScrambleDecodeProps` field below marked "from the default copy" is a `HeroScrambleDecodeCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `headline` | `{ lead: string; accent: string }` | optional | from the default copy |  | Headline, passed in parts: the limit counts all parts together | The headline, an `h1`, set in capitals: its first words, then the word lit in `success`. Plain strings, so the scramble can take them apart. |
| `cipher` | `string` | optional | from the default copy | yes |  | The faint line of ciphertext under the headline. Decoration, hidden from assistive technology. Hidden when empty. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Supporting paragraph | The paragraph under the headline. |
| `decodingLabel` | `React.ReactNode` | optional | from the default copy |  |  | The meter's label while the headline decodes, before its percentage. |
| `decodedLabel` | `React.ReactNode` | optional | from the default copy |  |  | The meter's label once it has, and at rest. |
| `primaryAction` | `HeroScrambleDecodeAction` | optional | from the default copy |  | Button label (`primaryAction.label`) | The light button. |
| `secondaryAction` | `HeroScrambleDecodeAction \| null` | optional | from the default copy | yes | Button label (`secondaryAction.label`) | The ghost button beside it. Hidden when null. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<HeroScrambleDecodeCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `headline` | Headline (required) | 2–14 words · up to 68 characters · measured 9–55 | 2–10 words · up to 59 characters · measured 7–47 |
| `description` | Supporting paragraph (in some layouts) | 12–28 words · up to 162 characters · measured 67–130 | 8–24 words · up to 135 characters · measured 40–108 |
| `primaryAction.label`, `secondaryAction.label` | Button label (required) | 1–6 words · up to 31 characters · measured 7–25 | 1–5 words · up to 28 characters · measured 7–22 |

Passed in parts: `headline`. The limit counts all parts together.

Slots with no documented limit: `cipher`, `decodingLabel`, `decodedLabel`.

Not carried by any Hero Type: Navigation link (repeats). No Hero Type in code carries navigation, so this limit is not joined to any Type. The agent always keeps the site header.

The English figures were measured on desktop.

## Sub-parts

### `HeroScrambleDecodeAction`

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `href` | `string` |  |

### `DecodeFrame`

One frame of the run: the headline's two parts as they show, and the meter.

| Field | Type | Notes |
| --- | --- | --- |
| `lead` | `string` |  |
| `accent` | `string` |  |
| `percent` | `number` |  |

## Atoms it imports

- [`button`](../atoms/button.md): `buttonVariants`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:48rem)`: 768px, Figma's Tablet
- `@container(min-width:90rem)`: 1440px, Figma's Desktop
