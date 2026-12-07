# Error State family guide

---

## 1. What the family is for

Error State is a utility block family that **replaces a browser's default failure page** with one that says what went wrong and offers a way out: a URL that no longer resolves or a search that found nothing.

- The block exists because a dead link only costs the visit when the page behind it explains nothing and offers nowhere to go.
- **Choose the Type by the error you are handling, not by the look.**

**Allowed against forbidden here (rules 5, 16, 23 and 24).**

**Numbers typed over data** (a count, a total or a year written next to the data it summarises) are never computed by the code: check by script that each agrees with the data, and list the result (rule 16).

---

## 2. Choosing a Type

Start from **the error you are handling** (a page that does not exist), then from **what the page should offer** (a search box, links, the support team, a plain message).

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

**The counts the design supports:** an error code of three characters; one primary way out and at most one quieter action (the action buttons repeat "1 to 2 times"); no stack of three actions.

How to read the table:

- **When to use** comes from the Type's description in the registry, its group in blocks.ts and the Do's and don'ts.
- **Key constraint** is from the Type file and the code.
- **Alternative** is the nearest Type for the same error.
- **Items (Figma ships)**: counted in the code; English and Arabic are equal.
- **Data beyond the content**: what the user must supply besides the text. With no data from the user it is sample content (rules 13 and 16).
- **Structure**: see section 5.

These are selection guidance. If your content needs something else, choose by the constraints and say why in your closing message.

| Type | When to use (group) | Key constraint | Alternative | Photos | Items (Figma ships) | Data beyond the content | Structure |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Centered Minimal `error-state-centered-minimal` | The plainest 404: a badge, a code, a heading, a line and two buttons (not-found) | Both actions are links; a hash `#support` default for the second. | `error-state-light-editorial` | none | 2 buttons | the two addresses | fixed (2 buttons) |
| Search Recovery `error-state-search-recovery` | A 404 with a search field and quick links (not-found) | **With no `onSearch` the form submits natively**: a GET to the current page with `?q=`; nothing filters; names Fasla. |  | none | 3 links | `onSearch` or the search address; the links | list (links), interactive (search) |
| Light Editorial `error-state-light-editorial` | A quiet 404 with a list of links (not-found) | No handler, no button; the links hide only with an explicit `[]`. | `error-state-centered-minimal` | none | 5 links | links | list (links) |
| Layered Badge Centered `error-state-layered-badge-centered` | A centred 404 with a layered badge, a retry and a support note (not-found) | **Retry reloads the page with no handler**; the note promises a reply "within an hour"; names Fasla; the badge is drawn by CSS. |  | none | 1 retry, 1 link, 1 note | a retry handler; the support wording | fixed |

---

## 3. Composition rules

What the design says, translated for code:

- **Name the state in the heading**, not the error code. **Give exactly one primary way out**: one solid button and at most one quieter action beside it. **Do not stack three actions**: demote the third to a link.
- **Keep the error code to three characters** and never put a sentence where the code goes.
- **Match the layout to the error** (section 1).
- **Do not blame the visitor**: "this page has moved" is a fact, "you typed the wrong address" is a guess.
- **Re-check what you emptied at the phone width**: if you blank the code or drop the second button, the vertical rhythm is tightest on a phone.
- **Do not resize the block by hand** and do not scale it into another frame: the responsive classes do it.

| Fixed part | Where | What the agent does |
| --- | --- | --- |
| **A hash default address** (`#support`) on the second button | `error-state-centered-minimal` | Ask the user for the support address and pass it. Until you have them, the control stays as the Type draws it, goes nowhere, and is listed in the closing message as not wired (rule 22). Never write a `#` yourself. |
| **A form with no handler shows a failure, not a success**: the search of `error-state-search-recovery` submits a GET to the current page | `error-state-search-recovery` | Wire the handler to the user's own backend. With none, place the Type as it is, **say clearly in your closing message that the form is not wired**, and **never write a handler that only pretends to succeed** (rule 22). Choose a Type without a form when the user has no backend. |

Not present in any Error State Type (checked): a logo, a year written in code, a timer other than the countdown's interval and the copied tooltip's 1.5 s, a router import.

