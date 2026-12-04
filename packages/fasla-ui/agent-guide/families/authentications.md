# Authentications family guide

---

## 1. What the family is for

Authentications is a utility block family for **the screens between a visitor and their account**: signing in, signing up, recovering a password.

- The names, people, devices, figures and addresses in the layouts are **invented sample content**, there to be replaced.
- The block exists because most sign-in loss happens where there is no obvious way past a forgotten password, an unverified email or a code that never arrived.
- **These blocks are screens, not authentication.** No Type sends an email, verifies a password, counts attempts or expires a link: they call the handlers you pass, and **with no handler a form does nothing at all** (section 5). A user's agent wires them to the project's own auth. If the project has none, the agent places the screen as it is and **says clearly in the closing message that it is not wired** (rule 22); it never writes a handler that pretends to succeed.
- Every Type takes a `locale` and the page's `dir` sets the direction. Do not put marketing copy on these screens: use the Hero family to persuade.

**Default copy that claims something.** The sample copy in every layout is in English and Arabic and is replaced (rule 13). Read it as claims the user must not inherit (rule 5 says which are forbidden, rule 16 which may stay as tracked sample content).

---

## 2. Choosing a Type

Start from **which step of the account journey the screen is** (a way in, or what follows one), then from **what the user's backend can do** (passwords, providers, links).

How to read the table:

- **When to use** comes from the Type's header comment in code and its group from blocks.ts.
- **Key constraint** is from the Type file and the code.
- **Alternative** is the nearest Type with a similar structure.
- **Media**: only the Types that say so have a photo slot: Photo Background, Waitlist. With no photo the slot shows a muted box or initials, never a sample photo (rule 3). Rules 14, 15 and 21 apply to a photo you add.
- **Items (Figma ships)**: what the default copy contains, counted in the code (English and Arabic are equal).
- **Data beyond the content**: what the user must supply besides the text: a backend, addresses, a photo or a figure.
- **Structure**: see section 5.

These are selection guidance. If your content needs something else, choose by the constraints and say why in your closing message.

| Type | When to use (group) | Key constraint | Alternative | Media | Items (Figma ships) | Data beyond the content | Structure |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Centered Card Sign In `auth-centered-card-sign-in` | The plain default sign-in: a 456px card with email, password, remember me and provider buttons (ways in) | Optional `logo`; `onSubmit({email,password,remember})`, `onProviderSelect(platform)`; a rejected provider handler is not caught. | `auth-minimal-centered-sign-in` without providers | none | 3 providers (google, apple, github) | a backend for submit and providers; the forgot-password and sign-up addresses | providers (list), fields (fixed), interactive (submit) |
| Social-First Sign In `auth-social-first-sign-in` | Providers first, one email field below, for products where most people use a provider (ways in) | One email field and no password; a phone method is a provider button (`method` is a platform or `"phone"`); legal links default to `#terms` and `#privacy`. | `auth-centered-card-sign-in` | none | 4 providers (google, apple, github, phone), 2 legal links | a backend for submit and providers; real terms and privacy addresses | providers (list), legal links (list), interactive (submit) |
| Minimal Centered Sign In `auth-minimal-centered-sign-in` | Email and password and nothing else (ways in) | No providers, no remember me; `forgotPassword` and `signUp` default to `#forgot-password` and `#sign-up`. | `auth-centered-card-sign-in` when providers are needed | none | no lists | a backend; the two addresses | fields (fixed), interactive (submit) |
| Tabbed Sign In / Sign Up `auth-tabbed-sign-in-sign-up` | One card with a sign-in tab and a sign-up tab (ways in) | Two tabs fixed; two forms, one mounted at a time; providers are icon-only buttons with the label as the accessible name; no `tab` prop (only `defaultTab`). | a separate Sign In Type and Sign Up Type | none | 2 tabs, 4 providers | two backends (sign in, sign up) | tabs (fixed), providers (list), interactive (tabs, submit) |
| Photo Background Sign In `auth-photo-background-sign-in` | A sign-in card over a full-bleed photo (ways in) | Optional `image`; without it a muted section; the photo drifts slowly from Tablet up. |  | 1 photo, optional | 2 providers (google, apple) | a photo (rules 3, 14, 15, 21); a backend | providers (list), fields (fixed), interactive (submit) |
| Waitlist Early Access `auth-waitlist-early-access` | Join a waitlist with an email and an optional referral code (ways in) | `onSubmit` may resolve `{position}`; the queue number shows only when it is a number; the perks card hides below Tablet; optional `image`. | none | 1 photo, optional | 4 members, 3 perks | a backend; queue figures and perks (rule 16) | members (list), perks (list), interactive (submit, position) |
| Forgot Password `auth-forgot-password` | Ask for an email to send a reset link (next steps) | One email field; two help links default to `#support` and `#sso`; the "sent" state reverts after 1.2 s. |  | none | 2 help links | a backend; the help addresses | help links (list), fields (fixed), interactive (submit) |

