# How it Works family guide

---

## 1. What the family is for

How it Works is a marketing block family that **shows the steps of a process in order**, so a visitor can see what happens after they commit.

- The block exists because someone deciding whether to try you wants to know what happens next, and a promise that it is easy does not show them.
- **Use one How it Works block per page**, after the offer and before the final call to action. **Do not use it to list features** (that is the Features block).

**Allowed against forbidden here (rules 5, 16, 23, 24 and 27).**

Write for these places: the user's own steps and durations when given, otherwise sample ones in neutral words, **a neutral label that claims no behaviour or time ("Step one", "Review")** where the default claims behaviour, and sample strings for a Type that draws an app mock-up (section 3). Every duration, step marker and mock-up string is tracked (`SAMPLE:` comment, listed in the closing message). **Ask the user for the real data** (rule 28) and name what you need: the steps and their order, how long each takes, which step is current or done, the destination of each button, and, for a drawn app scene, the names, files and figures it should show. Build with sample values meanwhile; what the user gives replaces them.

**Numbers typed over data** (a count, a total or a year written next to the data it summarises) are never computed by the code: check by script that each agrees with the data, and list the result (rule 16).

---

## 2. Choosing a Type

Start from **the number of steps the user has** (section 5), then from whether the page needs a drawn app scene (filled with sample strings, section 3) or photos for a photo layout.

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

**The counts the design supports:** 2 to 6 steps, Center Spine Timeline's code says two to six work, and the other three layouts are drawn for four; the layout sets the count; **do not delete or duplicate step cards to force a different count; switch layout instead.**

How to read the table:

- **When to use** comes from the Type's description in the registry, its group in blocks.ts and the design's Do's and don'ts.
- **Key constraint** is from the Type file and the code.
- **Alternative** is the nearest Type for the same count and kind of visual.
- **Photos**: a photo slot is optional and shows a plain `muted` box without one (rule 3); photos are matched to steps **by position**. Stock photos are allowed (rules 3, 14 and 15); text over a photo is checked as rule 21 says.
- **Items (Figma ships)** are counted in the code; English and Arabic are equal.
- **Structure**: see section 5.

These are selection guidance. If your content needs something else, choose by the constraints and say why in your closing message.

| Type | When to use (group) | Key constraint | Alternative | Photos | Items (Figma ships) | Data beyond the content | Structure |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Center Spine Timeline `how-it-works-center-spine-timeline` | A vertical spine with the weeks alternating left and right (timelines) | Week eyebrows are typed ("Week 1"); a photo box per week always draws. |  | `photos` by week, optional (muted box; the last photo repeats when fewer) | 4 | the weeks' labels and photos | list (steps) |
| Numbered Photo Steps `how-it-works-numbered-photo-steps` | Photo cards with a numbered badge (visual-steps) | Numerals computed (01, 02); grid of 1, 2 or 4 columns; no cap. | `how-it-works-overlay-numeral-cards` | `photos` by step, optional (288 × 320 on Desktop) | 4 | photos | list (steps) |
| Overlay Numeral Cards `how-it-works-overlay-numeral-cards` | Photo cards with a big numeral over a scrim (visual-steps) | Numerals computed; the scrim always draws; text over the photo (rule 21); no cap. | `how-it-works-numbered-photo-steps` | `photos` by card, optional (240 to 440px high) | 4 | photos | list (cards) |
| Photo Rail + Progress `how-it-works-photo-rail-progress` | A sliding rail of photo cards with arrows and a progress bar (interactive) | The `carousel` atom owns the scrolling; arrows and the progress bar draw (the bar is real, from the scroll). | `how-it-works-numbered-photo-steps` | `photos` by step, optional (380 × 264 on Desktop) | 4 | photos | list (steps), interactive (rail) |

---

## 3. Composition rules

What the design says, translated for code:

- **Place it after the offer, before the final call to action**, and **use one How it Works block per page.**
- **Write each step as one idea**: a short title and one or two sentences. Keep the title to two lines at most.
- **Pick the layout that matches your step count** instead of adding or deleting step cards, and **do not show more than six steps**: past six, group them into phases or split the block in two.
- **Use one of the ready breakpoints** instead of resizing a desktop block down by hand: the block follows its own width (the Breakpoints part of the Type file).
- **Do not leave the sample text in place** (rule 13) and **do not detach the component**: after `add` the file is the user's (rule 1).
- **The shared item.** Every How it Works Type imports the shared item `how-it-works` (`how-it-works/how-it-works.tsx`, which the install brings): `HowItWorksSection` (the query container, `p-8 md:p-16 lg:p-24`, a 1248px column), `HowItWorksHeader`, `HowItWorksEyebrow`, `HowItWorksImage` (returns nothing without a photo, so the Type's own muted box shows), `HowItWorksScrim`, `HowItWorksLtr`, `HowItWorksFigures` and the reveal helpers. The atoms it needs are in each Type file, and no Type in this folder needs the inverse tokens (`theme-inverse`).
- **Photo rules.** Every photo you add is matched to a step **by position**: get it as rules 3 and 14 say, credit it as rule 15 says, and check text over a photo as rule 21 says. No Type ships a photo or an image address.

| Fixed part | Where | What the agent does |
| --- | --- | --- |
| **Typed numbering and counts** | section 1's list of typed numbers | Edit the numbers and the counts in the text together with the entries. |
| **Photo frames that always render** | every photo Type | Fill each frame with a photo (rules 3, 14, 15) or accept the muted default look; the box also shows when `photos` is an empty list. |

Not present in any How it Works Type (checked): a logo, a `#` or other link, a year written in code, a timer that cycles content, autoplay, a `Fasla` name outside comments, a literal `<bdi>`.

---

## 4. Content limits

The limits are in [../limits/how-it-works.json](../limits/how-it-works.json) and in each Type file's Limits table. Do not copy them here.

- **Slots with a limit:** eyebrow, heading, intro, step title, step description (each a range in words and in characters) and the number of steps. The design says they are "comfortable ranges measured from the built layouts, not hard caps".
- **Joined by name.** Figma names the slot, not the prop. The guide applies each limit by the code's slot name (`description` and `intro` to Intro, `steps[].title`, `cards[].title` to Step title, and the matching body and description fields to Step description).

---

## 5. Item counts

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

| Type | The list | Figma ships | What the code does | Class |
| --- | --- | --- | --- | --- |
| `how-it-works-center-spine-timeline` | `steps` | 4 | every step; sides alternate; the photo repeats the last when fewer, extras dropped | list |
| `how-it-works-numbered-photo-steps` | `steps` | 4 | every step; the grid is 1, 2 or 4 columns; photos by position | list |
| `how-it-works-overlay-numeral-cards` | `cards` | 4 | every card; the grid is 1, 2 or 4 columns | list |
| `how-it-works-photo-rail-progress` | `steps` | 4 | every step in the rail; the bar and count follow the scroll | list |

**What to do when a count is outside the documented range:**

- **A list Type** (the `list` rows): add or remove entries in the same pattern, then check right-to-left, a phone width and dark mode, and say the file now differs from the original (rule 6); edit the typed count and the typed numbers with the entries (section 1).
- **A fixed Type** (the `fixed` rows): warn, suggest a Type that fits the count (section 2's alternatives), and edit only if the user insists. **Never pass more entries than the Type reads.**
- **Past six steps**: group them into phases or split the block in two (the design's own don't).

**Interactive behaviour** (state and handlers, and what each Type does with none):

| Types | State and handlers | What the Type does with no handler | What the agent does |
| --- | --- | --- | --- |
| `how-it-works-photo-rail-progress` | the `carousel` atom's index | The rail scrolls; the progress and count are real (from the scroll) | Nothing to wire |
| every other How it Works Type | none | Entrance motion only | Nothing to wire |

---

## 7. "How to use it", translated for code

Figma's five steps, and what the agent does:

| Figma step | For code |
| --- | --- |
| Drag it onto your page | Run the install command of the Type (`npx @smicolon/fasla-ui@latest add <registry-name>`); it brings the shared `how-it-works` item and the atoms |
| Pick your layout | Choose the Type by the number of steps (sections 2 and 5) |
| Set the screen size | Nothing to set: the block follows its own width (the Breakpoints part of the Type file) |
| Replace the text | Pass your own heading, intro and steps; keep to the limits of section 4 for the page's language |
| Match your step count | Switch Type for another count; never add or delete step cards by hand |

Figma's Do's and don'ts, and what they mean in code:

| Figma rule | For code |
| --- | --- |
| Place it after the offer, before the final call to action | Placement on the page |
| Write each step as one idea | Keep to the step title and description limits |
| Use one block per page | One How it Works Type per page |
| Pick the layout that matches your step count | Section 5 |
| Use one of the ready breakpoints | Do not scale or transform the block |
| Don't use it to list features | Use a Features Type |
| Don't show more than six steps | Group into phases or split the block |
| Don't write step titles longer than two lines | Keep to the title limit |
| Don't leave the sample text | Rule 13 |
| Don't detach the component | After `add` the file is the user's (rule 1) |
