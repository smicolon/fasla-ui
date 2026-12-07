# Navbar family guide

---

## 1. What the family is for

Navbar is the block family for **the bar across the top of every page**: the logo, the main links and the one or two actions a visitor reaches for most (sign in, search, the account or the cart).

- It is one component set with **17 layouts**, chosen by the Type, from a plain logo-and-links bar to floating pills, a search bar, an account cluster and a shop header with a category row. On small screens the links fold behind a menu button that opens a Sheet.
- The Types fall into three groups: **site** (Default, With Dropdown, With CTA Button, Multiple Action, Extended at Top, Active Action with Border, Active Action with Round), **floating** (Rounded, Small, Rounded Small, Centered Floating) and **app** (With Icon Indicator & Avatar, With Centered Logo, With Submenu, With Search Input, Multiple Icon, E-commerce).
- The block exists so that visitors can reach the main pages and the key action from any page, on any screen, without the header crowding the content or breaking on a phone.
- All 17 Types import the shared shared item `navbar` (the bar, the logo, a link and its active style, a dropdown, the search field, the icon buttons, the notification dot, the account and the menu button with its Sheet). The install command of a Type brings it with the block (section 3).
- **One Navbar per page, at the top.** The Hero blocks carry no navigation, so a page that needs a site header gets a Navbar Type above its Hero. **If the user's project already has a header, leave it and ask the user** whether to restyle it, replace it with a Navbar Type or keep it; add a Navbar **only if the project has no header**. Never add a second one.
- **These blocks are a bar, not a router.** Nothing in them reads the page's address, signs anyone out, searches, or counts anything: they render the links, the labels and the state you pass, and call the handlers you give them (section 5).

**Default copy that claims something.** The sample copy is in English and Arabic and is replaced (rule 13). Navbar's default copy is short and makes no promise, price, count, discount, rating or date. Read the following as content the user must not inherit:

- **Fasla itself**: only `navbar-extended-at-top` names Fasla in rendered text (its contact address `hello@fasla.com`, which is also the target of a `mailto:` link). No other Type renders Fasla; the word appears in the other files only in comments.
- **A person**: `navbar-with-centered-logo`, `navbar-with-icon-indicator-avatar`, `navbar-with-search-input`, `navbar-with-submenu`, `navbar-multiple-icon` and `navbar-e-commerce` carry the sample account name "Chris Doe" (Arabic "أحمد علي"), shown as initials on an avatar and, in Multiple Icon, as text.
- **A state**: `navbar-with-icon-indicator-avatar` and `navbar-multiple-icon` draw an unread-notifications dot by default (`unread` is true).
- **Catalogue and web addresses**: `navbar-e-commerce` ships eight category names ("Art & craft", "Study", "Electronics" and so on) with sample paths such as `/art`; `navbar-extended-at-top` ships four social links to the home pages of GitHub, Facebook, X and Google; every Type ships sample link paths such as `/services` and `/products`.

**What the agent writes in these places.** Where the user gave no data: write the user's own link labels from their pages, a fictional account name only if the user has signed-in accounts and gave none (rule 16, tracked; Arabic names in Arabic script, rule 20), and neutral contact text. The account avatar may be a free stock photo of a person (rules 14 and 15, tracked), and needs no initials. **Never** (rule 5) write a claim in a link, a button or the contact line. The unread dot is a state, not a claim: set `unread` to the real state of the user's notifications, or to false.

---

## 2. Choosing a Type

Start from **what the header holds**: links only, links and a button, search, an account, or a shop; then from the page's mood (a flat bar, a floating pill).

How to read the table:

- **When to use** comes from the Type's header comment in code and its group from blocks.ts.
- **Key constraint** is from the Type file and the code.
- **Alternative** is the nearest Type with a similar structure.
- **Media**: no Type has a photo slot except the optional account photo (`avatar`) of the six account Types; without it the avatar shows the initials of the name. The logo is a slot you fill (section 3). Rules 3, 14, 15 and 21 do not apply to a bar.
- **Links (Figma ships)**: what the default copy contains, counted in the code (English and Arabic are equal).
- **Data beyond the links**: what the user must supply: the logo, real addresses, a handler.
- **Structure**: see section 5.

