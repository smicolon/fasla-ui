# Blog Cards family guide

---

## 1. What the family is for

Blog Cards is the block family for **putting posts in front of readers**: the cards that show a post's photograph, title and summary.

- No Type draws a Fasla logo; the author and masthead names in the default copy are the only brand marks.

**Allowed against forbidden here (rules 5 and 16).**

Write for these places: the user's own posts, authors, section names and photographs when given; otherwise sample posts, figures, a newsletter cadence and a subscriber count, each tracked (a `SAMPLE:` comment beside the value) and listed in the closing message with the warning that **the posts, authors, figures and photographs are sample data and must be replaced** (rules 4 and 16). Never write an unsubscribe, opt-out, consent or privacy line (rule 23), and never write a ranking or freshness note the code does not compute ("Most read", "Last 90 days", "Newest first"): where the Type draws the line, replace it with a neutral label that claims no behaviour (rule 24).

**Ask the user for the real data (rule 28).** At the start if the session is interactive, otherwise in the closing message: the post titles, summaries, authors, dates and read times; the post addresses; the photographs; the publication or newsletter name; the newsletter cadence and subscriber count if they want them shown; and the figures in any statistic tile. Build with sample data meanwhile; whatever the user gives replaces the sample.

**Numbers typed over data** (a count, a total or a year written next to the data it summarises) are never computed by the code: check by script that each agrees with the data, and list the result (rule 16).

---

## 2. Choosing a Type

Start from **how many posts the user has and what the reader should do**: read one story or scan a few.

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

How to read the table:

- **When to use** comes from the Type's description in the registry, its group in blocks.ts and the Do's and don'ts.
- **Key constraint** is from the Type file and the code.
- **Alternative** is the nearest Type for the same job.
- **Posts (Figma ships)**: counted in the code; English and Arabic are equal.
- **Data beyond the content**: what the user must supply besides the text. With no data from the user it is sample content (rules 13 and 16).
- **Structure**: see section 5.

These are selection guidance. If your content needs something else, choose by the constraints and say why in your closing message.

| Type | When to use (group) | Key constraint | Alternative | Photos | Posts (Figma ships) | Data beyond the content | Structure |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Classic 3-Up Grid `blog-cards-classic-3-up-grid` | Three posts as cards, 1, 2 and 3 columns (grids) | An odd last card spans two columns on Tablet; authors show as initials avatars only; the summary has no line clamp though a comment says three lines; names Fasla. | `blog-cards-featured-two-up` | `image` per post, optional (16:9) | 3 | posts with an author and a date | list (posts) |
| Featured + Two-Up `blog-cards-featured-two-up` | One lead post and two side posts (grids) | **The first post is the lead** (`[featured, ...side]`); only the lead shows its `summary`; the heading says "this week" over three dates; names Fasla. | `blog-cards-classic-3-up-grid` | `image` per post, optional | 3 (1 + 2) | posts; the lead first | list (first is lead) |
| Overlay Photo Trio `blog-cards-overlay-photo-trio` | Three tall photo cards with the text over the photo (grids) | Needs `theme-inverse`; **text over every photo on a dark scrim** (the scrim stays dark and the text light in dark mode); an odd last card spans two columns on Tablet. | `blog-cards-classic-3-up-grid` | `image` per post, optional (420, 460, 520 px high) | 3 | posts with a photo that holds light text | list (posts) |

---

## 3. Composition rules

What the design says, translated for code:

- **Replace every sample name, date and photograph**; do not ship the sample authors ("Karim Nasser", "Noor Al-Amin" and the like are invented).
- **Check overlay captions against your photograph**: Captions over a photo (Overlay Photo Trio) are light text on a darkened photo, and the scrim stays dark and the text light in dark mode too, so look at the caption in both modes after you swap the image (rule 21).
- **Do not add or remove cards by hand**: an edited card row loses its column widths at every breakpoint; change the data, not the JSX.
- **Do not scale a Desktop variant into a phone frame** and **do not mirror an English variant by hand**; the container query and the page's `dir` do it.

| Fixed part | Where | What the agent does |
| --- | --- | --- |
| **Decorative arrows, dots and clock icons on every card** | the Types named in section 2 | Nothing to wire; they are the design. |

Not present in any Blog Cards Type (checked): a logo, a `bdi`, a date formatter (`Intl` or `toLocaleDateString`), a router import, an image address in the default copy, `autoplay`.

