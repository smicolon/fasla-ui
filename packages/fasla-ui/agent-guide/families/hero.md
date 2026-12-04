# Hero family guide

---

## 1. What the family is for

Hero is the block family for **the first screen of a landing page**: the headline, the sentence that explains it, the action you want taken, and the photograph, product view or motion that makes the page memorable.

- Every layout is laid out for desktop, tablet and phone, in English and Arabic: 6 × 3 × 2 = 36 variants, 18 of them English.
- The brands, people, figures and quotes inside the layouts are **invented sample content**, there to be replaced.
- The reason it exists: teams need a strong first screen for every launch, but building one from scratch each time costs time and breaks consistency.

**Use Hero when** the section is the first thing on the page, under the site header. **Do not use Hero when** the section is not first: a second hero below the first "reads as a second landing page". For anything lower on the page, use another family. The other families are in [../index.md](../index.md); this file does not say which one to pick, because the sources used for it do not.

Hero Types fall into groups: **split** (copy shares the block with a portrait), **photo-led** (photos frame or fill the whole block) and **type-led** (the headline itself is the picture). [blocks.ts, `HERO_TYPES` and the comment on `HeroFamily`]

---

## 2. Choosing a Type

Start from what the user has to show: "a photograph, a product, an illustration, or only words".

How to read the table:

- **When to use** comes from the Type's own header comment in code, plus its group from blocks.ts. The header comment describes the layout and Figma's sample copy (for example a studio, a film launch, a cat café); it is not a recommendation about which kind of business should use it. The sample domain is demo copy and is always replaced (rule 13).
- **Key constraint** is from the Type file and the code.
- **Alternative** is picked from the media a Type needs and the item counts it supports.
- **Media**: *yes* means the Type is built around an image, a video or an illustration, and shows a default look (a muted or inverse colour) when no photo is passed; rule 3 allows leaving it that way only after at least three searches found no usable stock photo. *no* means it needs none.
- **Items**: counts are "Figma shows N" or the number of positions the code has. See section 5 for what the code does with other counts.
- **Structure**: **flexible** = at least one list the code renders item by item with no cap. **fixed** = every count is tied to a position, a tuple or a cap. Read from the code.

These are selection guidance. If your content needs something else, choose by the constraints and say why in your closing message.

| Type | When to use (group) | Key constraint | Alternative | Media | Items | When you pass no data | Structure |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Framed Full-Bleed `hero-framed-full-bleed` | One large photo in a rounded frame with the pitch over it and a proof card (photo-led) | The photo is darkened by the backdrop overlay; with no photo the frame shows the inverse background. **The proof card cannot be hidden**: its figure and line (`statValue`, `statLabel`) always show, so the card must be filled with tracked sample content (rule 16) when the user gave no data. Only the faces row is left out when `people` is empty |  | yes: 1 photo | people 3 | Empty box: `photo`. ★ `statValue`, `statLabel` (the proof card cannot be hidden). Optional: `people`. | flexible (people) |
| Split Band Headline `hero-split-band-headline` | Story opener: a band split in two with one huge word across it, then badge, headline, paragraph (split) | The huge word (`word`) is a display word; the inset photo shows on Tablet and Desktop only; previous and next links with a counter | `hero-framed-full-bleed` | yes: 2 photos | none | Empty boxes: `photo`, `insetPhoto`. ★ `counter`, `previousLink`, `nextLink` (`null` hides a link). | fixed |
| Framed Studio Card `hero-framed-studio-card` | Studio pitch on one card, with a client quote, two buttons, a photo and a strip of client names (split) | Two photos: the main photo and the quote author's face (`authorPhoto`, optional); client names are set as text |  | yes: 1 photo (+ 1 face) | clients 5 | Empty box: `photo`; `authorPhoto` shows the Avatar's icon. ★ `quote`, `authorName`, `authorRole`, `client`, `clients`. | flexible (clients) |
| Masked Type Reveal `hero-masked-type-reveal` | A film launch set in one huge two-line word with a photo showing through its letters (type-led) | The headline is a display word (very short); the photo is decorative, never read; the reveal moves once; needs `theme-inverse` |  | yes: 2 photos (letters, film still) | none | Plain letters without `photo`; empty box: `stillPhoto`. ★ `caption` ("MAKE IT MATTER · 4:12"). | fixed |
| Video Spotlight `hero-video-spotlight` | A film in the spotlight: centred headline and one large film card (photo-led) | No button in this Type; with no `video` the card is a still with no play button; needs `theme-inverse` |  | yes: video + poster | caption tracks (one per language) | No default video or poster: without `video` the card is a still with no play button, and `poster` is an empty box. ★ `videoTitle`, `videoDescription`, `duration`. | flexible (caption tracks) |
| Scramble Decode `hero-scramble-decode` | Pitch on a dark band whose ciphertext decodes into the headline (type-led) | The headline is passed as two strings (`lead`, `accent`); the sample copy is a security pitch, so the agent must not write security claims (rule 5) |  | no | none | No media. No data slots (the headline and description are a sample security pitch: write your own copy, rule 5). | fixed |

---

## 3. Composition rules

What the design says:

- **One Hero per page, at the top.** "It goes directly under your site header, or replaces it in the layouts that carry their own navigation." In the code guide: no Hero Type carries navigation, so **the agent always keeps the site header**.
- **Never two on one page.** "A second hero below the first reads as a second landing page."
- **Do not mirror by hand.** An English variant flipped by hand keeps English copy and icons pointing the wrong way. In code, the direction comes from the page (section 7).

