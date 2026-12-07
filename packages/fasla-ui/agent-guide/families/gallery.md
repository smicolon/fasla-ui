# Gallery family guide

---

## 1. What the family is for

Gallery is a marketing block family that **shows a body of photographic work** (a shoot, a space, a team, a year) at a size where it can be judged.

- The block exists because visitors judge a body of work in seconds, and a page that reduces photographs to evenly sized thumbnails gives them nothing worth stopping for.
- **Do not use Gallery for product features**: use the Features family, where every image carries a label and a claim.
- **These blocks are walls, not players.** No Type plays a video, opens a dialog, autoplays or loads more by itself: they draw what you pass and call the handlers you give them (section 5).

**Default copy that claims something.** The sample copy is in English and Arabic and is replaced (rule 13). Read it as content the user must not inherit:

- **Behaviour the code does not have**: "Every project opens into its own gallery" (`gallery-filter-tabs-grid`; its cards are links only when you pass `href`).

**What the agent writes in these places.** Where the user gave no data: write modest sample captions, months and counts under rule 16, with fictional places and people (rule 20 for Arabic), tracked with `SAMPLE:` comments and listed in the closing message; **never** (rule 5) a claim of an award or a certification. A plain availability or uptime figure shown as a statistic would be tracked sample content, but no Gallery Type draws one. Keep every typed count consistent with the photos you placed. **Photos of people** (a team, a shoot, an avatar) may be free stock photos, tracked and credited (rules 14 and 15); no initials are needed. **A social feed's posts and handle** (`gallery-social-feed-strip`) are tracked sample content with a fictional handle and fictional people, and the closing message says they are sample data (rules 4 and 16).

---

## 2. Choosing a Type

Start from **how many photographs the user has and what each shows**: a grid of photographs, a grid with category tabs, or a social feed.

How to read the table:

- **When to use** comes from the Type's header comment in code and its group from blocks.ts.
- **Key constraint** is from the Type file and the code.
- **Alternative** is the nearest Type with a similar structure.
- **Photos**: the photo slot, how it is read (by item, or by position in `photos`), its default look and the frame sizes in the source. **Every photo slot is optional and shows a muted box when empty.** Where the Type file gives no size, check the photo by looking at the result in the block (rule 14).
- **Items (Figma ships)**: what the default copy contains, counted in the code (English and Arabic are equal).
- **Data beyond the photos**: what the user must supply besides the photos: captions, counts, links, a handler.
- **Structure**: see section 5.

These are selection guidance. If your content needs something else, choose by the constraints and say why in your closing message.

| Type | When to use (group) | Key constraint | Alternative | Photos | Items (Figma ships) | Data beyond the photos | Structure |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Culture Photo Grid `gallery-culture-photo-grid` | The plain default: a caption grid of photos with a title and a meta line (grids) | No links and no handlers; every card is a plain photo with its caption. |  | per-item `image` (`{src, alt}`), optional; frame `296/220`, `304/240` from Tablet, `395/288` from Desktop; muted box without it | 6 items | photos; captions | list (items) |
| Filter Tabs + Grid `gallery-filter-tabs-grid` | A grid with category tabs that filter it (grids) | Four tabs by default, two cards in each; **the All tab says "48 projects" over 8 cards**, also with your items, unless you pass `counts`; cards are links only with `href`; the default description says "Every project opens into its own gallery". |  | `photos[index]` (positional), optional; frame `296/220`, `308/200`, `294/224` | 8 items, 4 categories | photos; categories; a count; links | grouped (categories), list (items), interactive (filter) |
| Social Feed Strip `gallery-social-feed-strip` | A strip of social posts with a handle and a follow link (viewers) | Needs `theme-inverse`; **the Instagram mark is always drawn** (`platform` only changes its accessible name); **"Follow" links to `#follow` and cannot be hidden**; `photos[0]` is the avatar and `photos[i+1]` post tile i; tiles link to `post.href` or the follow link. | none | `photos`, optional; tile `91/100`, `93/96`, `195/196` | 6 posts, 1 avatar | an avatar and six photos; a handle and counts; real addresses | list (posts), fixed (avatar) |

---

## 3. Composition rules

What the design says, translated for code:

- **Crop to the frame and keep its aspect ratio; do not stretch a photograph and do not mix aspect ratios inside one grid.** In code every photo is an `<img>` with `object-cover` in a frame whose ratio or height the Type fixes: pass photos of the frame's ratio (the table in section 2), and a photo of another ratio is cropped, never stretched.
- **Caption what a visitor cannot see** (where, when, who) and skip the caption when the photograph explains itself. Every photo needs an `alt` text that describes what is in it (`{ src, alt }`); write a real description in the page language, never the file name.
- **Match the layout to the number of photographs** (section 5). **Do not use Gallery for product features.**
- **Photos are never mirrored in right-to-left**: only arrows and chevrons flip. Do not flip a photo by hand.

