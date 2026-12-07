# Mahaam

A landing template for a fictional voice-first task assistant: ten sections, three breakpoints, English and Arabic, with a pause toggle for the motion.

Read the guide's [AGENTS.md](../AGENTS.md) and its [rules](../rules.md) first. They govern sample content, claims, terms and unwired controls here too, and this file does not restate them, except for the Mahaam strings under Default copy that must not stay.

## When to use it

- Use it when the user wants a whole product landing page, in English, Arabic or both, and is happy to start from a finished design and change its words.
- Do not use it for one section. Install the matching block instead.
- It is a starting point for a made-up product. Every name, number, quote, logo and price in it is fictional; the user's product replaces them.

## Install

```bash
npx @smicolon/fasla-ui@latest add mahaam
```

- Run `init` once per project before `add` (see the installation page of the docs).
- Packages it needs: `lucide-react`, `@base-ui/react` and `class-variance-authority`. The command installs them with the components below.
- Other Fasla UI components it needs (installed with it): `button`, `sheet`, `avatar`, `badge`, `tabs` and the FAQ block `faq-split-sticky` (which adds `accordion`).
- Installs to `components/templates/`: `mahaam-template.tsx`, one file per section (`mahaam-navbar.tsx`, `mahaam-hero.tsx`, `mahaam-logo-marquee.tsx`, `mahaam-features.tsx`, `mahaam-ask.tsx`, `mahaam-banner.tsx`, `mahaam-testimonials.tsx`, `mahaam-plans.tsx`, `mahaam-faq.tsx`, `mahaam-footer.tsx`), `mahaam-motion-toggle.tsx`, `mahaam-motion.ts` and `mahaam-photos.ts`.

## Import and use

Import `MahaamTemplate` from `"@/components/templates/mahaam-template"`. It is a client component and needs no provider. Put it on its own page or route, as the whole page.

```tsx
import { MahaamTemplate } from "@/components/templates/mahaam-template"

export default function Page() {
  return <MahaamTemplate defaultLocale="en" />
}
```

The same file exports `MahaamMotionToggle`. Each section is also its own export, with its own props, in its own file.

## Props

### `MahaamTemplateProps`

Also takes every prop of `React.HTMLAttributes<HTMLDivElement>` (`className`, `id` and the rest); they go to the root `div`.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `locale` | `"en" \| "ar"` | none | The language of the copy, controlled. The root sets `lang` and `dir` from it. |
| `defaultLocale` | `"en" \| "ar"` | `"en"` | The language it starts in when `locale` is left out. |
| `onLocaleChange` | `(locale: "en" \| "ar") => void` | none | Called with the language the Navbar's switch asks for. With `locale`, set it from this. |
| `languageSwitch` | `boolean` | `true` | Whether the Navbar shows the globe button that flips copy and direction. |
| `photos` | `MahaamTemplatePhotos` | `{}` | Replaces the pictures. See Photos. |
| `paused` | `boolean` | none | Whether every animated section is paused, controlled. |
| `onPausedChange` | `(paused: boolean) => void` | none | Called with the state the toggle asks for. With `paused`, set it from this. |
| `motionToggle` | `boolean` | `true` | Whether the Navbar carries the pause toggle. See Motion. |
| `credits` | `React.ReactNode` | none | The credits line in the Footer, for the pictures you pass in `photos`. Not drawn when empty. |
| `defaultPaused` | `boolean` | `false` | Starts every animated section paused, when `paused` is left out. |
| `still` | `boolean` | none | Holds every animated section on its still frame, whatever `paused` says. For stills only. |
| `reducedMotion` | `boolean` | none | Replaces the visitor's reduced-motion setting. For stories and tests. |
| `className` | `string` | none | Goes to the root `div`, with `bg-background text-foreground`. |

### `MahaamTemplatePhotos`

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `sceneSrc` | `string` | none | The painting behind the Hero's planner. Without it the stage is a plain tint. |
| `avatars` | `MahaamPeople` | the three default faces | The small faces in the Hero and the Features cards. |
| `flags` | `Partial<Record<language key, string>>` | drawn in code | Replaces a flag on the Features card, by language key. |
| `portraits` | `MahaamPeople` | the three default portraits | The portraits on the Testimonials cards. |

`MahaamPeople` is `{ noura?: string; khalid?: string; faisal?: string }`.

The template passes none of the sections' own props (copy, links, `billing`, `index`). To change those, see What to change.

## The ten sections, in order

1. **Navbar**: wordmark, three links, a language switch, the pause toggle, Sign in and Get Mahaam. Links and Sign in move into a Sheet on Mobile.
2. **Hero** (`#top`): headline, two buttons and a social-proof line beside a day planner. A voice note types itself and three tasks drop in.
3. **Logo strip**: a caption over ten invented logos, scrolling.
4. **Features** (`#product`): three cards (languages, hand-offs, recaps), each with a small window that plays.
5. **Ask**: a heading over two rows of memory cards, and a box that types a question and answers it.
6. **Banner**: an outlined panel with a voice icon, a line and two buttons, with rings that pulse.
7. **Testimonials** (`#teams`): three quotes stacked like a hand of cards. It changes only on its arrows and dots.
8. **Plans** (`#pricing`): a Monthly / Yearly switch and three plans.
9. **FAQ**: six questions, one open at a time, the first open at start.
10. **Footer** (`#changelog`): brand, store buttons, four link columns, a note and a giant faint wordmark.

The Hero's heading is the page's one `h1`. Do not add another.

## Motion

- Hero, logo strip, Features, Ask and Banner play on their own and loop. This is the one place the library allows that. Plans, FAQ and Testimonials do not loop.
- Each loop waits while its section is off screen and while the page is hidden. Hero, strip, Features, Ask and Banner also wait under the pointer.
- **Reduced motion:** under `prefers-reduced-motion: reduce` nothing moves; each section shows its finished frame. Do not override it. `reducedMotion` replaces the visitor's setting and is for stories and tests only.
- **The toggle rule:** autoplay longer than five seconds needs a way to stop it (WCAG 2.2.2). The template places the toggle for you (`motionToggle` is `true`): in the Navbar's actions from Tablet up, and at the top of the menu on Mobile.
  - Leave `motionToggle` on.
  - If you set `motionToggle={false}`, you must place your own `MahaamMotionToggle` with the same `paused` and `onPausedChange`, on the page, before you say it is done.
  - `paused` set without `onPausedChange` means the toggle cannot change anything.
- `defaultPaused` starts still; `still` holds the still frame for good. Neither replaces the toggle.

## Photos

- The template ships no photographs. Its six people pictures (three faces at 128 by 128, three portraits at 800 by 992) are files on Smicolon's own host, `assets.smicolon.com/fasla/mahaam/`, listed in `mahaam-photos.ts`. They show three fictional people, made with an AI tool.
- The flags are drawn in code and need no file. The Hero painting has no default.
- **Replace them** through `photos`. Pass only the people you change; the others keep the default. An empty string for a person draws a neutral tint, not a picture.

```tsx
<MahaamTemplate
  photos={{
    sceneSrc: "/images/hero-scene.webp",
    avatars: { noura: "/images/team-1-128.webp" },
    portraits: { noura: "/images/team-1-800.webp", khalid: "" },
  }}
  credits="Photos: Example Studio"
/>
```

- Host the files in the project (`public/`), not on a host you do not control. Keep the sizes above; portraits are cropped from the top on Mobile.
- The pictures are decorative (`alt=""`). Do not add alt text that names a person who is not in the picture.
- The faces and portraits belong to the fictional names and quotes. Changing a picture does not change the name under it. A real person's photo over a made-up quote is a fake testimonial: change the quote and name too, or leave the default. See the rules on sample content.
- When you pass pictures that need a credit, put it in `credits`. The default pictures need none.

## What to change

