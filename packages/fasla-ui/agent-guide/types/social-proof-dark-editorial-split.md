# Social Proof Dark Editorial Split

## Component

- Component: `SocialProofDarkEditorialSplit`
- Registry name: `social-proof-dark-editorial-split`
- Import: `import { SocialProofDarkEditorialSplit } from "@/components/blocks/social-proof-dark-editorial-split"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `socialProofDarkEditorialSplitCopy` (the default copy, English and Arabic)
- Source in the registry: `registry/blocks/social-proof-dark-editorial-split/SocialProofDarkEditorialSplit.tsx`
- Description: One quote on the inverse band beside a portrait of the author.

## Install

```bash
npx @smicolon/fasla-ui@latest add social-proof-dark-editorial-split
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `social-proof` (the install brings them with the block)
- npm packages it needs: `lucide-react`
- Needs the inverse tokens (`theme-inverse`): yes
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/social-proof.json https://fasla.smicolon.com/r/theme-inverse.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Social Proof family guide](../families/social-proof.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **Avatars.** Where this Type shows a person without a photo, the block draws initials. On an Arabic page pass a portrait for every avatar this Type lets you fill (rule 14): the initials of a name that starts with the article "ال" come out as words ("لا"). Check the avatars in the screenshot.

## Slots

Content the block takes. Every `SocialProofDarkEditorialSplitProps` field below marked "from the default copy" is a `SocialProofDarkEditorialSplitCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `label` | `string` | optional | from the default copy |  |  | Names the section for assistive tech, since the block has no visible heading. |
| `quote` | `React.ReactNode` | optional | from the default copy |  | Spotlight quote | Up to 164 characters in English, 133 in Arabic. |
| `author` | `SocialProofPerson` | optional | from the default copy |  | Author name (repeats) (`author.name`); Role and company (repeats) (`author.role`) | The portrait is `photos[author.id]`. |
| `locale` | `SocialProofLocale` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `photos` | `SocialProofPhotos` | optional |  |  |  | Photos by person id: the portrait is the author's. Without it the slot is empty. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<SocialProofDarkEditorialSplitCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `quote` | Spotlight quote (in some layouts) | 16–29 words · up to 164 characters · measured 88–131 | 9–21 words · up to 133 characters · measured 54–106 |
| `author.name` | Author name (repeats) (required) | 2–3 words · up to 19 characters · measured 9–15 | 2–3 words · up to 19 characters · measured 8–15 |
| `author.role` | Role and company (repeats) (required) | 2–8 words · up to 48 characters · measured 15–38 | 3–6 words · up to 50 characters · measured 20–40 |

Slots with no documented limit: `label`.

The English figures cover the English variants only; Arabic runs longer in some slots and shorter in others, so the Arabic column carries its own measurements.

## Sub-parts

Types this file imports from the shared `social-proof` item (defined there, not here):

### `SocialProofPerson`

Someone quoted: the id their photo is keyed by, their name and their role.

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` | The key in `photos` for this person's avatar. |
| `name` | `string` | Up to 19 characters in English, 19 in Arabic. |
| `role` | `React.ReactNode` | Role and company. Up to 48 characters in English, 50 in Arabic. |

## Atoms it imports

- the shared `social-proof` item: `Isolated`, `SocialProofPhoto`, `SocialProofQuote`, `SocialProofSection`, `SocialProofLocale`, `SocialProofPerson`, `SocialProofPhotos`
- icons (lucide-react): `Quote`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop
