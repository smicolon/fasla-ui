# Logo Cloud family guide

---

## 1. What the family is for

Logo Cloud is a marketing block that **shows the customer, partner or integration marks behind a product**, placed high on a page where a visitor's first unspoken question is who else already trusts this.

- The block exists because a visitor who has never heard of you weighs the page against the risk of wasting their time, and one row of marks they recognise settles that faster than any paragraph.
- **No Type ships a single logo.** The Figma set draws its marks from a shared library of real company marks; the code takes a `logos` list of `{ name, logo }` (`logo` is any node, "an `svg` or an `img`") and ships none: with an empty list every Type draws a plain grey box in each cell. No Type imports a brand-logo component, and real brand names appear only in comments.
- **Pass the logos in every Type (rule 13).** An empty list leaves the grey boxes, which look unfinished; the box is the only default look. The marks the agent passes are the user's own logos, or sample logos (below): invented wordmarks, or well-known companies' marks as placeholders. Each `name` is the mark's only accessible name (the mark itself is hidden from assistive tech), so give each the company's name (a made-up one for an invented wordmark).

**The design and the logo policy.** The design tells the designer to **"use marks a visitor will actually recognise"** and ships real company marks (it names GitHub, Uber and Sony). Under rule 4 this is allowed as **sample placeholders**: the agent may use well-known companies' marks, tracked, and the closing message says **"Sample logos of real companies: replace them before publishing."** The design's own don'ts stand: **do not show logos you have no permission to use** (the user replaces every placeholder with their own customers' marks, with permission, before publishing), and **do not attach a metric or a quote to a named company unless it is genuinely theirs** (the shipped copy is deliberately unattributed).

**Sample logos.** There are two kinds, both tracked sample content (rules 4 and 16): a `// SAMPLE:` comment per mark, every name listed in the closing message.

- **Invented wordmarks** (when the user gave no logos and the agent has none): a simple wordmark or glyph drawn as an inline `svg` (or a text span styled as a wordmark) for a **made-up company name that is not a real company's** (check it is not a trademark you know), drawn in `currentColor` so it follows the band (a one-tone mark reads as one row, and survives a dark band).
- **Well-known companies' marks as placeholders**, such as the marks of the design's Brand Logos library. Use them one-tone in `currentColor` where the band needs it. A real mark on a page says that company is the user's customer, so the closing message ends with the loud line, as its own line: **"Sample logos of real companies: replace them before publishing."**

The closing message also carries the warning of rule 4 for the page's other sample content: **"The testimonials, posts, reviews, names, photos and figures on this page are sample data. They are not real customers."** **Ask the user for the real data** (rule 28) and name what you need: the logos (with permission to show them), the customer, partner or integration names, the customer count, the figures and their labels, and any quote with its author.

**Allowed against forbidden here (rules 4, 5, 16, 23, 24 and 25).**

Write for these places: the user's own company name, a neutral sentence of what the marks are ("Teams that build with us"), tracked counts and figures, and no award, superlative, uptime guarantee or integration-count claim unless the user wrote it.

**Numbers typed over data** (a count, a total or a year written next to the data it summarises) are never computed by the code: check by script that each agrees with the data, and list the result (rule 16).

---

## 2. Choosing a Type

Start from **what the marks stand for** (customers, partners, integrations) and **what sits around them** (a heading, a caption, a quote, figures, a sector filter, a closing link).

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

How to read the table:

- **When to use** comes from the Type's description in the registry, its group in blocks.ts and the design's Do's and don'ts.
- **Key constraint** is from the Type file and the code.
- **Alternative** is the nearest Type for the same content.
- **Photos**: no Type takes a photo. The marks are the `logos` you pass.
- **Items (Figma ships)**: the number of grey boxes the Type draws with no logos (the code's `PLACEHOLDERS`), English and Arabic equal.
- **Structure**: see section 5.

These are selection guidance. If your content needs something else, choose by the constraints and say why in your closing message.

| Type | When to use (group) | Key constraint | Alternative | Photos | Items (Figma ships) | Data beyond the content | Structure |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Centered Caption Row `logo-cloud-centered-caption-row` | A caption over a centred row of marks (walls) | The caption always renders ("Trusted by teams building on Fasla"); pairs on a phone, a three-column grid at Tablet and six at Desktop. | `logo-cloud-heading-grid` | none | 6 | the marks | list (logos) |
| Heading Grid `logo-cloud-heading-grid` | A heading and a sentence over a wrapped grid (walls) | The description hides with `null`; the default says "ship faster on Fasla". | `logo-cloud-centered-caption-row` | none | 8 | the marks | list (logos) |

---

## 3. Composition rules

What the design says, translated for code:

- **Place Logo Cloud high on the page**, just under the hero. **Switch to one-tone marks when the marks would fight the page**.
- **Let the layout size the marks**: each mark fits one height (20, 24 or 28px by width, up to 88, 100 or 110px wide) so a wide wordmark and a square glyph sit together; the `svg` or `img` you pass is sized by the slot (`h-full w-auto`, `object-contain`), so **a mark wrapped in another element gets only that wrapper's height**.
- **Use one of the ready breakpoints** instead of resizing a desktop block (the block follows the window, section 6), **keep to the 6 to 8 marks as drawn**, and **do not detach the component** (after `add` the file is the user's, rule 1).

**Composition manifest** (Figma's components, and where the code has them):

| Figma component | In code |
| --- | --- |
| Brand Logos (every layout, "real company marks, each with Original and Monochrome colour options") | **not in code**: no Type imports a brand-logo component and none ships a mark; the `logos` prop takes the user's own nodes, or sample marks the agent supplies (section 1) |

| Fixed part | Where | What the agent does |
| --- | --- | --- |
| **No logo is shipped; an empty list draws grey boxes** | every Type | Pass the marks in every Type (rule 13): the user's own, or sample logos as section 1 says (invented wordmarks, or well-known marks as placeholders with the closing line of rule 4). Never leave the grey boxes on a finished page unless the user asks to keep them (rule 13's exception) |

Not present in any Logo Cloud Type (checked): a logo, a brand-logo component, an image address, autoplay or a timer, a photo slot, an e-mail address or a phone number, a year written in code, a Fasla logo.

---

## 4. Content limits

The limits are in [../limits/logo-cloud.json](../limits/logo-cloud.json) and in each Type file's Limits table. Do not copy them here.

- **Slots with limits:** heading, supporting sentence and number of marks (three rows, each a range in words and in characters, the number of marks a count). The design says they are "comfortable ranges measured from the built variants, not hard caps". **It has no row for a logo's size, a caption or a count per layout.**
- **Joined by name.** Figma names the slot, not the prop. The guide applies each limit by the code's slot name and, where Figma names no slot, by the nearest limit (the `caption` of the Types that open on one line is the heading; `badge` and `label` are the eyebrow).
- **Arabic differs from English** in every text row: the heading 1–9 words · 7–68 (1–11 · 4–64) and the supporting sentence 7–20 · 37–148 (6–27 · 45–200). Use the limit of the page's language (rule 17).
- **No limit:** a mark's `name`, the sector labels, the stat and tile figures and labels, the featured caption, the integration descriptions, the empty lines and every accessible label. List them as "no limit" in the table of counts (rule 17).

---

## 5. Item counts

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

| Type | The list | Figma ships | What the code does | Class |
| --- | --- | --- | --- | --- |
| `logo-cloud-centered-caption-row` | `logos` | 6 | every logo; pairs on a phone, three columns at Tablet | list |
| `logo-cloud-heading-grid` | `logos` | 8 | every logo; 2, 3 or 4 columns | list |

**What to do when a count is outside the documented range:**

- **A list Type**: add or remove marks in the same pattern, then check right-to-left, a phone width and dark mode, and say the file now differs from the original (rule 6); keep to 6 to 8 marks (as drawn). A short last row is normal; do not fill it with a grey box.

**Interactive behaviour** (state and handlers, and what each Type does with none):

| Types | State and handlers | What the Type does with no handler | What the agent does |
| --- | --- | --- | --- |
| every Logo Cloud Type | none | Entrance layout only | Nothing to wire |

---

## 6. Responsive notes

- **The source's own comment says `md:` is Figma's Tablet (768) and `lg:` is its Desktop (1440), while Tailwind's default `lg` is 1024.** Do not change the user's `screens` setting and do not edit the block to match (rule 8): test each block at the four widths of rule 10 (390, 768, 1024 and 1440) and say in your closing message what you saw at each.
- **Motion.** No Type has autoplay or a timer; entrance layout only. Check with the system setting on.

---

## 7. "How to use it", translated for code

Figma's five steps, and what the agent does:

| Figma step | For code |
| --- | --- |
| Drag it onto your page | Run the install command of the Type (`npx @smicolon/fasla-ui@latest add <registry-name>`); it brings the atoms |
| Pick your layout | Choose the Type by what the marks stand for and what sits around them (section 2) |
| Set the screen size | Nothing to set: the block follows the window (section 6) |
| Swap the logos | Pass `logos`: the user's own marks, or sample logos (invented wordmarks, or well-known marks as placeholders, tracked, with the line "Sample logos of real companies: replace them before publishing.") (section 1) |
| Add or remove marks | Stay between 6 and 8 marks (section 5) |

Figma's Do's and don'ts, and what they mean in code:

| Figma rule | For code |
| --- | --- |
| Place Logo Cloud high on the page | Placement on the page |
| Use marks a visitor will actually recognise | Allowed as placeholders (rule 4): well-known marks, tracked, replaced by the user's own customers' marks before publishing; the closing message carries the loud logo line |
| Switch Color to Monochrome when the marks fight the page | Pass one-tone marks in `currentColor` |
| Let the library normalise the sizes | The slot sizes the mark (section 3) |
| Use one of the ready breakpoints | Do not scale or transform the block |
| Don't show logos you have no permission to use | Use the user's own marks; any other mark is a placeholder the user replaces |
| Don't attach a metric or a quote to a named company unless it is theirs | Rule 4: fictional people and companies as authors, with the closing warning; a real company is only a logo placeholder |
| Don't detach the component | After `add` the file is the user's (rule 1) |