**Composition manifest** (Figma's components, and where the code has them):

| Figma component | In code |
| --- | --- |
| Avatar, Social Icons (Social Feed Strip) | atoms `avatar` and `social-icons` |
| Icon library | `lucide-react` |

| Fixed part | Where | What the agent does |
| --- | --- | --- |
| **The Instagram mark is always drawn** and "Follow" links to `#follow` and cannot be hidden | `gallery-social-feed-strip` | Use it for an Instagram feed: pass the user's handle, counts and Follow address; with none, write a fictional handle, fictional people and modest counts as tracked sample content (rule 16) and say in the closing message that they are sample data, and that Follow goes nowhere (`#follow`) until the user gives the address (rule 22). For any other platform, choose another Type. |

Not present in any Gallery Type (checked): a logo, a year or an author written in code outside the default copy, autoplay, a timer, a lightbox dialog, a video element.

---

## 4. Content limits

The limits are in [../limits/gallery.json](../limits/gallery.json) and in each Type file's Limits table. Do not copy them here.

- **Joined by name.** Figma names the slot, not the prop. The guide applies a limit by the code's slot name (`eyebrow`, `heading`, `description`, `items[].title`, `items[].meta` and `photos`).
- **Arabic differs from English:** the heading is 10 to 54 characters in Arabic (14 to 60), the supporting line 40 to 115 (50 to 160), the card caption 8 to 38 (6 to 40), the caption meta 6 to 34 (6 to 28) and the action label 3 to 36 (4 to 24). Use the limit of the page's language (rule 17).
- **No limit:** the counts and figures typed as text, the credit, the handle, the labels read only by assistive technology (`previousLabel`, `nextLabel`, `playLabel`, `expandLabel`), the tab labels, the photo details (label and value) and every `alt` text. List them as "no limit" in the table of counts.

---

## 5. Item counts

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

**The count the design supports is 6 to 8 photographs: the three layouts draw 6, 8 and 6, and the code caps none**

| Group of Types | The list | Figma ships | What the code does | Class |
| --- | --- | --- | --- | --- |
| Filter Tabs + Grid | `items` (8), `photos` by index, `categories` (4) | 8 cards, 4 tabs | each tab shows the items of its category; photos are read by item index | grouped (categories), list (items) |
| Social Feed Strip | `photos` (avatar, then posts), `posts` | 1 + 6 | `photos[0]` is the avatar, `photos[i+1]` is post tile i | list (posts), positional photos |

**What to do when a count is outside the documented range:**

- **A list-based Type** (items, photos, posts): add or remove entries in the same pattern, then check right-to-left, a phone width and dark mode, and say the file now differs from the original (rule 6). The grids are drawn for 6 to 8 photographs: look at a phone width and at 1440 after a change.
- **Positional photos** (Filter Tabs + Grid, Social Feed Strip): the photo at index *i* belongs to slot *i*; keep the photos in the order of the items they illustrate, and check by script that the count of photos equals the count of slots.

**Interactive behaviour** (state and handlers, and what each Type does with none):

| Types | State and handlers | What the Type does with no handler | What the agent does |
| --- | --- | --- | --- |
| `gallery-filter-tabs-grid` | The active category (`defaultCategory`) | Filtering works | Section 3 |
| `gallery-culture-photo-grid`, `gallery-social-feed-strip` | none (links only) | Links work when `href` is set | Pass real links |

---

## 7. "How to use it", translated for code

Figma's six steps, and what the agent does:

| Figma step | For code |
| --- | --- |
| Drag it onto your page | Run the install command of the Type (`npx @smicolon/fasla-ui@latest add <registry-name>`) |
| Pick your layout | Choose the Type by the number of photographs and what each shows (section 2) |
| Set the screen size; do not resize by hand | Nothing to set: the block follows its own width (the Breakpoints part of the Type file); do not scale it |
| Drop in your photographs; keep the frame and its aspect ratio | Pass each photo as `{ src, alt }` in the slot the Type reads (section 5), cropped to the frame's ratio |
| Rewrite the headings and captions; keep to the lengths in section 4 | Pass your own text for every slot; count with a script against the page's language (rule 17) |
| Add or remove cards; match the count to the layout | Add or remove entries in the data by the Type's structure (section 5) |

Figma's Do's and don'ts, and what they mean in code:

| Figma rule | For code |
| --- | --- |
| Crop to the frame before you drop a photograph in | Crop to the ratio in section 2 (the code crops with `object-cover`, it never stretches) |
| Match the layout to how many photographs you have | Section 5 |
| Caption what a visitor cannot see; skip the caption when the photograph explains itself | Write captions of where, when and who; leave a caption empty only where the Type file says it hides |
| Use a ready breakpoint instead of resizing a desktop block down by hand | Do not scale or transform the block |
| Don't use Gallery for product features | Use the Features family |
| Don't mix aspect ratios inside one grid; don't stretch a photograph | Pass photos of one ratio; replace the photo and let it crop |
| Don't detach the component | Do not copy the source by hand when the registry has it (rule 11) |