---

## 3. Composition rules

What the design says, translated for code:

- **Keep one primary button per screen**; give every screen a way back (forgot password on a sign-in); name the provider on a social button; no more than four providers. In code, a provider's `label` names it; the tabbed Type's icon-only buttons use the label as their accessible name.
- **Do not detach or hand-build a screen the registry has** (rule 11).

**Composition manifest** (Figma's components, and where the code has them):

| Figma component | In code |
| --- | --- |
| Icon library | `lucide-react` |

| Fixed part | Where | What the agent does |
| --- | --- | --- |
| **Default addresses go nowhere** (`#terms`, `#privacy`, `#forgot-password`, `#sign-up`, `#support`, `#sso`) | `auth-social-first-sign-in`, `auth-minimal-centered-sign-in`, `auth-forgot-password` | Ask the user for the real addresses and pass them. Until you have them, the control stays as the Type draws it, goes nowhere, and is listed in the closing message as not wired (rule 22). Never write a `#` yourself. |
| **The remember-me checkbox keeps nothing**: the block only passes `remember` to `onSubmit`; it sets no cookie and no session length | every Type that draws a remember-me checkbox | Leave it visible. It remembers nothing until `onSubmit` receives `remember` and the project stores it: name it in the closing message, with `onSubmit`, as not wired (rule 22). |
| **A fixed number of fields per Type**: the design says to add or remove a field by duplicating an input, but the code has fixed fields | every Type with a form | To change the fields, choose a Type with the fields you need; edit the source only if the user insists, and say so (rule 1). |

Not present in any Authentications Type (checked): a year or a name written in code outside the default copy, a status dot, a terms or privacy link that works.

---

## 4. Content limits

The limits are in [../limits/authentications.json](../limits/authentications.json) and in each Type file's Limits table. Do not copy them here.

- **The closing link pair is counted together**: the question and the action (`footerText` plus the link's `label`) must stay within 40 characters in English and 44 in Arabic.
- **Arabic differs from English:** the supporting line is shorter in Arabic (95 against 120 characters), while the field label (26 against 24), primary button (32 against 28), provider button (26 against 22) and closing link pair (44 against 40) are longer; the helper microcopy is 88 against 110. Use the limit of the page's language (rule 17).
- **No limit:** the error and pending texts, the divider label, the remember-me label, accessible names, the placeholders, figures and member names, and every list's length beyond what section 5 says. List them as "no limit" in the table of counts.

---

## 5. Item counts

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

**The counts the design supports:** a form of **1 to 4 fields**, and **2 to 4 providers**, up to three on a row.

| Group of Types | The list | Figma ships | What the code does | Class |
| --- | --- | --- | --- | --- |
| providers: Centered Card, Social-First, Tabbed, Photo Background | `providers` | 3, 4, 4, 2 | renders every provider passed (`providers ?? copy.providers`, then `map`); with none, the provider row and its divider hide | list |
| Social-First legal links, Forgot Password help links | `legalLinks`, `helpLinks` | 2 each | renders every link; hides the group when empty | list |
| Waitlist | `members`, `perks` | 4, 3 | renders every item; the perks card hides below Tablet | list |
| Every Type's **fields** | the inputs | 1 to 5 per Type | fixed in the source; no prop adds a field | fixed |
| Tabbed | tabs | 2 | two tabs and two forms, fixed | fixed |

**What to do when a count is outside the documented range:**

- **Providers** (list): add or remove entries in the same pattern, then check right-to-left, a phone width and dark mode, and say the file now differs from the original (rule 6). Never more than four; three fit one row.
- **Fields** (fixed): warn, **choose a Type with the fields the user needs**, and edit the source only if the user insists, naming what you changed (rule 6, rule 1). The design says one to four fields.
- **Members, perks** (list): add or remove in the same pattern and check the four widths (rule 10).

**Interactive behaviour** (state and handlers, and what each Type does with none):

| Types | State and handlers | What the Type does with no handler | What the agent does |
| --- | --- | --- | --- |
| Centered Card, Social-First, Minimal, Photo Background, Tabbed, Waitlist | `onSubmit(values)` (a values object, not the event), `onProviderSelect(platform)` where there are providers; Tabbed has `onSignIn`, `onSignUp`, `defaultTab` and `onTabChange`; Waitlist's `onSubmit` may resolve `{ position }`; status is pending, then success or error | **Nothing**: the submit returns before any state changes; a rejection of `onSubmit` shows the Type's `error` text | Wire the handlers to the project's auth, and make them reject on failure so the error shows; otherwise say so (section 3). |

---

## 6. Responsive notes

- **Check the `lg:` width.** Each Type's header comment says `md:` is Figma's Tablet (768) and `lg:` its Desktop (1440), but Tailwind's default `lg` is 1024: with the default screens the Desktop layout starts at 1024px, not 1440. Test the block at the four widths of rule 10 (390, 768, 1024 and 1440) and say what you saw.
- **Per Type:** the card of Centered Card Sign In keeps 456px from Tablet up and fills the width on a phone; panel Types (Waitlist) hide their quote card, stats or perks card below Tablet; Photo Background drifts its photo slowly from Tablet up.
- **Motion.** Several Types animate (entrance, a shake on a wrong password or code, a count-up, a crossfade between tabs). Reduced motion is handled where the Type reads it; check with the system setting on.

---

## 7. "How to use it", translated for code

Figma's five steps, and what the agent does:

| Figma step | For code |
| --- | --- |
| Drag it onto your page | Run the install command of the Type (`npx @smicolon/fasla-ui@latest add <registry-name>`) |
| Pick your layout | Choose the Type by the step of the journey and by what the backend supports (section 2) |
| Set the screen size; do not resize by hand | Nothing to set: the block is responsive by the window's width (section 6); do not scale it |
| Replace the text and the fields; keep to the lengths of section 06 | Pass your own copy for every text slot; count with a script against the page's language (rule 17); fields are fixed, so choose the Type that has yours |
| Switch to Arabic if you need it | Page `dir="rtl"` and `locale="ar"`; codes, emails and phone numbers stay left to right |

Figma's Do's and don'ts, and what they mean in code:

| Figma rule | For code |
| --- | --- |
| Ask for the fewest fields that let someone in | Choose the Type with the fewest fields the user's policy allows (Minimal for email and password) |
| Give every screen a way back: forgot password on sign-in | Pass the real address of each link prop when the user gave it; otherwise leave the link visible and name it in the closing message (rule 22) |
| One primary button per screen; do not give two buttons equal weight | Do not add a second solid button |
| Use a ready breakpoint instead of resizing by hand | Do not scale or transform the block (section 6) |
| Name the provider on social buttons | Give each provider a `label` that names it ("Continue with Google") |
| Don't put marketing copy here | Keep the heading and line to what the screen does; use Hero to persuade |
| Don't detach the component | Do not copy the source by hand when the registry has it (rule 11) |
| Don't stack more than four providers | At most four entries in `providers` |