These are selection guidance. If your content needs something else, choose by the constraints and say why in your closing message.

| Type | When to use (group) | Key constraint | Alternative | Media | Links (Figma ships) | Data beyond the links | Structure |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Default `navbar-default` | The plain bar: the logo and the links, the current one on a fill (site) | No action button; the menu button shows below Tablet | `navbar-with-cta-button` for a button | none | 3 links | logo; real routes | list (links) |
| With Dropdown `navbar-with-dropdown` | The Default bar with a chevron on the last link, which opens a menu of that section's pages (site) | A link with `items` opens a dropdown and **its own `href` is not followed in the bar** (in the Sheet it is kept and its pages are listed under it) | `navbar-with-submenu` | none | 3 links, Products with 3 pages | logo; routes of the menu pages | list (links), list (sub-items, one level) |
| With CTA Button `navbar-with-cta-button` | Links and one solid button (site) | The button stays in the bar at every width; no `href` prop, only `onCtaClick`: pass the handler, do not edit the block | `navbar-rounded` | none | 3 links, 1 button | logo; where the button goes | list (links), interactive (button) |
| Multiple Action `navbar-multiple-action` | Links, a Log in button and a Sign up button (site) | "Log in" moves into the Sheet below Tablet, "Sign up" stays; no `href` prop on either; one solid and one outline button | `navbar-with-cta-button` | none | 3 links, 2 buttons | logo; the two destinations | list (links), interactive (2 buttons) |
| Extended at Top `navbar-extended-at-top` | A contact and social bar above the main row (site) | The top bar always shows; the contact address is a `mailto:` link; four social links default to the home pages of GitHub, Facebook, X and Google | `navbar-default` | none | 3 links, 4 socials, 1 address | the address; the user's social links | list (links), list (socials), fixed (1 address) |
| Active Action with Border `navbar-active-action-with-border` | Four links with the current one underlined by a 2px line, and a small outline button (site) | The button stays in the bar at every width; no `href` | `navbar-active-action-with-round` | none | 4 links, 1 button | logo; the button's destination | list (links), interactive (button) |
| Active Action with Round `navbar-active-action-with-round` | Four links with the current one marked by a 5px dot under it, and a small outline button (site) | As above | `navbar-active-action-with-border` | none | 4 links, 1 button | as above | list (links), interactive (button) |
| Rounded `navbar-rounded` | A floating pill with the links in the middle, a dot under the current one and a solid button (floating) | The links **and the button** move into the Sheet below Tablet; the block has no fill of its own (the pill floats on the page) | `navbar-with-cta-button` | none | 3 links, 1 button | logo; the button's destination | list (links), interactive (button) |
| Small `navbar-small` | A card panel hanging from the top of the page, as wide as its content, with a dot under the current link and a small outline button (floating) | The panel spans the width below Tablet and the links and the button move into the Sheet; the block has no fill of its own | `navbar-rounded-small` | none | 3 links, 1 button | logo; the button's destination | list (links), interactive (button) |
| Rounded Small `navbar-rounded-small` | A centred pill with four links (the current one in the foreground tone) and a small outline button (floating) | The pill spans the width below Tablet; links and button move into the Sheet; no fill of its own | `navbar-small` | none | 4 links, 1 button | as above | list (links), interactive (button) |
| Centered Floating `navbar-centered-floating` | A slim centred pill with four links and a small round solid button (floating) | The button stays in the pill at every width; the links move into the Sheet; the block has no fill | `navbar-small` | none | 4 links, 1 button | as above | list (links), interactive (button) |
| With Icon Indicator & Avatar `navbar-with-icon-indicator-avatar` | An app bar with a notification bell and the account (app) | **No links and no menu button**; the unread dot is on by default; the avatar is not a menu | `navbar-multiple-icon` | account photo, optional | no links | the account name; `unread`; `onNotificationsClick` | fixed (bell, avatar), interactive (bell) |
| With Centered Logo `navbar-with-centered-logo` | An app bar with the logo centred, a search icon and the account (app) | **The links are only in the Sheet at every width** (no links in the bar); the menu button always shows; the search icon needs `onSearchClick` | `navbar-with-submenu` | account photo, optional | 3 links (Sheet only) | the account name; `onSearchClick` | list (links), interactive (search icon) |
| With Submenu `navbar-with-submenu` | An app bar with a second row of links, a search field and the account (app) | The second row of links moves into the Sheet below Tablet; search drops to its own row; the field is not a form | `navbar-with-dropdown` | account photo, optional | 3 links, Products with 3 pages | the account name; `searchValue` and `onSearchChange` | list (links), list (sub-items), interactive (search) |
| With Search Input `navbar-with-search-input` | An app bar with a search field and the account (app) | **No links and no menu button**; the field wraps to its own row below Tablet; not a form | `navbar-with-submenu` | account photo, optional | no links | the account name; `searchValue` and `onSearchChange` | fixed (search, avatar), interactive (search) |
| Multiple Icon `navbar-multiple-icon` | An account cluster: bell, messages, search and an account menu (app) | **No links and no menu button**; the only Type whose account is a menu (`accountItems`, three links by default, "Log out" is only a link); bell, messages and search buttons need handlers | `navbar-with-icon-indicator-avatar` | account photo, optional | 3 account items, 3 icon buttons | the account; `unread`; three handlers | list (account items), fixed (3 buttons), interactive (buttons) |
| E-commerce `navbar-e-commerce` | A shop header with a category row, search, home, wishlist, cart and account (app) | The category row collapses into the Sheet below Large (`lg:`), so Tablet also uses the menu button; the cart is a link with **no count**; the avatar is not a menu; the Sheet's three extra links do not close it | `navbar-with-search-input` | account photo, optional | 8 categories (with icons), 3 icon links | categories and routes; the account; `searchValue` and `onSearchChange` | list (categories), interactive (search) |

