# Team family guide

---

## 1. What the family is for

Team introduces **the people behind a product**: who they are, what they do and where they are based, from a short row of leaders to a wall of portraits.

- The block exists because visitors judge a company by the people behind it, and a team page of identical photos and names tells them nothing about who does what.
- **These blocks show the people you pass.** No Type counts, fetches or checks anyone: every name, role, bio, quote, location, year and headcount is typed text.

**Allowed against forbidden here (rules 4, 5, 16, 23, 24 and 25).**

Write for these places: the user's own people, or fictional ones with stock portraits, with a short sample biography or quote if the layout shows one, tracked; headcounts and the hiring count agree with the list.

**Ask the user for the real data (rule 28).** For Team the agent needs: each person's name, role, location and photo, the biographies if the layout shows them, the roles open and their addresses, each person's LinkedIn and mail address, and the company name. In an interactive session ask at the start, in one short list for the chosen Type; otherwise put the questions in the closing message. Build with sample data meanwhile; what the user gives replaces the sample.

**Numbers typed over data** (the code never computes them; the agent checks each agreement by script and lists the result, rule 16):

- **Computed from the data (these follow the list):** the row numbers of the carousel's dots and arrows, the department filter's visible cards, and the stagger of the portrait wall.

---

## 2. Choosing a Type

Start from **how many people the user has** (section 5): each layout is built for a count, and the design says **"use the number of people each layout was built for"**.

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

How to read the table:

- **When to use** comes from the Type's description in the registry, its group in blocks.ts and the design's Do's and don'ts.
- **Key constraint** is from the Type file and the code.
- **Alternative** is the nearest Type for the same count.
- **Photos**: one optional `photo` object on each person (a muted initials tile or the avatar's fallback without one). Stock portraits of people are allowed (rules 3, 14 and 15, no initials needed). Text over a photo is checked as rule 21 says.
- **Items (Figma ships)** are counted in the code; English and Arabic are equal.
- **Structure**: see section 5.

These are selection guidance. If your content needs something else, choose by the constraints and say why in your closing message.

| Type | When to use (group) | Key constraint | Alternative | Photos | Items (Figma ships) | Data beyond the content | Structure |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Leadership Grid `team-leadership-grid` | A short row of leaders with a bio and a Read full bio button (grids-and-walls) | `id` on each leader; the button does nothing without `onReadBio` or an `href`; the default bios carry years and a previous employer (allowed as tracked sample); names Fasla (replace). |  | `people[].photo`, optional (300px high tile) | 3 leaders | bios, an address per leader or `onReadBio` | list (people) |
| Portrait Wall `team-portrait-wall` | A wall of every portrait with name and role (grids-and-walls) | No description slot; the default heading says "Nineteen" over twelve people; hover dims the others. |  | `people[].photo`, optional (4:5 tiles) | 12 | the heading to match the count | list (people) |

---

## 3. Composition rules

What the design says, translated for code:

- **Use the number of people each layout was built for**, and **set Direction for Arabic** (the layout mirrors, the order of people reverses, **the photos are not mirrored**).
- **Do not stretch a Desktop variant to phone width** (the block follows its own width, section 6), **do not loop, autoplay or pin**, and **give every icon-only button an accessible name** (the social buttons and the carousel arrows).
- **The shared item.** Every Team Type imports the shared item `team` (`team/team.tsx`, which the install brings): `TeamSection`, `TeamHeader`, `TeamPortrait` (the photo or the initials tile), `TeamFigures` (wraps each digit run in a `<bdi dir="ltr">`), `Reveal` and the helpers. It needs no atom of its own; the Types in this folder add `button` as their Type file lists, and none needs the inverse tokens (`theme-inverse`).
- **Photo rules.** Every portrait you add is a photo: get it as rules 3 and 14 say (stock photos of people are allowed, tracked, no initials needed), credit it as rule 15 says, and check text over it as rule 21 says. The Type files give each tile's size where the code states one.

| Fixed part | Where | What the agent does |
| --- | --- | --- |
| **Portrait Wall is documented for 12 people, the code draws 3 to 12** | `team-portrait-wall` | Any count from 3 to 12 is drawn. With 6 people the wall is one row of 6 on desktop, 4 plus 2 at tablet width (the second row half empty) and 2 by 3 on a phone: look at the tablet width before you keep it, or add people up to the layout's count. |
| **Initials when there is no photo** | every Type that shows a portrait | The tile shows two Latin initials (the first letter for an Arabic name) on a `muted` box. On an Arabic page pass a stock portrait for every person (rule 14). |

Not present in any Team Type (checked): a logo, an e-mail address, a phone number, a social profile address, a year written in code, a timer, an image address in the default copy.

---

## 4. Content limits

The limits are in [../limits/team.json](../limits/team.json) and in each Type file's Limits table. Do not copy them here, **except the two that the Type files cannot show**:

- **Arabic differs from English** in the role (up to 5 words and 38 characters against 2 to 5 words and 36) and the eyebrow and heading minimums (the Arabic gives ceilings only); the other figures are the same. The figures apply to both languages because the Arabic copies were measured and came within them. The English role narrows to 26 characters in Portrait Wall; the Arabic limit gives no figure per layout, so the Arabic role in Portrait Wall keeps 38. Use the limit of the page's language (rule 17).
- **No limit:** the roles of a role listing beyond the title and details, the facts' labels, the discipline badge, `aria` labels and every text the design does not name. List them as "no limit" in the table of counts (rule 17).

---

## 5. Item counts

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

| Type | The list | Figma ships | What the code does | Class |
| --- | --- | --- | --- | --- |
| `team-leadership-grid` | `people` | 3 | every person in 1, 2 or 3 columns | list |
| `team-portrait-wall` | `people` | 12 | every person in 2, 4 or 6 columns | list |

**What to do when a count is outside the documented range:**

- **A list Type**: add or remove people in the same pattern, then check right-to-left, a phone width and dark mode, and say the file now differs from the original (rule 6); **match any typed headcount to the people you show** (section 1).

**Interactive behaviour** (state and handlers, and what each Type does with none):

| Types | State and handlers | What the Type does with no handler | What the agent does |
| --- | --- | --- | --- |
| `team-leadership-grid` | `onReadBio(id)` | Read full bio does nothing without it or an `href` | Wire it, pass `href`, or say it is unwired. |

---

## 6. Responsive notes

- **Motion.** One-time entrance reveals and hover, focus or click responses, as the design says; with reduced motion, no `IntersectionObserver` or no `matchMedia` the reveal does not run and nothing is hidden. Check with the system setting on.

---

## 7. "How to use it", translated for code

Figma's six steps, and what the agent does:

| Figma step | For code |
| --- | --- |
| Pick a layout | Run the install command of the Type (`npx @smicolon/fasla-ui@latest add <registry-name>`); choose it by the number of people (section 2) |
| Match the screen | Nothing to set: the block follows its own width (section 6) |
| Fill the content | Pass your own eyebrow, heading, intro, names and roles; keep to the limits of section 4 and to the number of people the layout was built for |
| Place the photos | Pass `photo` on each person |
| Add the motion | Nothing to add: the entrance reveal is in the block |
| Switch to Arabic | Page `dir="rtl"` and `locale="ar"`; never mirror the photos |

Figma's Do's and don'ts, and what they mean in code:

| Figma rule | For code |
| --- | --- |
| Use the number of people each layout was built for | Section 5 |
| Set Direction to RTL for Arabic | Page `dir="rtl"` and `locale="ar"` |
| Match Breakpoint to the frame width | Nothing to set in code |
| Keep the motion to the layout's card | Do not add motion |
| Give every icon-only button an accessible name | The social buttons and the carousel arrows keep their labels (`labels`) |
| Don't mirror the photos in RTL | Do not flip a photo |
| Don't stretch a Desktop variant to phone width | Do not scale or transform the block |
| Don't loop, autoplay or pin | No Type does; do not add it |
| Don't ship an icon button whose meaning rests on the glyph alone | Keep the labels |
