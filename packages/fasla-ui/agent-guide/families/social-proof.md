# Social Proof family guide

---

## 1. What the family is for

Social Proof is the block family for **the part of a page where customers speak for the product**: their quotes, names and roles, ratings and short stories backed by a figure.

- **Every person, company, quote and figure in the layouts is invented sample content**, and the design says to replace all of it with customers you have permission to quote: "Don't ship the sample quotes. A visitor who looks up Arvenna Bank or Quillfield finds nothing, and the whole block reads as staged."
- The block exists because quotes laid out by hand for each launch end up with uneven cards, missing names and roles, and praise that reads as staged.
- **No Social Proof Type ships a photo.** Avatars show initials (on an Arabic page pass portraits instead, see section 3) and every portrait slot shows a muted box until you pass photos.

**Default copy that claims something.** The sample copy is in English and Arabic and is replaced (rule 13). Read it as content the user must not inherit:

- **Invented customers**: every quote, person, company and logo name is invented (for example "Halcyon Games", "Quillfield", "Arvenna Bank", "Cobalt Systems"). The company marks are text wordmarks, not logos.
- **"Verified"**: "812 verified reviews" claims a verification no code performs (rule 5).

**What the agent writes in these places.** Use the user's own quotes, people and figures. Where the user gave none: write modest sample quotes under rule 16 (fictional people and companies, never a real company, person or logo; rule 20 for Arabic), tracked with `SAMPLE:` comments and listed in the closing message, **and end the closing message with the loud warning of rule 4**: the testimonials, posts, reviews, names, photos and figures are sample data, not real customers, and must be replaced with real ones from customers who agreed to be quoted before the page is published. **Never** (rule 5) write a verification, a certification or an award, and never keep a quote that praises Fasla. A rating, a review count and a customer count (such as "12,000+ teams"; an uptime figure shown as a plain statistic is allowed too, tracked) are sample content; keep them modest and consistent with what you drew (do not leave "4.9" beside five full stars unless the stars are meant to say 5). **Posts on X and app-store reviews** are allowed as tracked sample content with fictional names and handles. **Result figures** in the story Types ("41%", "30h", "2.1×") are allowed as modest, tracked sample content. **Portraits, avatars and posters** may be free stock photos of people, tracked and credited (rules 14 and 15); no initials are needed.

---

## 2. Choosing a Type

Start from **how many quotes the user has, and whether each comes with a figure, a photo or a video**: a spotlight for one, a grid for three to six, Vertical Column Wall for twelve.

How to read the table:

- **When to use** comes from the Type's header comment in code and its group from blocks.ts.
- **Key constraint** is from the Type file and the code.
- **Alternative** is the nearest Type with a similar structure.
- **Photos**: portrait or avatar slots, all optional and keyed by a person's `id` (or a `photoId`) in the `photos` map you pass. Without one the avatar shows initials and the slot a muted box (rule 3). **On an Arabic page pass a stock portrait for every avatar** (rule 14): the initials of a name that starts with "ال" read as a word ("لا").
- **Items (Figma ships)**: what the default copy contains, counted in the code (English and Arabic are equal).
- **Data beyond the quotes**: what the user must supply besides the quotes.
- **Structure**: see section 5.

These are selection guidance. If your content needs something else, choose by the constraints and say why in your closing message.

| Type | When to use (group) | Key constraint | Alternative | Photos | Items (Figma ships) | Data beyond the quotes | Structure |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Classic Trio Grid `social-proof-classic-trio-grid` | The plain default: three testimonial cards with stars, a quote and an author (grids) | Five full stars and a rule in every card; stars are fixed and not linked to any rating. |  | avatar per person, optional (initials) | 3 cards | 3 quotes with real people; a heading | list (items) |
| Vertical Column Wall `social-proof-vertical-column-wall` | A wall of twelve short quotes in three columns that drift (grids) | **12 cards**, each on one or two lines; five fixed stars in every card; the stage crops cards at its edges (520px, 560px from Tablet); the middle column is slower and reversed; no `Isolated`. |  | avatar per person, optional | 12 cards | 12 short quotes with real people | list (items), motion |
| App Review Row `social-proof-app-review-row` | A row of three app-store reviews with stars and the store mark (grids) | **The Apple mark is always drawn**; stars are fixed at five; sets of three, controlled through `set` and `onSetChange`; arrows disabled when there is one set. | `social-proof-classic-trio-grid` | none | 3 reviews | real store reviews the user may reuse; handles | list (reviews), interactive (set) |
| Dark Editorial Split `social-proof-dark-editorial-split` | A quote on a dark panel beside a large portrait (spotlights) | Needs `theme-inverse`; the quote mark and the comma are always drawn; the portrait is 340px tall on phones, 300×380 from Tablet, 480px square from Desktop. |  | portrait by person id, optional (muted box) | 1 quote | a quote; one portrait | fixed (1) |
| Spotlight Carousel `social-proof-spotlight-carousel` | A carousel of four large quotes with arrows and dots (carousels) | **Four items** (the dots are set for 4); no visible heading (named by `aria-label`); controlled through `index` and `onIndexChange`; manual only: nothing advances on a timer. |  | avatar by person id, optional | 4 quotes | 4 quotes with real people | list (items), interactive (index) |
| Progress Carousel `social-proof-progress-carousel` | Four customer stories with a counter and a progress bar (carousels) | **Four stories** ("01 / 04"); the counter and bar are computed from the list; no wrap; photo per item by `photoId`; the attribution is one free-text line; the company is a text wordmark. | `social-proof-spotlight-carousel` | photo per item by `photoId`, optional | 4 stories | 4 stories with a company, a quote and a link | list (items), interactive (index) |