**What follows a Hero.** The agent does not say what follows a Hero. It follows the user's page.

---

## 4. Content limits

The limits are **not copied here**. They are in [../limits/hero.json](../limits/hero.json), and each Type file joins them to its own slots.

- The English limits were measured on the English desktop layouts with about 25% headroom.
- **The Arabic limits differ.** The Arabic design has its own table, measured on the Arabic desktop variants. Arabic is shorter in five slots, longer in navigation links, and equal for stat values. Use the limit of the page's language.
- The limits are per family, not per Type.
- Six slots have limits in the Types: eyebrow, headline, display word, supporting paragraph, button label and stat value. Figma also documents a navigation link, but no Hero Type carries one, so it is joined to no Type.
- A headline passed in parts is limited as a whole: the limit counts all parts together.
- Slots with no limit are listed in each Type file under "Slots with no documented limit".

---

## 5. Item counts

**General rule** (rule 6 in [../rules.md](../rules.md)): a count outside what the block was drawn for is handled by structure.

- **Flexible** (the code renders the list item by item): add or remove items in the same pattern, check right-to-left, a phone width and dark mode, and say that the file now differs from the original.
- **Fixed** (the count is tied to a position, a tuple or a cap): warn, suggest another Type from section 2, and edit only if the user insists.

**What the code does** (all of this is from the component code; "Figma shows N" is the Type file's note):

| Type | Slot | Figma shows | What the code does | Class |
| --- | --- | --- | --- | --- |
| `hero-framed-full-bleed` | `people` | 3 | renders every item passed; the row is left out when empty | flexible |
| `hero-framed-studio-card` | `clients` | 5 | renders every item passed | flexible |
| `hero-video-spotlight` | `captions` | none | renders every track passed | flexible |

**Allowed range.** The limit for a list is the count Figma shows. Any other count is "outside the limits" and rule 6 applies. A flexible list with fewer items renders fewer items (read from the code); the code does not check that the layout still looks right, so check it (rule 10). Photo lists with fewer photos than positions show a placeholder in the empty positions (the Type files say "None by default: `muted` placeholders").

---

## 6. Responsive notes

- Every Hero sizes itself by **its own width**, not the window's: the section is a query container. [code `HeroBrandColorBlock` header and the Type files' Breakpoints sections]
- Across the Hero Types the code uses only two container breakpoints: `48rem` (768px, Figma's Tablet) and `90rem` (1440px, Figma's Desktop). Below 768 the base layout applies, which Figma calls Mobile (360).
- Each Type has its own differences between sizes (for example, fewer photos shown on Tablet and Mobile). Read the Type file's Breakpoints section and its slot notes for the Type you place. Do not assume the other families use the same two values (rule 8).
- Scaling a Desktop layout down into a phone frame is wrong: "Scaling shrinks the type instead of reflowing the layout." In code the block reflows on its own when its container narrows, so nothing needs to be scaled.

---

## 7. "How to use it", translated for code

The Figma steps are for a designer in a design file. For an agent in code:

| Figma step | In the user's project | Source |
| --- | --- | --- |
| 1. Drag Hero in from Assets | Run the install command in the Type file: `npx @smicolon/fasla-ui@latest add <registry-name>` | Type file |
| 2. Set Breakpoint to match your frame | There is no property. The **breakpoint is the container width**: 768px and 1440px (section 6). Test by changing the container's width | Type file Breakpoints |
| 3. Leave Direction on LTR for an English page; switch to RTL only for Arabic | The **direction is the page's `dir`**. The `locale` prop only picks which language of **default copy** shows; it does not set direction. Always pass it equal to the page language (rule 19). Never set `dir` by guessing (rule 7) | Type file `locale` slot note |
| 4. Replace the sample content | Pass the user's text and images through the component's props: copy fields, `photo` or `photos` objects (`src` and `alt`), actions (`label` and `href`). **Never leave a text slot unfilled** (rule 13) | Type file slots |
| 5. Set the button labels on the Button | The label is a field of the action prop (`primaryAction.label`, and so on), not edited inside the markup | Type file |
| 6. Check your copy against Content limits | Check each text against `limits/hero.json` for the page's language (section 4); then check right-to-left, a phone width and dark mode (rule 10) |  |

The Do's and don'ts, translated:

| Figma rule | For code |
| --- | --- |
| Use one hero, at the top of the page | Section 3 |
| Replace every sample name and figure | Rules 4 and 13 |
| Switch Breakpoint for each screen size | Nothing to switch; the container decides |
| Change content through properties and fills | Change content through props (see the "Don't detach" row for when props are not enough) |
| Switch Direction to RTL for an Arabic page | Set the page's `dir` to `rtl` for Arabic |
| Don't place two heroes on one page | Section 3 |
| Don't ship placeholder brands (for example Northfield, Corvane, Oddfield) | Rules 4 and 13; check the demo copy of the Type is gone |
| Don't scale a Desktop variant into a phone frame | Section 6 |
| Don't detach the block to edit it | Prefer props. Edit the source only when props are not enough, and say so in your closing message (rule 1). |
| Don't mirror an English variant by hand | Do not flip with a transform or by hand; the block already mirrors from the page `dir` |