---

## 4. Content limits

The limits are in [../limits/blog-cards.json](../limits/blog-cards.json) and in each Type file's Limits table. Do not copy them here.

- **Slots with a limit:** section title, eyebrow, section description, post title, post summary, category label, author name, date, read time and button label. Most are a words range with a ceiling in characters beside it; the date and the read time are ceilings only.
- **Joined by name.** Figma names the slot, not the prop. The guide applies each limit by the code's slot name (for example `heading` to Section title, `posts[].title` to Post title, `action.label` to Button label).
- **Arabic differs from English** on most rows: section title up to 43 characters and 8 words (50 and 10), eyebrow 26 (32), section description 94 (115), post title 59 (65), post summary 144 (160), category 19 characters and 3 words (18 and 4), author name 15 (16), date and read time 18 (14), pull quote 153 (184), button label 25 (24) and search placeholder 49 (39). Use the limit of the page's language (rule 17).
- **No limit:** the note and label strings, the stat and masthead texts, the quote's attribution role, the topic and format filter labels beyond the category row, the subscribe panel's note and small print, the empty and no-result lines, and every accessible label. List them as "no limit" in the table of counts (rule 17).

---

## 5. Item counts

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

| Type | The list | Figma ships | What the code does | Class |
| --- | --- | --- | --- | --- |
| `blog-cards-featured-two-up` | `posts` | 3 | **the first post is the lead**; the rest are side cards; one post draws the lead alone | list (first is lead) |

**What to do when a count is outside the documented range:**

- **A list** (posts): add or remove entries in the same pattern, then check right-to-left, a phone width and dark mode, and say the file now differs from the original (rule 6). Re-check every typed count that sits beside it (section 1, "Numbers typed over data"): "Five posts", "Nine posts so far", "this week".
- **A fixed Type**: warn, suggest a list Type that fits, and edit only if the user insists. **Never pass more entries than the Type reads**: they are dropped without a warning.
- **A grid that does not fill its columns** (five in a 3-up): check the layout by looking at it; the design's own rule is to match the Type to the post count.

**Interactive behaviour** (state and handlers, and what each Type does with none):

| Types | State and handlers | What the Type does with no handler | What the agent does |
| --- | --- | --- | --- |
| every other Type | none | Links work when an address is set | Pass real links only when the user gave the addresses; otherwise leave the links as the block draws them and say so (rule 22). |

---

## 7. "How to use it", translated for code

Figma's seven steps, and what the agent does:

| Figma step | For code |
| --- | --- |
| Drag Blog Cards in from Assets | Run the install command of the Type (`npx @smicolon/fasla-ui@latest add <registry-name>`); it brings the atoms |
| Choose the layout from Type | Choose the Type by the post count and the reader's job (section 2) |
| Set Breakpoint to match your frame | Nothing to set: the block follows its own width (the Breakpoints part of the Type file) |
| Leave Direction on LTR for an English page; RTL for Arabic | Page `dir="rtl"` for Arabic and `locale="ar"`; never flip by hand |
| Replace the sample posts | Pass your own posts (title, summary, author, date, read time, photograph); give each author name two words; tracked sample content is listed in the closing message (rule 16) |
| Set the button labels on the Button | Set each label in `action`, with an `href` when the user gave one |
| Check your copy against Content limits | Count every text with a script against the page's language (rule 17), then check Tablet and phone widths |

Figma's Do's and don'ts, and what they mean in code:

| Figma rule | For code |
| --- | --- |
| Match the layout to your post count | Section 2 and the item-count table (section 5) |
| Replace every sample name, date and photograph | Sections 1 and 3 |
| Check overlay captions against your photograph | Rule 21, in light and dark |
| Switch Breakpoint for each screen size | The container query does it |
| Switch Direction to RTL for an Arabic page | Page `dir="rtl"` and `locale="ar"` |
| Don't add or remove cards by hand | Change the data, not the JSX |
| Don't ship the sample authors | Pass fictional authors under rule 16, or the user's |
| Don't put detailed photographs in the small thumbnails | Pick a simple, high-contrast subject for the 72 × 56 px thumbnails |
| Don't scale a Desktop variant into a phone frame | Do not transform the block |
| Don't mirror an English variant by hand | Do not flip with a transform |
