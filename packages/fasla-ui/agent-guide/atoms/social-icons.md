# Social Icons

Brand marks for 32 platforms, from Google and Apple to Slack and Zoom, in their own colours, one quiet muted colour, or the text colour around them. Decorative unless given a title; never mirrored.

## Install

```bash
npx @smicolon/fasla-ui@latest add social-icons
```

- Packages it needs: none.
- Other Fasla UI components it needs (installed with it): none.
- Installs to: `components/ui/social-icons.tsx`.

## Import and parts

Import from `@/components/ui/social-icons`: `SocialIcon`, `SOCIAL_PLATFORMS`, `SOCIAL_PLATFORM_NAMES`.

- Import `SocialIcon` from `"@/components/ui/social-icons"`. It is one component: `<SocialIcon platform="github" />`.
- `SOCIAL_PLATFORMS` is the list of the 32 platform names, `SocialPlatform` is its type, and `SOCIAL_PLATFORM_NAMES` maps each name to the brand's written name (for example `github` to `GitHub`), useful for an `aria-label`.
- The icon is an `<svg>`, 24 by 24 by default. Other `svg` props (`className`, `onClick`, `style`) go to the `<svg>`. `color` is replaced by the prop below, so the SVG `color` attribute is not accepted.

## Props

### `SocialIconProps`

Also takes every prop of `Omit<React.SVGProps<SVGSVGElement>, "color">`; they go to the element underneath.

| Prop | Type | Required | What it does |
| --- | --- | --- | --- |
| `platform` | `SocialPlatform` | yes | Which platform's mark. |
| `color` | `"original" \| "negative" \| "current"` | no | Figma `Color`: the brand's own colours, or one quiet `muted-foreground` colour. `current` draws Negative's shapes in the text colour around it. |
| `title` | `string` | no | An accessible name. Without it the mark is decorative and hidden from assistive tech. |

## Variants and sizes

- `platform` is required. The 32 names are: apple, bluesky, discord, dribbble, facebook, figma, github, google, google-calendar, instagram, linkedin, medium, messenger, microsoft-teams, notion, outlook, pinterest, reddit, signal, slack, snapchat, spotify, telegram, threads, tiktok, tumblr, twitch, vk, whatsapp, x, youtube, zoom.
- `color` `original` (default) is the brand's own artwork in the brand's colours. Apple, GitHub, X and Threads follow the theme's foreground colour, so they read in dark mode.
- `color="negative"` draws every shape in `muted-foreground`. `color="current"` draws the same shapes in the surrounding text colour, for a mark on a coloured band.
- Size it with `className`, for example `size-4` (16px) or `size-8`. The default is `size-6`.

## States

| State | How to get it | What the user sees |
| --- | --- | --- |
| Hover | None: the icon is a picture with no hover look | Wrap it in a link or `Button` and style that. |
| Keyboard focus | None: the icon is not focusable (`focusable="false"`) | Put it inside a link or button, which takes focus. |
| Disabled | None: the icon has no disabled state | Disable the button around it, or use `color="negative"` for a quiet look. |
| Error | None: the icon has no error state | Not applicable. |
| Loading | None: the icon has no loading state | Not applicable. |

## Accessibility

- Without `title`, the icon is decorative: `aria-hidden="true"`. Use that when the link or button around it already has a text name.
- With `title`, the icon gets `role="img"` and that text as its `aria-label`. For an icon-only link or button, either pass `title` or give the link or button its own `aria-label`; do not leave both empty.
- The `title` prop is an accessible name, not a hover tooltip: no `<title>` element is drawn.

## Right to left

- The marks never mirror in right-to-left: a logo is not a direction. Do not add `rtl:` classes or flip them.
- The size is the only layout prop; the icon sits wherever your link or button puts it, and a button's own logical spacing handles the sides.

## Common mistakes

- Do not pass a platform that is not in `SOCIAL_PLATFORMS`: it is a type error. Pick a name from the list.
- Do not leave an icon-only link without a name: pass `title`, or set `aria-label` on the link.
- Do not recolour a brand mark with `fill-*` classes. Use `color="negative"` or `color="current"`.
- Do not pass `color="red"` or a CSS colour: `color` takes only `original`, `negative` or `current`.

## Example

```tsx
import { SocialIcon, SOCIAL_PLATFORM_NAMES } from "@/components/ui/social-icons"

export function FollowLinks() {
  return (
    <div className="flex items-center gap-4">
      <a href="https://example.com/github" aria-label={SOCIAL_PLATFORM_NAMES.github}>
        <SocialIcon platform="github" />
      </a>
      <a href="https://example.com/linkedin">
        <SocialIcon platform="linkedin" color="negative" title="LinkedIn" />
      </a>
      <a href="https://example.com/youtube" className="text-primary">
        <SocialIcon platform="youtube" color="current" className="size-8" title="YouTube" />
      </a>
    </div>
  )
}
```

## Design notes

The comment at the top of the component maps the design file's axes to the props above:

```text
Built from the Figma `Social Icons` set: 32 platforms ×
`Color` Original / Negative, 24×24, with the paths exported from Figma
unchanged.

Original is the brand's own artwork, so its colours are the brand's and are
written out; the parts Figma binds to the theme follow it (Apple, GitHub, X
and Threads in `foreground`), so they read in dark mode too. Notion's page
and Snapchat's ghost are Figma's `foreground-inverse`, which is the page
colour in both modes: they are `background` here, which needs no inverse
mapping in the project. Negative is every shape in `muted-foreground`. Figma's
white frame behind Original is left out: the mark sits on whatever surface
holds it.

`current` is code only: Negative's shapes in the surrounding text colour, for
a mark on a coloured band (the Navbar's top bar sets `text-primary-foreground`).

The marks never mirror in RTL: a logo is not a direction.
```
