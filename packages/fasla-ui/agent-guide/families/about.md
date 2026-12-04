# About family guide

---

## 1. What the family is for

About is the block family for **the page that introduces a company**: how it started, what it believes, the people behind it and the figures that back it up.

- The block exists because visitors decide in moments whether to trust a company, and an About page of unbroken paragraphs gives them no story, no faces and no proof to hold on to.
- **These blocks are copy and pictures, not facts.** No Type counts, measures or fetches anything about the company: every figure, year, name, quote, caption and "live" label is typed text. **Do not use About for product features**; use Features.

**Allowed against forbidden here (rules 4, 5, 16, 23 and 24).**

Write for these places: the user's own company name, the user's values, history and figures when given and otherwise sample ones, tracked. For a line that would need a forbidden claim, write a neutral, modest sentence of what the company does. Never write an award, a certification, a security claim, an uptime guarantee or an outcome guarantee. **Ask the user for the real data** (rule 28) and name what you need: the company name, the founding year and history, the team size and places, the figures and their labels, the values, and the photos. Build with sample values meanwhile; what the user gives replaces them.

**Numbers typed over data** (a count, a total or a year written next to the data it summarises) are never computed by the code: check by script that each agrees with the data, and list the result (rule 16).

---

## 2. Choosing a Type

Start from **what the user has to show**: a statement, a story, the people, or figures and photos.

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

**The counts the design supports:** 1 to 3 photographs and 3 values, rows, tags or figures, **set by each layout**, "as built, no more". **Match the layout to your content: pick one built for three values when you have three**, and **do not stack two type-led layouts back to back.**

How to read the table:

- **When to use** comes from the Type's description in the registry, its group in blocks.ts and the design's Do's and don'ts.
- **Key constraint** is from the Type file and the code.
- **Alternative** is the nearest Type for the same content.
- **Photos**: a photo slot is optional and shows a plain `muted` box without one (rule 3). Photos are matched by **position** or by `photos[0]` only (the table says which). Photos of people (a team, a studio) are allowed as stock photos (rules 3, 14 and 15, no initials needed); text over a photo is checked as rule 21 says. No Type ships a photo.
- **Items (Figma ships)** are counted in the code; English and Arabic are equal.
- **Structure**: see section 5.

These are selection guidance. If your content needs something else, choose by the constraints and say why in your closing message.

| Type | When to use (group) | Key constraint | Alternative | Photos | Items (Figma ships) | Data beyond the content | Structure |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Mission Statement Hero `about-mission-statement-hero` | A headline broken into runs with photo chips between them, a paragraph and two buttons (statements) | The primary button always draws (`primaryAction`, default falls back); the paragraph cannot be hidden; the default paragraph says "Since 2019 ... 8,000+ teams"; a chip toggles its scale on press. |  | `photos` by chip, **three only**, optional (64×40 to 112×72) | 4 runs, 3 chips | the headline runs, two destinations, chip photos | list (runs), fixed (3 chips) |
| Values Spotlight `about-values-spotlight` | A list of values beside a framed photo, the active value follows the scroll (story) | `active` starts at `defaultActive` (1); one photo (`photos[0]`); no `onX` prop; the default values include a data claim. |  | `photos[0]` only, optional (480px wide) | 3 values | the values | list (values), interactive |
| Approach Stack Cards `about-approach-stack-cards` | Stacked numbered cards, one photo and a rail of social links (story) | Numerals computed; the photo frame always draws; `socials` default to `#linkedin`, `#instagram` and a `mailto:` address; `platform` is a closed union of three; the default says "in 2019". |  | `photos[0]` only, optional (400×520 on Desktop) | 3 cards, 3 socials | cards, social addresses | list (cards, socials) |
| Bento `about-bento` | Five tiles: a statement, figures, capabilities, a photo and a quote with stars (culture) | The default carries "SINCE 2019", "HIRING NOW", "99.9% uptime" and a quote with five stars from a named person; `hiring: null` and `testimonial: null` hide those tiles; `since` and `hiring` hide when both are empty. |  | `photos[0]` only, optional (min 208px high) | 3 figures, 6 capabilities, 1 quote | figures, capabilities, the quote or none | list (figures, tags), fixed (5 tiles) |

---

## 3. Composition rules

What the design says, translated for code:

- **Lead with one clear sentence about who you are**, and **use your own photographs** of your team and your places. A photo you do not have is a stock photo (rules 3 and 14), tracked and credited (rule 15).
- **Match the layout to your content** and **do not stack two type-led layouts back to back.**
- **Give every figure a short label that says what it counts, and keep the number current.** Round a long figure (8.2k+).
- **Do not stretch a photograph to fill a frame** (the frame crops), **do not publish the sample names, quotes or figures** (rule 4), **do not detach the component** (after `add` the file is the user's, rule 1) and **use a ready breakpoint** (the block follows its own width, section 6).

| Fixed part | Where | What the agent does |
| --- | --- | --- |
| **A `#` or `mailto:` default address** (`#linkedin`, `#instagram`, a `mailto:` address of Fasla's) | `about-approach-stack-cards` | Ask the user for their profile addresses and e-mail and pass them. Until you have them, the control stays as the Type draws it, goes nowhere, and is listed in the closing message as not wired (rule 22). Never write a `#` yourself. Replace Fasla's `mailto:` address with the user's, or with `hello@example.com` tracked as sample (rules 16 and 25) |
| **A hiring dot and a "since" footer** | `about-bento` | `hiring: null` hides the dot and its label; `since: ""` hides the year when `hiring` is also empty. "HIRING NOW" is a sample status: track it, and say in the closing message that it must follow the user's real vacancies. |
| **A quote tile with stars** | `about-bento` | The default is a fictional named person with five stars (the default has no `rating`): pass the user's quote and `rating`, or `testimonial: null` to hide the tile. Quote, name and company are sample content (rule 4): never a real person; the closing message ends with the warning of rule 4. |

Not present in any About Type (checked): a logo, a year written in code, a timer other than the count-up and reveal animations, a router import, an image address in the default copy, a certification or award.

---

## 4. Content limits

The limits are in [../limits/about.json](../limits/about.json) and in each Type file's Limits table. Do not copy them here.

- **Arabic differs from English** in most rows: the eyebrow 1–5 words · 5–25 characters (1–4 · 5–24), the display statement 5–19 words · 31–104 (7–20 · 35–104), the long statement up to 40 words · 250 (46 · 260), the supporting paragraph 8–33 · 43–203 (8–42 · 45–248), the story paragraph up to 55 words · 325 (85 · 440), the button label 6–20 characters (8–18), the tag 1–3 words · 5–19 (1–4 · 4–22), the description 5–29 words · 32–165 (7–34 · 45–183), the caption 2–6 words · 11–36 (1–5 · 6–29) and the figure label up to 5 words and 30 characters (6 and 31). Use the limit of the page's language (rule 17).
- **No limit:** the quote and its name and role, the greeting, the signature, links' labels beyond the tag row, the "since" and "hiring" texts, the counter, captions of dates, the empty lines and every accessible label. List them as "no limit" in the table of counts (rule 17).

---

## 5. Item counts

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

| Type | The list | Figma ships | What the code does | Class |
| --- | --- | --- | --- | --- |
| `about-mission-statement-hero` | headline runs, photo chips | 4 runs, 3 chips | every run; a chip after each of the first three runs only; fewer runs mean fewer chips | list (runs), fixed (3 chips) |
| `about-values-spotlight` | `values` | 3 | every value; one photo | list |
| `about-approach-stack-cards` | `cards`, `socials` | 3, 3 | every card and social; one photo | list |
| `about-bento` | `metrics`, `capabilities`, the tiles | 3, 6, 5 | every figure and tag; **five fixed tiles** | list (figures, tags), fixed (tiles) |

**What to do when a count is outside the documented range:**

- **A list Type**: add or remove entries in the same pattern, then check right-to-left, a phone width and dark mode, and say the file now differs from the original (rule 6); keep to 3 to 6 values, rows, tags or figures (the design) and re-check any count in the text (section 1).

**Interactive behaviour** (state and handlers, and what each Type does with none):

| Types | State and handlers | What the Type does with no handler | What the agent does |
| --- | --- | --- | --- |
| `about-mission-statement-hero` | the pressed chip | A chip grows on press, no result | Nothing to wire. |

---

## 6. Responsive notes

- **Motion.** The entrance reveals, count-ups and the drawn signature play once when the block enters the view and are skipped under reduced motion; the value Types set the active value from the scroll position unless reduced motion is on. Check with the system setting on.

---

## 7. "How to use it", translated for code

Figma's six steps, and what the agent does:

| Figma step | For code |
| --- | --- |
| Drag it onto your page | Run the install command of the Type (`npx @smicolon/fasla-ui@latest add <registry-name>`); it brings the atoms |
| Pick your layout | Choose the Type by the content (section 2) |
| Set the screen size | Nothing to set: the block follows its own width (section 6) |
| Drop in your photographs | Pass `photos` or `items[].image` (rules 3, 14 and 15); keep to the frames of section 2 |
| Rewrite the copy | Pass your own heading, statement, paragraphs and labels; keep to the limits of section 4 for the page's language |
| Add or remove items | Add or remove entries within the counts of section 5 |

Figma's Do's and don'ts, and what they mean in code:

| Figma rule | For code |
| --- | --- |
| Lead with one clear sentence about who you are | The heading or statement makes sense alone |
| Use your own photographs | Section 3 |
| Match the layout to your content | Section 5 |
| Give every figure a short label | Keep to the figure and label limits |
| Use a ready breakpoint | Do not scale or transform the block |
| Don't use About for product features | Use a Features Type |
| Don't stack two type-led layouts | One statement Type per page section |
| Don't stretch a photograph | The frame crops; pass the photo |
| Don't publish the sample names, quotes or figures | Rules 4 and 16 |
| Don't detach the component | After `add` the file is the user's (rule 1) |