---

## 3. Composition rules

What the design says, translated for code:

- **Keep the logo at every width**; collapse the links first. In code the logo is the slot `logo`; never hide it to make room.
- **Move links that do not fit into the Sheet, in the Desktop order**: the Types do it by themselves, from the same `links` list.
- **One solid button in the bar**, paired with one outline button at most (Multiple Action does it). Never two solid buttons side by side.
- **Mark exactly one link as the current page**: one entry of `links` with `current: true`, with the active style the Type ships. Never two, and never a mix of styles. **The block does not read the page's address**: you set `current` from the page you are building (or from the project's router).
- **Every icon-only button has an accessible name** (search, bell, mail, cart, menu): the Types draw names from `labels` and the `*Label` props; keep them and translate them when you change `locale`.
- **The Sheet is part of the block.** The design says the Sheet is outside the block and must be connected to the menu button; in code the shared `NavbarMenu` draws the menu button and its Sheet (from the end side, closing when a link is chosen), uncontrolled by default. Pass `menuOpen` and `onMenuOpenChange` only to control it.
- **Atoms.** Every Type needs the shared shared item `navbar`, which brings the atoms `avatar`, `button`, `dropdown-menu`, `input`, `sheet` and `status-indicator`; `navbar-extended-at-top` adds `social-icons`. None needs `theme-inverse`.

