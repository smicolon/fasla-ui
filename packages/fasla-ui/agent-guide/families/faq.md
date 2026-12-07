# FAQ family guide

---

## 1. What the family is for

FAQ is the block family for **a short set of questions and answers late on a page, where a visitor's remaining doubts would otherwise go unanswered**.

- Every layout is laid out for desktop, tablet and phone, in English and Arabic: 5 × 3 × 2 = 30 variants, 15 of them English.
- Every layout holds 2 to 7 questions. Some layouts do not (section 5).
- The reason it exists: visitors arrive with a few blocking questions (what the product includes, how it is supported, what happens next) and "will leave the page rather than open a support ticket".

**Use FAQ when** the page needs to answer the objections that stop a visit becoming a purchase or a sign-up, and the answers are short. **Do not use FAQ when** the aim is to explain the product (that is the Features block's job) or to list prices (use Pricing).

FAQ Types fall into groups: **lists** (one column of questions, in different styles), **layouts** (the questions arranged in columns, groups, a split or a photo) and **support** (the questions plus a way to reach a person). [blocks.ts, `FAQ_TYPES`]

---

## 2. Choosing a Type

Start from **how many questions the user has and whether they fall into topics**, then from the page's mood.

How to read the table:

- **When to use** comes from the Type's header comment in code plus its group from blocks.ts. The sample copy (claims about the product itself, which the agent cannot know) is demo copy and is always replaced (rule 13).
- **Key constraint** is from the Type file and the code.
- **Alternative** is the nearest Type with a similar structure.
- **Questions (Figma ships)**: what the default copy contains, counted in the code (English and Arabic are equal). "Per topic" means each group holds its own list.
- **Data beyond the questions**: slots a user has to fill that are not question and answer text: links, people, figures, contact details, a form handler. With no data from the user, they get sample content under rules 13 and 16.

These are selection guidance. If your content needs something else, choose by the constraints and say why in your closing message.

| Type | When to use (group) | Key constraint | Alternative | Media | Questions (Figma ships) | Data beyond the questions | Structure |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Classic Centered `faq-classic-centered` | The plain default: a centred header over one column (lists) | None beyond the limits; first question open by default |  | no | 6 | none | list |
| Split Sticky `faq-split-sticky` | Intro and a contact button at the start, staying in view while the questions scroll (layouts) | A contact button: `cta` (its label), with `ctaHref` or `onCtaClick`; the code draws it only when the label is not empty, but the Type file does not say so, so write a label (rule 13); the intro stays fixed on Desktop only | `faq-classic-centered` when there is no contact action | no | 6 | contact button `cta`, `ctaHref` ★ | list |
| Grouped Sections `faq-grouped-sections` | Questions in labelled groups, label at the start (layouts) | Groups of items; the first item of the first group opens by default (`defaultValue = ["0-0"]`, group-item) |  | no | 3 groups: 4 + 4 + 2 | none | grouped |
| Newsletter Close `faq-newsletter-close` | The questions, then a sign-up for the release note (support) | A real form: validates the address itself and shows a success and an error line; **without `onSubmit` it still shows the success line and sends nothing**, so pass a handler |  | no | 7 | form handler `onSubmit`; form texts ★ | list |
| Media Split `faq-media-split` | A photo with a caption chip beside the heading and questions (layouts) | **No photo comes with the block**: without `image` the frame is a muted placeholder; the caption chip is hidden when empty; the photo is never mirrored | `faq-classic-centered` when there is no photo | yes: 1 photo | 5 | photo `image` (`src`, `alt`) ★ | list |

★ marks data that is not a question or an answer. The "Questions (Figma ships)" numbers were counted from each Type's `COPY` in the code.

---

## 3. Composition rules

What the design says:

- **Place FAQ late on the page**, "after pricing, before the footer, where doubt actually surfaces".
- **One FAQ block per page.** "Two lists of questions read as an unfinished page."
- **Questions come from the user's real support inbox, not from imagination.** The agent has no such inbox: it writes sample questions (rule 16) and tells the user to replace them.
- **Do not use FAQ to explain the product, or to list pricing tiers.**
- **Do not pass more than ten questions in a plain list.** Move to a layout that groups the questions. See section 5 for which Types the guide counts as such.
- **Do not detach the component.** In code: prefer props.

What the FAQ is made of, from the Composition manifest, translated for code:

| Figma component | In code | Source |
| --- | --- | --- |
| Heading Font, Body Font, Icon Size | inside the accordion atom: nothing to install separately |  |

---

## 4. Content limits

The limits are **not copied here**. They are in [../limits/faq.json](../limits/faq.json), and each Type file joins them to its own slots.

- The design's limits are **ranges, not ceilings**: "comfortable ranges measured from the built variants, not hard caps". Each has a lower and an upper end in characters, and a words range.
- **The Arabic limits differ.** The Arabic design has its own table. The Arabic eyebrow is 4 to 28 characters (English 2 to 24), the heading 10 to 52 (12 to 56), the intro 50 to 170 (60 to 190) and the answer 60 to 280 (60 to 260); the question is 12 to 70 (15 to 70); the count of questions is the same. Use the limit of the page's language.
- The limits are per family, not per Type.
- Six slots have limits: eyebrow, heading, intro sentence, question, answer and number of questions.

---

## 5. Item counts

**The count the design supports is 2 to 7 questions, and it applies to each list on its own** (each plain list, and each group), not to the total. Grouped Sections draws its three groups with 4, 4 and 2 questions.

**What the code does** (a count of what each Type's default copy ships, and what the code does with another count):

| Type | The list | Figma ships | What the code does | Class |
| --- | --- | --- | --- | --- |
| `faq-classic-centered` | `items` | 6 | renders every item passed in one column; empty list shows `empty` | list |
| `faq-split-sticky` | `items` | 6 | the same; the intro stays in view while the list scrolls; the contact button is drawn only when `cta` has a label | list |
| `faq-grouped-sections` | `groups[].items` | 4 + 4 + 2 | renders every group and every item; the label sits at the start | grouped |
| `faq-newsletter-close` | `items` | 7 | the same as Classic Centered; the form is separate | list |
| `faq-media-split` | `items` | 5 | the same, beside the photo | list |

**What to do when the count is off**:

Which Type to propose when the list is short or long is the agent's choice from the code: say why in your closing message.

---

## 6. Responsive notes

- **Check the Tailwind `screens` setting in your project.** The source comments say `md:` is Figma's Tablet (768) and `lg:` is Figma's Desktop (1440), but the widths are the project's: Tailwind's defaults are md 768px and lg 1024px, and a project may change them. **The guide does not assume 1024 or 1440**. Before testing a layout, read the project's Tailwind configuration (the `screens` key in `tailwind.config`, or the `--breakpoint-*` variables in the CSS on Tailwind 4) and test at its widths.
- **Installing a Fasla block does not set or edit `screens`.** This is why the line above matters: the block's layout changes at whatever the project defines, which is Tailwind's default unless the user set it.
- Mobile first: the base classes are Figma's Mobile (360). [code header comments]
- Do not resize a Desktop block into a phone frame by hand: "Use one of the ready breakpoints instead of resizing a desktop block down by hand". In code, the block reflows with the window, so nothing needs scaling.

---

## 7. "How to use it", translated for code

The Figma steps are for a designer in a design file. For an agent in code:

| Figma step | In the user's project | Source |
| --- | --- | --- |
| 1. Drag it onto your page | Run the install command in the Type file: `npx @smicolon/fasla-ui@latest add <registry-name>` | Type file |
| 2. Set the screen size (Breakpoint) | There is no property. The **block follows the window's width** (section 6). Test by changing the window's width | Type file Breakpoints |
| 3. Replace the text | Pass the user's text through the component's props: `heading`, `description`, `items` (each a `question` and an `answer`), and the Type's own slots. **Never leave a text slot unfilled** (rule 13): the default copy is about Fasla | Type file slots |
| 4. Add or remove questions | Add or remove entries in `items` (or in a topic's, group's or category's `items`), within 2 to 7 per list; section 5 says what each Type does | ; section 5 |
| Check your copy against Content limits | Check each text against `limits/faq.json` for the page's language (section 4); then check right-to-left, a phone width and dark mode (rule 10) |  |

The Do's and don'ts, translated:

| Figma rule | For code |
| --- | --- |
| Place FAQ late on the page | Section 3 |
| Answer the questions people really ask | The agent writes sample questions (rule 16) and asks the user for the real ones |
| Keep one FAQ block per page | Section 3 |
| Leave the first question open | `defaultValue` (section 3) |
| Use one of the ready breakpoints | Nothing to switch; the window decides |
| Don't use FAQ to explain your product | Section 3 |
| Don't list pricing tiers here | Section 3 |
| Don't pass ten questions in a plain list | Section 5 |
| Don't write questions longer than two lines | Check each question against the limit (rule 17) |
| Don't detach the component | Prefer props. Edit the source only when props are not enough, and say so in your closing message (rule 1) |