---

## 4. Content limits

The limits are in [../limits/error-state.json](../limits/error-state.json) and in each Type file's Limits table. Do not copy them here.

- **Slots with a limit:** eyebrow or status pill, error code, heading, body, button label, row or card title, row or card description and input placeholder (eight rows, each a ceiling in characters with a ceiling in words beside it; the error code is three characters). The design calls them "Fasla's house limits, not a hard constraint": the block renders more text and only gets taller.
- **Arabic differs from English:** the eyebrow up to 5 words and 29 characters (4 and 26), the heading 60 characters (58), the body 28 words and 150 characters (32 and 170), the button label 5 words (3), the row title 5 words and 33 characters (4 and 32), the row description 19 words and 100 characters (16 and 110) and the placeholder 4 words and 28 characters (3 and 25). Use the limit of the page's language (rule 17).
- **No limit:** the text of a notice or note (a footnote, a support note, a team note), a code label, suggestion chips, every accessible label and the success and error texts of a form. List them as "no limit" in the table of counts (rule 17).

---

## 5. Item counts

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

| Type | The list | Figma ships | What the code does | Class |
| --- | --- | --- | --- | --- |
| `error-state-search-recovery` | `links` | 3 | every link passed; hidden with an empty list | list |
| `error-state-light-editorial` | `links` | 5 | every link; hidden only with `[]` | list |
| every Type | one or two buttons | 1 to 2 | the design's "one to two" | fixed |

**What to do when a count is outside the documented range:**

- **A list** (links): add or remove entries in the same pattern, then check right-to-left, a phone width and dark mode, and say the file now differs from the original (rule 6). Keep **one primary way out and at most one quieter action** (the design's own rule); more links are links, not buttons.
- **A fixed Type**: warn, suggest a Type that fits, and edit only if the user insists.

**Interactive behaviour** (state and handlers, and what each Type does with none):

| Types | State and handlers | What the Type does with no handler | What the agent does |
| --- | --- | --- | --- |
| `error-state-search-recovery` | uncontrolled; `onSearch`, `name`, `defaultQuery`, `autoFocus` | **The form submits a GET to the current page** (`?q=`) | Wire `onSearch`, or point the form at the real search, only when the project has one; otherwise leave the form as it is and say so (rule 22). |
| every other Type | none | Links work when an address is set | Pass real links only when the user gave the addresses; otherwise leave the links as the block draws them and say so (rule 22). |

---

## 7. "How to use it", translated for code

Figma's seven steps, and what the agent does:

| Figma step | For code |
| --- | --- |
| Place the block | Run the install command of the Type (`npx @smicolon/fasla-ui@latest add <registry-name>`); it brings the atoms |
| Pick the layout | Choose the Type by the error you are handling (sections 1 and 2) |
| Match the frame | Nothing to set: the block follows the window (the Breakpoints part of the Type file); never set a width by hand |
| Set the reading direction | Page `dir="rtl"` for Arabic, pass `locale="ar"`; codes, addresses and numerals stay left to right |
| Write the copy | Pass your own heading, description and button labels; keep to the limits of section 4 (the block renders more, it gets taller) |
| Swap the icon and imagery | Pass `icon` (or `null`), or your photos in `image`, `photos`; the frame keeps its ratio and radius |
| Re-check what you emptied | If you blank the code or drop the second button, look at the block again at the phone width |

Figma's Do's and don'ts, and what they mean in code:

| Figma rule | For code |
| --- | --- |
| Name the state in the heading | The `heading` says what happened, not the code |
| Give exactly one primary way out | One `primaryAction`, at most one `secondaryAction` |
| Match the layout to the error | Sections 1 and 2 |
| Keep the error code to three characters | `code` of three characters |
| Change Breakpoint and Direction, not the frame | Do not scale or transform the block; the responsive classes and the page's `dir` do it |
| Don't blame the visitor | Write "this page has moved", not "you typed the wrong address" |
| Don't stack three or more actions | Demote the third to a link |
| Don't put a sentence where the code goes | `code` is the three-character status only |
| Don't resize the block by hand | Do not set a width or scale |
