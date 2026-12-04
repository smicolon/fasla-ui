# Footer family guide

---

## 1. What the family is for

Footer is the block family that **closes a page**: the brand, links grouped by topic, social channels, a sign-up or contact path, and the legal line.

- Every layout is laid out for desktop, tablet and phone, in English and Arabic: 4 × 3 × 2 = 24 variants, 12 of them English.
- The names, addresses and copy inside the layouts are **invented sample content**, there to be replaced.
- The reason it exists: a visitor who reaches the bottom of a page is looking for the next step, and a footer that dumps every link into one block hides the few they came for.
- The layouts fall into groups: **sitemap**, **cta** and **contact**.

**Use Footer when** the page needs its closing block. **Do not use Footer to** replace a page's navigation or to explain a product.

**What every Footer Type shares.** All 4 Footer Types depend on one shared item, `footer` (installed as `components/blocks/footer.tsx` in the usual layout): the section, the rule, the logo, the link and column parts, the copyright and legal bar and the newsletter form. The install brings it with the block. None of the Types in this folder needs the inverse tokens (`theme-inverse`).

**Default copy that claims something.** The sample copy in every layout is in English and Arabic and is replaced (rule 13). Read it as claims the user must not inherit (rule 5 says which are forbidden, rule 16 which may stay as tracked sample content).

---

## 2. Choosing a Type

Start from **the closing job of the page** (a directory of links, a sign-up, a way to reach people, a slim legal line), then from the brand.

How to read the table:

- **When to use** comes from the Type's header comment in code plus its group from blocks.ts.
- **Key constraint** is from the Type file and the code.
- **Alternative** is the nearest Type with a similar structure.
- **Items**: what the default copy ships, counted in the code.
- **When you pass no data**: **★ marks a data slot that shows sample text or figures when you pass nothing**; "Empty box" marks a photo slot. Every other text slot also shows its default copy: pass text for every slot (rule 13). A list is hidden only by passing an empty list, and a text slot by passing an empty string where the Type file says "Hidden when empty".
- **Structure**: see section 5.

These are selection guidance. If your content needs something else, choose by the constraints and say why in your closing message.

| Type | When to use (group) | Key constraint | Alternative | Media | Items | When you pass no data | Structure |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Four-Column Directory `footer-four-column-directory` | Brand block, four link columns and a legal bar; the plain directory. (sitemap) | Columns wrap from the fifth: the desktop grid has a 320px brand track and four columns | `footer-wide-sitemap-mega` for more than four columns | Fasla logo (fixed) | 4 columns × 6 links, 3 legal, 5 socials | No data slots. | list |
| Wide Sitemap Mega `footer-wide-sitemap-mega` | A wide sitemap of up to six columns with language and region pickers and a status line. (sitemap) | Built for up to 6 columns; the language and region pickers do nothing; the status dot is always green ("online") | `footer-four-column-directory` | Fasla logo (fixed) | 6 columns × 7 links, 2 languages, 4 regions, 4 legal | ★ `status` ("System status", always shown with an online dot). | list |
| Newsletter Split `footer-newsletter-split` | A sign-up form beside three link columns. (cta) | The form needs `onSubscribe`: without it a valid address shows "sent" and nothing is sent |  | Fasla logo (fixed) | 3 columns × 5 links, 3 legal, 5 socials | ★ `sentMessage`, `microcopy` ("No spam"). | interactive |
| Contact-First `footer-contact-first` | A lead email and office cards with a photo each. (contact) | The lead email is always a `mailto:` link; each office draws a photo box (a muted box without `image`) |  | Fasla logo (fixed); optional office photos | 2 offices, 3 legal, 5 socials | Empty boxes: `offices[].image`. ★ `email`, `offices`. | list |

 The "Items" numbers were counted from each Type's `COPY` in the code.

---

## 3. Composition rules

What the design says:

- **Keep 5 to 7 links under each column title**, so the columns stay balanced.
- **Keep the copyright line to one line**: the year and the name.
- **Set the direction to RTL for Arabic**: the columns, the arrows and the legal row reorder themselves. In code the direction is the page's `dir`; the `locale` prop only picks the language of the default copy (rule 19).
- **Show only the channels you use**, as Social Icons. In code: pass `socials` as a list of platform names. **No Footer Type lets you pass the links' addresses**: every social link goes to `#` (the shared part supports addresses, but no Type passes them on): the links stay visible, are listed in the closing message as not wired (rule 22), and take an address only when the user gives one.
- **Do not add a column the layout does not have.** Switch to a wider layout, such as Wide Sitemap Mega, which is built for up to 6 columns.
- **Do not mirror a layout by hand** or rotate its icons. **Do not draw platform marks.**