**Composition manifest** (Figma's components, and where the code has them):

| Figma component | In code |
| --- | --- |
| Fasla Logo (all 17 layouts) | **not drawn by any Type**: every Type has an optional `logo` slot and draws nothing without it |
| Button (8 layouts) | atom `button` |
| Icon Button (4 layouts on Desktop, the menu button in 14 on Mobile) | `NavbarIconButton` and `NavbarMenu` of the shared item, on the `button` |
| Avatar (6 layouts) | atom `avatar` |
| Default Input (3 layouts) | atom `input` |
| Dot Badge (2 layouts) | atom `status-indicator` (status "busy") |
| Sheet (outside the block) | atom `sheet`, drawn by the shared `NavbarMenu` |
| Social Icons (Extended at Top) | atom `social-icons` |
| Icon library | `lucide-react` |

Follow the code where it differs from the design: the design says the Fasla Logo is an instance in all 17 layouts and the Sheet is outside the block; in code no Type draws a logo (all 17 take a `logo` slot) and the Sheet is inside. The design's count of 14 layouts with a menu button on Mobile agrees with the code: 14 Types draw the menu button (all except Icon Indicator, Search Input and Multiple Icon).

**Fixed parts that no prop replaces:**

| Fixed part | Where | What the agent does |
| --- | --- | --- |
| **No logo is drawn.** Every Type has `logo` (a node, an `svg` or an `img`, 34px tall) and `logoHref` (default `/`); with no `logo` the link is not drawn and an empty spacer stays | all 17 | Pass the **user's** logo as `logo`, linking to the user's home in `logoHref`. Never pass Fasla's logo. If the user gave no logo, ask for it in the closing message and leave the slot empty (the bar still works). Do not pass your own anchor: the logo is already inside a link. |
| **Default link paths are samples** (`/services`, `/products`, `/pricing`, `/about`, `/art` and so on), not `#` | all Types with `links` or `categories` | Pass the user's real pages in `links` (or `categories`). Ask the user for routes you do not know. Never ship a path that does not exist. |
| **`current` is never computed from the address** | all Types with links | Set `current: true` on exactly one link, and keep it right when the page changes (the project's router, not a constant). In E-commerce the default marks the second category as current: replace it. |
| **No scroll behaviour at all**: the header is an ordinary block at the top, with no sticky, fixed, hide-on-scroll or blur | all 17 | A sticky header is the user's choice: add the classes through `className` (it reaches the `<header>`), say so in your closing message, and check the four widths and both directions (rule 10). Rounded, Small, Rounded Small and Centered Floating have **no fill of their own**: over page content they need a background. |
| **The search is not a form**: the field is a plain input with no submit; typing works without any handler and does nothing else | `navbar-with-search-input`, `navbar-with-submenu`, `navbar-e-commerce` | Wire `searchValue` and `onSearchChange`, and make Enter do the search (wrap or edit the source and say so). With no search backend, leave the field visible and unwired and name it in the closing message (rule 22). |
| **The search button does nothing without a handler** (`onSearchClick`) | `navbar-with-centered-logo` | Wire it to the user's code, or leave it visible and unwired and name it in the closing message (rule 22). |
| **The bell does nothing without a handler** (`onNotificationsClick`) | `navbar-with-icon-indicator-avatar` | Wire it to the user's code, or leave it visible and unwired and name it in the closing message (rule 22). |
| **Icon buttons do nothing without a handler**: search (`onSearchClick`), bell (`onNotificationsClick`), messages (`onMessagesClick`) | `navbar-multiple-icon` | Wire them to the user's code, or leave them visible and unwired and name them in the closing message (rule 22). |
| **The unread dot is drawn by default** (`unread` is true) and has no count | `navbar-with-icon-indicator-avatar`, `navbar-multiple-icon` | Pass `unread` from the real state (false when none). Do not add a number unless the user asks. |
| **The action buttons have no `href`**: only an `onClick`-style handler (`onCtaClick`, `onLogInClick`, `onSignUpClick`); nothing happens without it | the 8 Types with a button | **Pass the handler, in the page file, and leave the block's source as it is**: it goes to the address the user gave, through the project's router, or `window.location.assign(address)` when it has none. In Rounded, Small and Rounded Small the same handler serves the button in the bar and the one in the Sheet's footer. **Edit the source only when there is no other way** (the button must be a real link, for a new tab or a crawlable address: an `href` prop drawn as an anchor on the `button`, as the Pricing item does with `action.href`), and **report the edit** (rule 1; rule 12, item 6a). With no address, leave the button visible and unwired and name it (rule 22); never write a handler that only pretends. |
| **The account is only an avatar** in five Types: a plain element with the initials or the photo, no menu | `navbar-with-centered-logo`, `navbar-with-icon-indicator-avatar`, `navbar-with-search-input`, `navbar-with-submenu`, `navbar-e-commerce` | Pass the signed-in user's `accountName` (and `avatar`); with no accounts on the site, choose a Type without an avatar. For a menu, use `navbar-multiple-icon`, or edit the source and say so. |
| **The account menu's "Log out" is a link** (`accountItems` are links with an address); there is no sign-out handler | `navbar-multiple-icon` | Point it to the user's sign-out address, or edit the source to call the project's sign-out, only when the project has one; otherwise leave it as it is and say so (rule 22). |
| **The social links are samples** (the home pages of four sites) and the email is `hello@fasla.com` | `navbar-extended-at-top` | Ask the user for their channels and address; pass `socials` (only the channels they use) and `email` (the limit of section 4). With none, pass `https://example.com/<platform>` links and `hello@example.com`, tracked as sample content with `SAMPLE:` comments and listed in the closing message (rules 16 and 25); never leave Fasla's own e-mail. |
| **The cart has no count**; three extra Sheet links (home, wishlist, account) do not close the Sheet when chosen | `navbar-e-commerce` | A count is the user's call: edit the source and say so. Leave the Sheet links or add the close call, and say so. |
| **Multiple Action's Sheet "Log in" does not close the Sheet** | `navbar-multiple-action` | Wire `onLogInClick` only when the project has a log-in handler (otherwise leave the button as it is and say so, rule 22); close the menu through `menuOpen` and `onMenuOpenChange` if the project needs it. |
| **An empty `links` list draws an empty list** (no guard): the menu button and button still show | all Types with `links` | Never pass an empty list; for a bar with no links choose a Type without links. |
| **The links never wrap and the bar has no overflow handling**: they collapse only at the breakpoint, whatever their count | all Types with links | Keep to the limits of section 4 (3 to 4 links of up to 10 characters) and check Tablet and phone widths. |

Not present in any Navbar Type (checked): a `#` link, a year, a name written in code outside the default copy, a language or theme switcher, a promo or announcement banner, `bdi` in the code.

---

## 4. Content limits

The limits are in [../limits/navbar.json](../limits/navbar.json) and in each Type file's Limits table. Do not copy them here.

- **One table covers all 17 Types.** Seven rows: link label, links per bar, category label (with the number of categories), button label, account name, contact email and search placeholder. Each is a maximum, with a words range where one is given. The category row holds two ranges (characters and 8 categories), so the guide has one slot for each.
- **Joined by name.** Figma names the slot, not the prop. The guide applies a limit by the code's slot name: `links[].label`, `links`, `categories[].label`, `categories`, `ctaLabel`, `email`, `accountName` (Multiple Icon only, the one Type where it is drawn as text) and `labels.searchPlaceholder` (the three Types with a search field). Where Figma does not name the slot, the Type file says "applied by name": the sub-item labels of a dropdown (`links[].items[].label`) take the link label limit, and `logInLabel` and `signUpLabel` take the button label limit.
- **Arabic differs from English:** the category label is shorter in Arabic (15 against 17 characters), the button label 12 against 13, the account name 14 against 16, and Tablet fits five Arabic links where English crowds at five. Link label (10), links per bar (3 to 4), contact email (20) and search placeholder (24) are equal. Use the limit of the page's language (rule 17).
- **No limit:** the accessible labels (`labels`, `homeLabel`, `wishlistLabel`, `cartLabel`, `messagesLabel`), the account name where it is only initials, the link paths and the social links. List them as "no limit" in the table of counts.

---

## 5. Item counts

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

**The counts the design supports:** **3 to 4 links** per bar (a fifth link crowds Tablet in English; Tablet fits five in Arabic), and **8 categories** in E-commerce.

| Type | The list | Figma ships | What the code does | Class |
| --- | --- | --- | --- | --- |
| every Type with `links` | `links` | 3 or 4 (see section 2) | renders every link passed in a non-wrapping list and in the Sheet; a link with `items` becomes a dropdown (one level); no `slice`, no cap, no tuple; the collapse is at a fixed breakpoint, not by count | list |
| `navbar-with-dropdown`, `navbar-with-submenu` | a link's `items` | 3 (under Products) | renders every sub-item (one level) in a menu, and in the Sheet under its parent | list (one level) |
| `navbar-e-commerce` | `categories` | 8 | renders every category passed, with its `icon` if it has one; the default list pairs eight names with eight icons and eight paths **by position** (only the default list) | list |
| `navbar-extended-at-top` | `socials` | 4 | renders every social passed | list |
| `navbar-extended-at-top` | `email` | 1 | one address | fixed |
| `navbar-multiple-icon` | `accountItems` | 3 | renders every item in the account menu | list |
| `navbar-multiple-icon` | the icon buttons | 3 (bell, messages, search) | fixed in the source | fixed |
| the four Types without links | none | none | no `links` slot at all | fixed |

**What to do when a count is outside the documented range:**

- **Links** (list): the code renders any count, but the layout is drawn for 3 to 4. For a fifth link or more, group the extras under a dropdown (a link with `items`, as With Dropdown does) or choose With Dropdown or With Submenu; do not shrink the text or the gaps. Check Tablet and a phone (rule 10) and say the file now differs from the original.
- **Categories** (list): the row has about 90px to spare in English; drop a category rather than lengthen one.
- **A Type with no `links` slot** (Icon Indicator, Search Input, Multiple Icon): if the user's header needs links, choose a Type that has them.

**Interactive behaviour** (state and handlers, and what each Type does with none):

| Types | State and handlers | What the Type does with no handler | What the agent does |
| --- | --- | --- | --- |
| the 14 Types with a menu | State: the Sheet's open state (the only `useState` in the family); props `menuOpen`, `onMenuOpenChange` | The Sheet works uncontrolled; choosing a link closes it | Leave it alone unless the page must control it. |
| Rounded, Small, Rounded Small, With CTA Button, Centered Floating, Active Action with Border, Active Action with Round | `onCtaClick` | **Nothing**: the button is a `type="button"` with no `href` | Wire it to navigate or act in the page file (section 3) only when the user gave the destination or the action; otherwise leave the button visible and unwired and say so (rule 22). Edit the source to a link only when there is no other way, and report it. |
| Multiple Action | `onLogInClick`, `onSignUpClick` | Nothing | As above, both buttons. |
| With Search Input, With Submenu, E-commerce | `searchValue`, `onSearchChange` | The field works uncontrolled; nothing else happens (no submit) | Section 3. |
| With Centered Logo | `onSearchClick` | Nothing | Wire it when the project has a search; otherwise leave it visible and unwired and say so (rule 22). |
| With Icon Indicator & Avatar | `unread`, `onNotificationsClick` | The dot shows by default; the bell does nothing | Pass the real state and a handler when the project has them; otherwise leave the bell as it is and say so (rule 22). |
| Multiple Icon | `unread`, `onNotificationsClick`, `onMessagesClick`, `onSearchClick`, `accountItems` | The buttons do nothing; the account menu works and its items are links | Section 3. |
| With Dropdown, Default, Extended at Top | none beyond the menu | Links and menus work | none |

---

## 6. Responsive notes

- **All 17 Types follow the window's width, not their own**, through Tailwind's responsive prefixes (`md:` and `lg:`); none uses a container query (the Type files say "No container breakpoints in the source"). Read the project's Tailwind `screens` setting and test at its widths (rule 8).
- **Check the `lg:` width.** The shared item's comment says `md:` is Figma's Tablet (768) and `lg:` its Desktop (1440), but Tailwind's default `lg` is 1024. Only E-commerce relies on `lg:` (its category row and menu button switch there); with the default screens that is 1024px, not 1440. **Do not change the user's screens** or the block's classes to make them agree (rule 8). Test it at the four widths of rule 10 (390, 768, 1024 and 1440) and say in your closing message what you saw at each.
- **What collapses below Tablet (`md:`), per Type**, as the code does it (it agrees with the design's collapse table): links to the Sheet in Default, With Dropdown, With CTA Button (the button stays), Multiple Action ("Log in" to the Sheet, "Sign up" stays), Extended at Top (the main row's links; the top bar stays), Active Action with Border and with Round (the button stays) and Centered Floating (the button stays, the pill spans the width); links and the button to the Sheet in Rounded, Small and Rounded Small; the second row of links in With Submenu (search drops to its own row, the avatar stays); the search field wraps to its own row in With Search Input; nothing collapses in With Icon Indicator & Avatar and Multiple Icon; With Centered Logo shows only the logo, the search icon, the avatar and the menu button at every width; E-commerce moves the category row into the Sheet below `lg:` and, below Tablet, the home, wishlist and account links as well (the cart stays).
- **Direction and language.** `locale` only chooses the default copy and the default labels (`navbarLabels[locale]`); no Type reads it for anything else. Pass `locale` equal to the page language (rule 19); the page's `dir` sets the direction, and the logical classes in the shared item move the menu button and the Sheet. **`bdi` (rule 18):** no Navbar Type writes a `bdi`; the only direction handling is `dir="ltr"` on the contact address of Extended at Top. Wrap a Latin name or brand inside Arabic text yourself (link labels, button labels and the account name).
- **Motion.** None of the Types animates by itself; the Sheet's own motion comes from the `sheet` atom.

---

## 7. "How to use it", translated for code

Figma's six steps, and what the agent does:

| Figma step | For code |
| --- | --- |
| Pick a layout | Run the install command of the Type (`npx @smicolon/fasla-ui@latest add <registry-name>`); choose by what the header holds (section 2) |
| Match the screen (Breakpoint) | Nothing to set: the block follows the window's width (section 6) |
| Fill the content (link labels, button labels, avatar, search placeholder) | Pass `links`, the button label, `accountName` and `avatar`, and `labels.searchPlaceholder`; count every text with a script against the page's language (rule 17) |
| Mark the current page | `current: true` on exactly one link, set from the page (section 3) |
| Wire the menu to a Sheet | Nothing to wire: the Type draws the menu button and its Sheet; pass `menuOpen` and `onMenuOpenChange` only to control it |
| Switch to Arabic | Page `dir="rtl"` and `locale="ar"`; the menu button and Sheet move by themselves |

Figma's Do's and don'ts, and what they mean in code:

| Figma rule | For code |
| --- | --- |
| Keep the logo at every breakpoint; don't hide it to make room | Pass `logo` and never hide it; the links collapse first |
| Move links that don't fit into the Sheet, in the Desktop order | The Types do it from the same `links` list |
| Keep one Solid button, one Outline at most; no two Solid buttons | Do not add a second solid button |
| Mark exactly one link as the current page; don't mark two or mix styles | One `current: true` (section 3) |
| Match Breakpoint to the frame width; don't stretch a Desktop variant to phone width | Do not scale or transform the block; the breakpoint classes stack it |
| Give every icon-only button an accessible name; don't ship an icon button whose meaning rests on the glyph | Keep the `labels` and `*Label` props; translate them with the page |
| Don't shrink link text or gaps to squeeze links onto a Mobile row | Do not override the link size or gap; shorten the labels or group extras under a dropdown |
