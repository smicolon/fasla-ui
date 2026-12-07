# Careers family guide

---

## 1. What the family is for

Careers is the block family for **the page where a company lists its open roles**: a list of positions, one featured role and the benefits.

- The block exists because candidates decide in moments whether a company is worth applying to, and a careers page that buries the open roles, the place and the pay gives them no reason to read on.
- **These blocks show the roles you pass.** Every role, department, location, pay figure, date, benefit and count is typed text; **no default role has an address, so by default every Apply, View role and Learn more is a button that does nothing** until you pass an `href` or a handler (section 3).
- **When the page really has no role open, say so with a short message and a way to be told when one opens** (an e-mail sign-up, and other ways to apply) and **do not ship an empty list**. This is a recommendation, not a ban on sample vacancies: with no roles from the user, sample roles are allowed (below).

**Allowed against forbidden here (rules 5, 16, 23, 24 and 25).**

**Ask the user for the real data (rule 28).** For Careers the agent needs: the roles (title, department, location, work type, pay, posted and closing dates), the benefits, the equal-opportunity text and the hiring steps if the page shows them, the application address of each role (`href`), the company name and the contact address. In an interactive session ask at the start, in one short list for the chosen Type; otherwise put the questions in the closing message. Build with sample data meanwhile; what the user gives replaces the sample.

**Numbers typed over data** (the code never computes them; the agent checks each agreement by script and lists the result, rule 16):

- **Posted times typed as text** ("Posted 2 days ago", "Posted 3 days ago", "Posted 1 week ago", `posted: "12 August 2026"`, `closing: "5 September 2026"`): never computed; the order of the cards is the order you pass.
- **Facts typed inside text**: a head count, a duration or a year written into a sentence (section 1: allowed as tracked sample, checked against the rest of the page).

---

## 2. Choosing a Type

Start from **what the user has**: roles to list (how many, with filters or not), one role to feature or a benefits page.

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

**The counts the design supports:** 2 to 6 roles per layout, as drawn: Featured Role Spotlight draws 2 and Open Roles Hairline List 6, "as built, no more". **Match the count to the roles you show** (change "6 open roles" to your number).

How to read the table:

- **When to use** comes from the Type's description in the registry, its group in blocks.ts and the design's Do's and don'ts.
- **Key constraint** is from the Type file and the code.
- **Alternative** is the nearest Type for the same content.
- **Items (Figma ships)** are counted in the code; English and Arabic are equal.
- **Structure**: see section 5.

These are selection guidance. If your content needs something else, choose by the constraints and say why in your closing message.

| Type | When to use (group) | Key constraint | Alternative | Photos | Items (Figma ships) | Data beyond the content | Structure |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Open Roles — Hairline List `careers-open-roles-hairline-list` | A list of roles under a row of team chips with a View role button on each (lists) | Chips are the distinct departments plus All; the default filter is "all"; a role with no `department` gets no chip; View role does nothing without `href` or `onRoleSelect`; `total` is typed; names Fasla (replace) and "every application gets a human reply" (allowed sample). |  | none | 6 roles, 5 team chips and All | the user's roles with `department`, a destination per role | list (roles, chips), interactive (filter) |
| Featured Role Spotlight `careers-featured-role-spotlight` | One role in four fact tiles beside a photo, with Share and a few other roles (highlights) | **One featured role** (a 4-tuple of labels) and a list of other roles; Share uses the device's share sheet or the clipboard and "Link copied" never clears; the pay tile holds 14 characters on Desktop. |  | `photo`, optional (480 × 520 stated) | 1 featured, 2 others | the featured role, the others, `shareUrl` | fixed (1 featured, 4 tiles), list (others) |
| Perks & Benefits `careers-perks-benefits` | Benefit tiles beside a photo with a note and a See open roles button (highlights) | The default benefits are sample content (section 1), but "no approval needed" and "we actually enforce" claim behaviour the code lacks and are replaced; the icon follows the perk's `id`; See open roles needs `seeRolesHref` or `onSeeRoles`; names Fasla. |  | `photo`, optional (460 × 432 on Desktop) | 6 perks | the user's real benefits (sample ones are allowed, tracked) | list (perks) |

---

## 3. Composition rules

What the design says, translated for code:

- **Match the count to the roles you show**, **say so when no role is open**, **do not ship an empty list**, and **keep role titles to 27 characters** so the New badge stays inside its row. **Write pay as a short range** that stays on one line.
- **Do not leave the sample counts** ("6 open roles", "Showing 6 of 10 vacancies"), **do not resize a desktop layout by hand** (the block follows its own width, section 6) and **do not detach the component** (after `add` the file is the user's, rule 1).
- **The shared item.** Every Careers Type imports the shared item `careers` (`careers/careers.tsx`, which the install brings): `CareersSection`, `CareersHeader`, `CareersRoleAction` (a link when the role has an `href`, else a button), `CareersRoleMeta`, `CareersNewBadge`, `Figures` (wraps each figure in `<bdi dir="ltr">`), `CareersRule`, the filter helpers `filterRoles`, `distinctValues` and `arabicCount`, and `useControllableValue`. It needs the atoms `badge` and `button`. **No Type needs the inverse tokens.**

| Fixed part | Where | What the agent does |
| --- | --- | --- |
| **A role action that does nothing without an address or a handler**: View role, Apply, See open roles | every Type | Ask the user for each role's application address and pass it as the role's `href` (a link), or wire `onRoleSelect`; for See open roles pass `seeRolesHref`. With none, place the Type as it is and **say clearly in your closing message that the Apply buttons are not wired**, naming each (rule 22); never write a handler that only pretends. |

Not present in any Careers Type (checked): a logo, a year written in code, a map, a timer, an image address in the default copy, a certification claim.

---

## 4. Content limits

The limits are in [../limits/careers.json](../limits/careers.json) and in each Type file's Limits table. Do not copy them here.

- **Slots with limits:** eyebrow, heading, supporting paragraph, role title, role summary, meta item, pay, button label, badge label, chip label, benefit title and description, role description paragraph, role bullet and the number of roles (the design's benefit row and description row each hold two ranges, so each is two limits). The design says they are "comfortable ranges measured from the built layouts, not hard caps".
- **Joined by name.** Figma names the slot, not the prop. The guide applies each limit by the code's slot name (`roles[].title`, `others[].title` to Role title; `apply`, `viewRole`, `share` and the other button props to Button label) and, where Figma names no slot, by the nearest limit (`teamLine`, `factLabels`).
- **The pay ceiling is two numbers**: 32 characters (38 in Arabic), and 14 (19) in the Featured Role Spotlight's tile on Desktop; the Type file of `careers-featured-role-spotlight` shows the second.
- **Arabic differs from English** in most rows: the eyebrow 10–20 characters (13–20), the heading 15–33 (10–29), the supporting paragraph 8–27 words · 50–149 (12–38 · 63–186), the role summary 10–24 · 60–159 (13–24 · 84–149), the meta item 1–9 words · 3–35 (1–5 · 5–28), the pay up to 38 (32), the button label 1–4 words · 3–25 (1–5 · 4–24), the badge 4–13 (3–16), the chip 6–19 (6–15), the benefit title 3–7 words · 16–33 (2–5 · 13–29), the benefit description 10–22 · 50–102 (10–20 · 65–98) and the role paragraph and bullet (22–44 · 139–254, 6–19 · 42–117; English 24–58 · 150–304, 9–23 · 56–122). Use the limit of the page's language (rule 17).
- **No limit:** the filter and column labels, the perks' notes, the share and save labels, the facts' values and every accessible label. List them as "no limit" in the table of counts (rule 17).

---

## 5. Item counts

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

| Type | The list | Figma ships | What the code does | Class |
| --- | --- | --- | --- | --- |
| `careers-open-roles-hairline-list` | `roles`, the chips | 6, 5 + All | every role; a chip per distinct department; a filter that matches none shows the empty line | list |
| `careers-featured-role-spotlight` | the featured role, `others` | 1, 2 | one role in four tiles; every other role | fixed (1 featured), list |
| `careers-perks-benefits` | `perks` | 6 | every perk in two columns | list |

**What to do when a count is outside the documented range:**

- **A fixed Type**: warn, suggest a Type that fits (section 2's alternatives), and edit only if the user insists. **Never pass more entries than the Type reads** (the tuples of section 3).

**Interactive behaviour** (state and handlers, and what each Type does with none):

| Types | State and handlers | What the Type does with no handler | What the agent does |
| --- | --- | --- | --- |
| `careers-open-roles-hairline-list` | the filter (`filter`, `defaultFilter`, `onFilterChange`); `total`; `onRoleSelect` | The chips filter the roles you pass by themselves; View role does nothing without `href` or `onRoleSelect` | Pass `href` per role only when the user gave the addresses; wire `onFilterChange` only if the page keeps the filter. |

---

## 6. Responsive notes

- **Motion.** The entrance animations and the accordion and table row expansions use the Web Animations API or the atoms and respect reduced motion; nothing loops or autoplays. Check with the system setting on.

---

## 7. "How to use it", translated for code

Figma's six steps, and what the agent does:

| Figma step | For code |
| --- | --- |
| Drag it onto your page | Run the install command of the Type (`npx @smicolon/fasla-ui@latest add <registry-name>`); it brings the shared `careers` item and the atoms |
| Pick your layout | Choose the Type by what the user has (section 2) |
| Set the screen size and direction | Nothing to set for the size (section 6); page `dir="rtl"` for Arabic and `locale="ar"` |
| Rewrite the copy | Pass the user's roles and text; keep to the limits of section 4 for the page's language, especially role titles |
| Add or remove roles | Add or remove entries within the counts of section 5 |
| Replace the photographs | Pass `photo` in the Types that have one: `careers-featured-role-spotlight` and `careers-perks-benefits` (rules 3, 14 and 15) |

Figma's Do's and don'ts, and what they mean in code:

| Figma rule | For code |
| --- | --- |
| Keep role titles to 27 characters | Count each title with the script (rule 17) |
| Write pay as a short range | Keep pay to one line (section 4) |
| Match the count to the roles you show | Edit the typed count text (section 1) |
| Pick a ready breakpoint and direction | Do not scale or transform the block |
| Keep the block an instance | After `add` the file is the user's (rule 1) |
| Don't write a long title | Keep to the title limit |
| Don't type the full pay figure | Write "$110K – $140K", not "$120,000.00 per year" |
| Don't leave the sample counts | Section 1 |
| Don't ship an empty list | Say that no role is open, with a way to be told when one opens |
| Don't resize a desktop layout by hand | Use the Type's own breakpoints |
| Don't detach the component | After `add` the file is the user's (rule 1) |