---

## 3. Composition rules

What the design says, translated for code:

- **Replace every sample person, company and photo, and quote only customers who agreed to be quoted.**
- **Keep a name and a role on every quote**: name, role and company sit under each quote in every layout, and a quote without a person reads as invented. In code the person is `{ id, name, role }` (the `id` is also the key of that person's photo).
- **Pick the layout by how many quotes you have** (section 5), and **do not add or hide cards by hand**.
- **Keep motion in the reader's hands.** Do not add autoplay, a timer or a hover preview.
- **The shared item.** Every Social Proof Type imports the shared item `social-proof` (`social-proof/social-proof.tsx`, which the install brings): `SocialProofSection`, `SocialProofHeader`, `SocialProofPhoto`, `SocialProofStars`, `SocialProofQuote`, `SocialProofAuthor`, `SocialProofStepper`, the hooks `useStepper`, `useSwipeStep`, `useColumnCount`, `useRevealOnce` and `useDrift`, and `Isolated`. It needs the atoms `avatar` and `button`; the Types in this folder add `carousel`, `progress` and `social-icons` as their Type file lists. `social-proof-dark-editorial-split` needs the inverse tokens (`theme-inverse`).
- **The photos map.** Every Type takes `photos`, an object of address strings keyed by a person's `id` (or the Type's own `photoId`, `id` or fixed key, as section 2 says). A key that matches nothing is ignored silently; a person with no key shows initials (on an Arabic page that reads as a word for names with "ال": pass a portrait for every person, rule 14).