Template props do not carry copy or links. To change words, links, plans or questions, edit `components/templates/mahaam-template.tsx` (it is the project's file after the install) and pass the section's own props. Each section takes `Partial` of its copy, and `mahaam<Section>Copy` exports the defaults, so you can spread them and change a few strings. Read the installed section file for the exact shape.

- Links and buttons ship as placeholders: Sign in `#sign-in`, Get Mahaam, the Hero, Banner and plan buttons `#get-mahaam`, the demo buttons `#demo`, the FAQ contact `#contact`, the three store buttons and every Footer link `#...`. The page has no form, no field and no backend: the Ask box and planner only play. Treat all of them as unwired, as rule 22 says: leave each as drawn, never write a `#` yourself, and list each in the closing message as not wired until the user gives the address.
- The FAQ's label and contact button are hidden by default. Pass `eyebrow` and `cta` to the FAQ to show them.
- The Plans' switch is a section prop: `billing`, `defaultBilling`, `onBillingChange`.

## Right to left and Arabic

- The root sets `lang` and `dir` from `locale`. Do not set `dir` on the template, and do not add `rtl:` classes. Every side is a logical one.
- For a single-language page, pass `locale` and set `languageSwitch={false}`. For both languages, leave the switch on, or control it with `locale` and `onLocaleChange`.
- The Arabic copy is complete and in Modern Standard Arabic. The wordmark is «مهام». When you write Arabic copy, follow the rules on language and direction.
- What mirrors: the Hero's planner, the Ask rows (they travel the other way, and the send arrow turns), the logo strip, the Testimonials photo side, tilts and arrows, and the Footer. The check mark in the wordmark, the flags and the logos do not mirror.
- Arabic has no flag: the Features card draws a neutral «ع» tile, and the "Heard in" badge an initials avatar.
- Latin words and numbers inside Arabic text sit in `<bdi dir="ltr">`; keep them so. Prices keep Western digits and the `$` sign.
- The page needs an Arabic font from the project; the template does not load one. Check the Arabic view at Mobile width.

## What not to change

- Sample content, claims, legal text and controls that are not wired follow the guide's [rules](../rules.md), not this file. The links and buttons are listed under What to change, and the claims under Default copy.
- Do not remove the pause toggle without placing your own, and do not turn off reduced motion.
- Do not write colour, radius or spacing by hand, and do not change the breakpoints. Sections size by their own width: Tablet at 768, Desktop at 1440.
- Do not reorder the ten sections, or put a second `h1` on the page.

## Default copy: what to keep, ask about or remove

The default copy is written for a product that does not exist. Go through it before you say the page is done.

**Figures and offers: sample content.** Keep one only as tracked sample: put a `SAMPLE:` comment next to it and list it in your closing message. Replace it with the user's real figure as soon as you have it. They are: "Trusted by 40,000 people" (Hero), "40+ languages" (Features and Plans, English and Arabic), "30 days of history", the 14-day trial and "no card needed" (Plans and FAQ), the prices, "Save 20%", and the customer names, roles, quotes and logos.

**Security, compliance and certification claims: remove them, or ask.** Do not leave one in place. Remove it, or ask the user whether the product really has it, and keep it only if the user confirms. Never keep one as "sample". They are:

- FAQ, "Where are my voice notes stored?": "private to you by default and encrypted at rest" (English and Arabic).
- Plans, Team plan: "Admin controls and SSO" (English and Arabic).
- FAQ, "Does Mahaam join my meetings?": "no bot appears in the call" (English and Arabic). It describes what the product does with a call, so ask before you keep it.
- Any other line about privacy, encryption, access control, compliance or a certification that you find in the installed files.

When you remove one, write a neutral line that claims nothing, or drop the feature from the list, and say so in your closing message.

**Fictional by design.** The Footer note ("Mahaam, its customers and reviews are fictional") and the Plans footnote ("Prices are placeholders") stay until the user's own copy replaces what they cover.

## Check before you say it is done

Right to left, a phone width, dark mode, the toggle (pause, then play), reduced motion on, and every link in the list above. Say what is sample content and what is not wired, in your closing message.
