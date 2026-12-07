# Features family guide

---

## 1. What the family is for

Features is a marketing block family for **the part of a page that explains what the product does**: icon cards, photo tiles and a photo beside a list.

- The block exists because you need more than a headline to explain what your product does, and building a features section from scratch means redrawing the same cards, rows and photo layouts for every page.
- **Pick the layout from the groups before you place the block**, and **do not rebuild a layout by hand because a part is missing; choose another layout.**

**Allowed against forbidden here (rules 4, 5 and 16).**

Write for these places: the user's own features, with the figures the user gave; otherwise sample features, figures, plan statements and mock-up strings, each tracked (a `SAMPLE:` comment beside the value) and listed in the closing message with the warning that **they are sample content and must be replaced** (rules 4 and 16). **Never write a security, privacy or compliance claim, a guarantee, a cancellation, returns or warranty term, the word "SLA", legal text, a comparison or a superlative unless the user wrote it** (rules 5 and 23). An uptime figure shown as a statistic, an availability line and a named integration are tracked sample content, and never a capability the code lacks (rule 24).

**Ask the user for the real data (rule 28).** At the start if the session is interactive, otherwise in the closing message: the product's name and what it does; the feature names and descriptions; the figures and plan statements to show; the strings of any product mock-up (names, files, statuses); the photographs; the logo; and the addresses of the buttons and links. Build with sample data meanwhile; whatever the user gives replaces the sample.

**Numbers typed over data** (a count, a total or a year written next to the data it summarises) are never computed by the code: check by script that each agrees with the data, and list the result (rule 16).

---

## 2. Choosing a Type

Start from **what the user has to show** (a few features with icons, numbers or a checklist; photos; a product in use; something the reader can open or step through), then from how many items there are.

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

**The counts the design supports:** an icon grid of six cards, three per row ("keep the last row full"); a list of at most five lines per list; the other counts are not stated.

How to read the table:

- **When to use** comes from the Type's description in the registry, its group in blocks.ts and the Do's and don'ts.
- **Key constraint** is from the Type file and the code.
- **Alternative** is the nearest Type for the same job.
- **Items (Figma ships)**: counted in the code; English and Arabic are equal.
- **Data beyond the content**: what the user must supply besides the text. With no data from the user it is sample content (rules 13 and 16).
- **Structure**: see section 5.

These are selection guidance. If your content needs something else, choose by the constraints and say why in your closing message.

| Type | When to use (group) | Key constraint | Alternative | Photos | Items (Figma ships) | Data beyond the content | Structure |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Split Photo + Icon List `features-split-photo-icon-list` | A photo beside a short list of icon features (photo-led) | An item without an icon loses its chip and the text column does not reserve the width; `icon` is a component, default lucide icons. |  | `photo`, optional (592 px wide on Desktop) | 3 | features with icons | list (items) |
| Icon Card Grid `features-icon-card-grid` | Cards with an icon, a title and a line (icons-numbers) | Grid of 1, 2 and 3 columns; cards are not links; "Six building blocks" is typed; the Figma anatomy is documented on this Type. |  | none | 6 | cards in multiples of three | list (cards) |
| Media Rail `features-media-rail` | A rail of tall photo tiles (photo-led) | A horizontal rail on a phone, two columns on Tablet, four on Desktop; "Four surfaces" is typed. |  | `tiles[].image`, optional | 4 | tiles with photos | list (tiles) |

---

## 3. Composition rules

What the design says, translated for code:

- **Stay inside the content limits** for every text layer, and **do not paste a paragraph into a heading, an eyebrow or a card title.**
- **Replace the placeholder photos** and **do not ship the library photos**; **swap icons for another icon instance** and **do not draw or paste your own icon over one**; **do not detach instances**; **do not recolour fills by hand** (colours follow the theme variables); **do not resize the frame to fake a breakpoint.** In code the icons are `icon?: React.ElementType` props (any component that takes `size` and `strokeWidth`), the photos are `{ src, alt }` props, and after `add` the file is the user's (rule 1).
- **Check Tablet, Mobile and Direction** by testing the block at each (section 6).
- **The shared item.** Every Features Type imports the shared item `features` (`features/features.tsx`, which the install brings): `FeaturesSection`, `FeaturesHeader` and `FeaturesPhotoSlot`. The Types in this folder need no atom of their own and none needs the inverse tokens (`theme-inverse`).
- **Photo rules.** There is no default photo, so every frame you fill is a photo you add: get it as rules 3 and 14 say (stock photos are allowed, tracked, no initials needed), credit it as rule 15 says, and check the legibility of text over a photo as rule 21 says. Alt text: `FeaturesPhoto` is `{ src, alt }`; pass `""` only for a purely decorative photo.

| Fixed part | Where | What the agent does |
| --- | --- | --- |
| **Photo frames that always render**, with a muted box and a faint image mark | every photo Type | Fill each frame with a photo (rules 3, 14, 15) or accept the muted default look. |

Not present in any Features Type (checked): a `#` default address, a `mailto:` link, a year written in code, a timer, an image address in the default copy.

---

## 4. Content limits

The limits are in [../limits/features.json](../limits/features.json) and in each Type file's Limits table. Do not copy them here.

- **Slots with a limit:** eyebrow, heading, panel or column headline, intro paragraph, item title, item description, list line, chip, badge or tag label, button label and closing statement (ten rows, each a ceiling in characters, with a ceiling in words beside it for the first six and the last). The design says each limit is "the longest text found in the shipped layouts plus about 25 percent", counted with spaces.
- **Joined by name.** Figma names the slot, not the prop. The guide applies each limit by the code's slot name (for example `heading`, `description` to Intro paragraph, `cards[].title` to Item title, `columns[].items` to List line).
- **Arabic differs from English** in nine of the ten rows (only the eyebrow is the same): heading 15 words and 85 characters (17 and 90), panel headline 10 and 66 (9 and 55, higher), intro 34 and 185 (42 and 225), item title 8 and 40 (10 and 46), item description 28 and 170 (32 and 180), list line 50 (60), chip 29 (34), button 18 (21) and closing statement 28 and 136 (35 and 180). Use the limit of the page's language (rule 17).
- **No limit:** numbers and figures ("1.0", "01", "99%"), stat labels beyond the item rows, file names and mock-up strings, accessible labels (`railLabel`), the success and empty lines. List them as "no limit" in the table of counts (rule 17).

---

## 5. Item counts

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

| Type | The list | Figma ships | What the code does | Class |
| --- | --- | --- | --- | --- |
| `features-icon-card-grid` | `cards` | 6 | every card; 1, 2 and 3 columns; the design says keep the last row full | list |

**What to do when a count is outside the documented range:**

- **A list** (cards, items, tiles): add or remove entries in the same pattern, then check right-to-left, a phone width and dark mode, and say the file now differs from the original (rule 6). Re-check every typed count beside it (section 1, "Numbers typed over data").
- **A fixed Type**: warn, suggest a list Type that fits, and edit only if the user insists. **Never pass more entries than the Type reads**: they are dropped without a warning.
- **A grid that does not fill its columns** (three cards in a four-column row): check the layout by looking at it; the design's own rule is to keep the last row full.

**Interactive behaviour** (state and handlers, and what each Type does with none):

| Types | State and handlers | What the Type does with no handler | What the agent does |
| --- | --- | --- | --- |
| every other Type | none | No control | Nothing to wire. |

---

## 6. Responsive notes

- **Motion.** None of the Types animates by itself: only hover lifts and scales and, in the draggable rails, a smooth scroll that stops under reduced motion; the carousel, tabs and accordion motion comes from their atoms. Check with the system's reduced-motion setting on.

---

## 7. "How to use it", translated for code

The design's five steps, and what the agent does:

| Figma step | For code |
| --- | --- |
| Place the block and set its properties (Type, Breakpoint, Direction) | Nothing to set for the breakpoint: the block follows its own width (section 6); page `dir="rtl"` for Arabic and `locale="ar"` |
| Replace the text, staying inside the content limits | Pass your own copy; count it by script against the page's language (rule 17); text over the limit wraps onto extra lines |
| Swap photos and icons: keep a similar crop; for captions on a photo choose a calm area under the text; swap an icon, do not draw one | Pass `photo`, `photos` or `image` of the frame's shape and `icon` as a component; check text over a photo as rule 21 says |
| Edit chips, badges, buttons and mock-ups: change the label, keep the components | Pass the label props and the mock-up strings; do not rebuild a mock-up (section 3) |
| Check every size, direction and theme (Tablet, Mobile, right to left, Light and Dark) | Test at 390, 768, 1024 and 1440 (rule 10), in both directions and in dark mode, and say which you checked (rule 10) |

The design's Do's and don'ts, and what they mean in code:

| Figma rule | For code |
| --- | --- |
| Stay inside the content limits | Section 4, counted by script (rule 17) |
| Pick the layout from the groups | Section 2 |
| Replace placeholder photos; don't ship the library photos | There are none; fill every frame (section 3) |
| Swap icons for another icon instance; don't draw your own over one | Pass `icon` (a component) where the Type has the prop |
| Check Tablet, Mobile and Direction | Test at 390, 768, 1024 and 1440 and in both directions (section 6) |
| Change labels in the properties panel | Pass the label props |
| Switch Light and Dark with the Mode variable | Test with the project's dark mode |
| Don't paste a paragraph into a heading, eyebrow or card title | Keep to the limits |
| Don't rebuild a layout by hand; choose another | Choose another Type |
| Don't resize the frame to fake a breakpoint | Do not transform the block |
| Don't detach instances | After `add` the file is the user's (rule 1) |
| Don't recolour fills by hand | Use theme tokens only |