**Fixed parts you cannot change by props, and what to do**:

| Fixed part | Where | What the agent does |
| --- | --- | --- |
| **Fasla's logo**, drawn by the shared `FooterLogo` or by `FaslaLogo` directly, with no prop to replace or hide it | `footer-contact-first`, `footer-newsletter-split`, `footer-wide-sitemap-mega` | The user's brand is not Fasla. Edit the source (rule 1): change `FooterLogo` once in the shared `footer` item to draw the user's logo, and edit `footer-newsletter-split` and `footer-wide-sitemap-mega`, which import `FaslaLogo` themselves. In the closing message say that you edited the source and which logo you used, and ask the user for the logo if you do not have it. Never ship Fasla's logo on the user's page |
| **Social links** all go nowhere (their address is `#`) | `footer-contact-first`, `footer-four-column-directory`, `footer-newsletter-split` | Ask the user for the addresses of the channels they use and edit them into the source (the shared `FooterSocial` part takes an address per platform); pass `socials` only for those channels. Until you have the addresses, the icons stay visible, go nowhere, and are listed in the closing message as not wired (rule 22). Never write a `#` yourself |
| **The status dot is always green** ("online") | `footer-wide-sitemap-mega` | The dot is a sample status shown as content, so the Type may be used; track the label with a `SAMPLE:` comment and say in the closing message that the dot is fixed to online and shows no real status. With a live status page, edit the source to wire the real status (rule 1) and say so |
| **The year** in the copyright is written as 2026 | every Footer Type; the shared copyright uses `FOOTER_YEAR` | Pass your own `copyright`: the current year (read today's date), the user's name (rule 13), and, if you like, "All rights reserved" ("جميع الحقوق محفوظة"), which is allowed in the copyright line (rule 23). Never leave the default year or `Fasla` in it |
| **Newsletter form** shows "sent" without sending when no handler is passed | `footer-newsletter-split` | Pass `onSubscribe` only if the user gave a mailing-list backend. If not, leave the form as the block draws it, unwired, and say in the closing message that it shows "sent" although nothing is sent (rule 22) |
| **Four-Column Directory with two columns leaves the far third empty**: the block is drawn for four columns, so the brand block and two short columns sit to one side | `footer-four-column-directory` | Use it for 3 or 4 columns |
| **Region and language pickers** keep their choice but report it nowhere | `footer-wide-sitemap-mega` | If the user gave no backend for them, leave the pickers visible and unwired and name them in the closing message (rule 22). Wire them by editing the source (rule 1), only when the user gave something to change |

**Recipe: keep a Type that has the logo, and replace the logo in one place.**

2. Add a comment where you edited, and say in the closing message that you edited the source and which logo you used (rule 1). If you have no logo, use the brand name as text and ask the user for the logo (rule 28).

---

## 4. Content limits

The limits are **not copied here**. They are in [../limits/footer.json](../limits/footer.json), and each Type file joins them to its own slots.

- The design's limits are **ranges, not ceilings**: "comfortable ranges measured from the built layouts, not hard caps". Each has a lower and an upper end in characters and a words range. The Legal entity line has a ceiling only (up to 18 words and 125 characters in English).
- **The Arabic limits differ** in every text row. For example the link label is 1–6 words and 5–38 characters in Arabic (English 1–4 words, 4–35), the headline 11–51 characters (15–60) and the supporting sentence 56–135 (55–170). Use the limit of the page's language.
- The limits are per family, not per Type. There are 15 text slots and one row of counts: links per column 5–7, columns 3–6 and legal links 3–4, in both languages. "As built, no more. Pick a wider layout."
- Some joins are not named by Figma by the code's slot name. The Type files label them "applied by name": the supporting sentence on `sub`, the eyebrow on `label`, the card title, card description, detail line, contact line and button label on each Type's own card and button fields, and the selector value on the language, region and currency options.

---

## 5. Item counts

**General rule** (rule 6 in [../rules.md](../rules.md)): a count outside what the block was drawn for is handled by structure.

- **List-based** (the code renders the list item by item): add or remove items in the same pattern, check right-to-left, a phone width and dark mode, and say that the file now differs from the original.
- **Fixed** (a tuple, a fixed set of positions or icons, a repeat constant): warn, suggest another Type from section 2, and edit only if the user insists.
- **Interactive**: the Type holds state or takes `onX` handlers: see the table after the counts.

What the design supports: **5 to 7 links per column, 3 to 6 columns and 3 to 4 legal links**, "as built, no more": past that, "pick a wider layout". The code does not stop you (every list renders what you pass), but the grids are drawn for the counts below, so a larger count wraps or leaves a gap.

**What the code does:**

| Type | The lists | Figma ships | What the code does | Class |
| --- | --- | --- | --- | --- |
| `footer-four-column-directory` | `columns[].links`, `legal`, `socials` | 4 × 6, 3, 5 | every column and link passed; the desktop grid has a 320px brand track plus four columns, so a fifth column wraps to a new row; an empty column still draws its title | list |
| `footer-wide-sitemap-mega` | `columns[].links`, `languages`, `regions`, `legal` | 6 × 7, 2, 4, 4 | columns with no links are dropped; grid of 2, 3 (Tablet) and 6 (Desktop) columns; a seventh column wraps | list |
| `footer-newsletter-split` | `columns[].links`, `legal`, `socials` | 3 × 5, 3, 5 | a fourth column wraps (desktop grid is three columns); the form is separate | interactive |
| `footer-contact-first` | `offices[]`, `offices[].address`, `legal`, `socials` | 2, 2 lines each, 3, 5 | every office; each office keeps its photo box; duplicate address lines collide (keyed by text) | list |

**Interactive behaviour, and what the agent must wire** (all from the code):

| Type | State and handlers | With no handler |
| --- | --- | --- |
| `footer-newsletter-split` | the shared newsletter form: its own `state`; `onSubscribe(email)` (and `status` to force a state) | a valid address shows the success line and **sends nothing**; after success the form stays inert until remounted. Wire `onSubscribe` to the user's list |
| `footer-wide-sitemap-mega` | language and region selects (uncontrolled, no callback) | change only the select |

**What to do when the count is off:**

- **More links per column, more columns or more legal links than the layout draws** (the counts above): the code renders what you pass, but the grid is drawn for those counts, so a larger count wraps or leaves a gap. Use Wide Sitemap Mega for more columns rather than force the count; edit only if the user insists, and say so.

---

## 6. Responsive notes

- **The layout of every Footer follows the block's own width** (a container query), through two widths: `40rem` (640px, Figma's Tablet) and `64rem` (1024px, Figma's Desktop). Below 640 the base layout applies, which Figma calls Mobile.
- **The section's padding follows the window's width**, through Tailwind's `md:` and `lg:` prefixes (the shared `FooterSection` and each Type's own class list). A block placed in a narrow column can therefore change its layout at the column's width and its padding at the screen's width. Check the Tailwind `screens` setting in your project and test the block at the project's own widths (rule 8). The Type files list the prefixes each file uses.
- Do not resize a Desktop block into a phone frame by hand: each size is already laid out, so switch the breakpoint instead.
- Rule 8 applies: do not assume the widths.