**Composition manifest** (Figma's components, and where the code has them):

| Figma component | In code |
| --- | --- |
| Social Icons (the Apple mark on 3 reviews) | atom `social-icons` |
| Icon library | `lucide-react` |

Follow the code where it differs from the design: the design lists a Rating atom and a Separator atom; the code draws its own stars (the shared item's comment says the Rating atom needs a `value` prop first, because Figma's filled state draws four and a half stars) and its own hairline.

| Fixed part | Where | What the agent does |
| --- | --- | --- |
| **Avatars show initials without a photo**, and the initials are the first letters of the first and last words | every Type with an avatar | On an Arabic page pass a portrait for every avatar this Type lets you fill (rule 14): the initials of a name that starts with the article "ال" come out as words ("لا", "خا", "ما"). Check the avatars in the screenshot |
| **The stars are always five full stars** and their accessible label says "Rated 5 out of 5"; no prop sets a rating | `social-proof-classic-trio-grid`, `social-proof-vertical-column-wall`, `social-proof-app-review-row` | Use these Types **only for real five-star praise** (the user's, or sample five-star quotes tracked under rule 16); otherwise choose **a Type without stars**, or edit the source so the stars take a value (the shared `SocialProofStars` takes `aria-label`) and say so (rule 1) |
| **The Apple mark and an App Store line are always drawn** | `social-proof-app-review-row` | Use the user's real reviews when given. With none, write reviews as tracked sample content with fictional names (no real person or company), and say in the closing message that they are sample data (rules 4 and 16). Do not use it for a platform the user is not on: choose another Type |
| **Link addresses go nowhere by default** (the address is `#`) | `social-proof-progress-carousel` | Ask the user for the real addresses and pass them where the Type file says. Until you have them, the link stays visible, goes nowhere, and is listed in the closing message as not wired (rule 22). Never write a `#` yourself |
| **The photo key is by item**: `photoId` in Progress Carousel; the person's `id` in every other Type | every Social Proof Type | Use the key the Type file names; a wrong key shows a muted box with no warning |
| **A stage crop** is drawn by the Type: Vertical Column Wall's 520px stage crops its edges | `social-proof-vertical-column-wall` | Nothing to do; it is the design. Do not add a card without checking the wall's crop (section 5) |
| **Drift** moves the wall by itself while in view | `social-proof-vertical-column-wall` | Nothing to do; it pauses on hover and focus and is still with reduced motion. Do not use it on a page with another moving block |

Not present in any Social Proof Type (checked): a logo or a brand mark of your own, a year written in code, a timer, an autoplay, `useState` in a Type file (the state is in the shared hooks).

---

## 4. Content limits

The limits are in [../limits/social-proof.json](../limits/social-proof.json) and in each Type file's Limits table. Do not copy them here.

- **Arabic differs from English** in most rows: the heading is 40 characters in Arabic (46 in English), the eyebrow 31 (41), the spotlight quote 133 (164), the video card quote about 90 (110) and the stat figure 9 (5); the post is longer in Arabic (129 against 122) and the supporting text is shorter (125 against 128). Use the limit of the page's language (rule 17).
- **Names:** the author name is at most 19 characters in both languages, and the role and company at most 48 in English and 50 in Arabic. Keep handles under 15 characters.
- **No limit:** the stars, the dates, likes and replies of a post, KPIs, running times, accessible labels (`label`) and every `alt` text. List them as "no limit" in the table of counts.

---

## 5. Item counts

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

**The counts the design states:** Classic Trio Grid three cards; Vertical Column Wall **12 wall cards**; Spotlight Carousel and Progress Carousel **4 items**; "a grid for three to six"; and "fixed in the component: write into the existing items rather than adding or hiding any".

| Group of Types | The list | Figma ships | What the code does | Class |
| --- | --- | --- | --- | --- |
| App Review Row | `items`, in sets of three | 3 | one set per three items; the arrows disable at the ends; controlled with `set` | list (sets) |
| Spotlight Carousel, Progress Carousel | `items` | 4 | one slide per item; the counter ("01 / 04"), the dots and the bar follow the list; the stepper stops at both ends | list (4 documented) |
| Classic single-quote Types: Dark Editorial Split | one `quote` and one `author` | 1 | one quote | fixed (1) |

**What to do when a count is outside the documented range:**

- **A list-based Type**: add or remove items in the same pattern, then check right-to-left, a phone width and dark mode, and say the file now differs from the original (rule 6). **The design says the counts of Vertical Column Wall (12) and the carousels (4) are fixed; the code takes any count.** Follow the code and **advise the user of the documented count**: if the user has fewer or more quotes, say that the layout was drawn for 12 (or 4), then either choose a Type that fits (a spotlight for one, a grid for three to six) or use the count and **check the crop by looking** (the wall's stage crops its edges and was tuned for 12 cards), at the widths of rule 8 and in both directions.
- **A single-quote Type** (fixed): warn, suggest a list-based Type that fits the count, and edit only if the user insists.
- **Fewer than three real quotes in a grid or a carousel**: choose a spotlight; do not repeat a quote to fill a grid.

**Interactive behaviour** (state and handlers, and what each Type does with none):

| Types | State and handlers | What the Type does with no handler | What the agent does |
| --- | --- | --- | --- |
| App Review Row | `set`, `onSetChange` | Works uncontrolled | none |
| every other Type | none | Links work when an address is set | Pass real links only when the user gave the addresses; otherwise leave the links as the block draws them and say so (rule 22). |

---

## 6. Responsive notes

- **Swipe** works only on blocks narrower than 640px and on touch or pen input, not with the mouse.
- **Motion.** The reveal, the step and the drift use the Web Animations API and read the reduced-motion setting: with it on, steps are 120 ms fades with no slide, and the drift does not run. Check with the system setting on.

---

## 7. "How to use it", translated for code

Figma's seven steps, and what the agent does:

| Figma step | For code |
| --- | --- |
| Drag Social Proof in from Assets | Run the install command of the Type (`npx @smicolon/fasla-ui@latest add <registry-name>`) |
| Choose the layout from Type | By how many voices you have (section 2): a spotlight for one, a grid for three to six, a wall for twelve; carousels to step through; stories with a figure or a video |
| Set Breakpoint to match your frame | Nothing to set: the block follows its own width (section 6) |
| Leave Direction on LTR; switch to RTL only for Arabic | Page `dir="rtl"` and `locale="ar"`; never flip by hand |
| Replace every sample person and quote | Pass your own people (`{ id, name, role }`), quotes and figures, and your photos in `photos` by key (section 3); never keep a sample or a quote about Fasla |
| Hand the motion notes to your developer | Nothing to hand over: carousels move only when the reader acts, and the column layout drifts by itself |
| Check your copy against Content limits | Count every text with a script against the page's language (rule 17), then check Tablet and phone widths: cards grow with their copy, but the video cards do not |

Figma's Do's and don'ts, and what they mean in code:

| Figma rule | For code |
| --- | --- |
| Replace every sample person, company and photo; quote real customers who agreed to be quoted | Sections 1 and 3 |
| Keep a name and a role on every quote; do not post a quote without a person | Every item has an author with a name and a role |
| Pick the layout by how many quotes you have; do not add or hide cards by hand | Section 5 |
| Keep motion in the reader's hands; do not let anything else move | Do not add autoplay, a timer or a hover preview |
| Switch Breakpoint and Direction instead of resizing; do not scale or mirror a variant by hand | Do not scale or transform the block; the container query and the page's `dir` do it |