---

## 7. "How to use it", translated for code

The Figma steps are for a designer in a design file. For an agent in code:

| Figma step | In the user's project | Source |
| --- | --- | --- |
| 1. Drag it onto your page | Run the install command in the Type file: `npx @smicolon/fasla-ui@latest add <registry-name>` | Type file |
| 2. Set the screen size | There is no property. The **layout follows the block's own width** and the padding the window's (section 6) | Type file Breakpoints |
| 3. Set the direction | The **direction is the page's `dir`**; `locale` only picks which language of default copy shows (rule 19). Never set `dir` by guessing (rule 7). Photos are not mirrored | Type file |
| 4. Replace the content | Pass the user's text through the props: copy fields, link lists (`label`, `href`), `copyright`, `socials`. **Never leave a text slot unfilled** (rule 13): the default copy names Fasla and makes claims. Keep to the limits of `limits/footer.json` for the page's language (section 4); then check right-to-left, a phone width and dark mode (rule 10) | Type file |

The Do's and don'ts, translated:

| Figma rule | For code |
| --- | --- |
| Keep 5 to 7 links under each column title | Section 5 |
| Keep the copyright line to one line: the year and your name | Pass your own `copyright` (rule 13) |
| Set Direction to RTL for Arabic | Set the page's `dir` to `rtl` for Arabic |
| Show only the channels you use, as Social Icons | Pass `socials` for the channels the user gave (the links go nowhere until the user gives addresses: section 3) |
| Don't add a column the layout doesn't have | Switch to a wider layout (section 5) |
| Don't mirror a layout by hand or rotate its icons | Do not flip with a transform or by hand; the block already mirrors from the page `dir` |
| Don't draw platform marks | Use the `social-icons` atom through `socials` |
