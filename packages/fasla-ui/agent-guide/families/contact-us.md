# Contact Us family guide

---

## 1. What the family is for

Contact Us is a marketing block family that **gives a visitor a way to reach the team without leaving the page**: a form, direct contact details, or both.

- The block exists because visitors who want to reach you hit a form that asks too much and offers no other way to get in touch.
- **There is no map in any Type.** Map Split draws a photo with a pin card on it; no Type embeds a map (`iframe` is not found in any file).

**Allowed against forbidden here (rules 5, 16 and 23).**

Write for these places: the user's own contact details, or neutral sample values under rule 16 (tracked), and a neutral line for what the page does ("Write to us and we will get back to you."). **Never write a privacy, consent, confidentiality, retention or unsubscribe statement unless the user wrote it** (rule 23), and never a guarantee or a security claim (rule 5). **The design tells the designer to "say when visitors will hear back" ("We reply within 24 hours") and not to "promise a reply time your team cannot keep"**: a reply time is tracked sample content (rule 16), so write a plausible one, track it with a `SAMPLE:` comment, list it, and ask the user for their real reply time (rule 28). Reply times, availability, opening and closure notices, an online dot, a newsletter cadence, statuses, figures framed as measured and plan statements are tracked sample content (rule 16). **Ask the user (rule 28)** for the real data this family needs: the address, phone and e-mail, the opening hours and time zone, the office names, the social handles, the vacancies or open roles, the FAQ topics, and their privacy-policy wording.

**Numbers typed over data** (the code does not compute them; the agent checks each agreement by script and lists the result, rule 16):

- `contact-us-map-split`: `pinAddress` and `addressValue` are two strings that can disagree.
- `contact-us-named-owners`: owners, `enquiryOwners` and the enquiry options are three lists that must stay in step.

---

## 2. Choosing a Type

Start from **what the visitor needs to do** (write, book, find a place, find a person, follow, subscribe), then from **what the user really has behind it** (a form handler, a calendar, offices with phone numbers, real hours).

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

**The counts the design supports:** a form of **three to seven fields** (name, email and a message at least, seven at most); contact methods in **up to three columns**; one primary solid button per block.

How to read the table:

- **When to use** comes from the Type's description in the registry, its group in blocks.ts and the Do's and don'ts.
- **Key constraint** is from the Type file and the code.
- **Alternative** is the nearest Type for the same need.
- **Items (Figma ships)**: counted in the code; English and Arabic are equal.
- **Data beyond the content**: what the user must supply besides the text. With no data from the user it is sample content (rules 13 and 16).
- **Structure**: see section 5.

These are selection guidance. If your content needs something else, choose by the constraints and say why in your closing message.

| Type | When to use (group) | Key constraint | Alternative | Photos | Items (Figma ships) | Data beyond the content | Structure |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Classic Centered `contact-us-classic-centered` | A centred card with a plain form (forms) | The shared form; a required consent checkbox with no link; a typed reply promise twice; a `mailto:` line under the card. | `contact-us-ruled-split-form` | none | 6 fields, 4 topics | the topics; the e-mail address; a form handler | fixed (6 fields), list (topics), interactive (form) |
| Ruled Split Form `contact-us-ruled-split-form` | A ruled two-column layout with contact rows and a form (forms) | The subject is **preselected** to its first choice; a message counter (`messageLimit`, default 500); social links default to `#`; the place row is not a link; the copy points to an FAQ the block does not draw. | `contact-us-classic-centered` | none | 3 contact rows, 3 social links, 4 subjects | e-mail, phone, place, social links | fixed (3 rows), list (social, subjects), interactive |
| Named Owners `contact-us-named-owners` | Named people each owning a kind of enquiry, beside a dark form (channels) | Four default owners with Fasla e-mail addresses (each a `mailto:` link); the enquiry choice decides who the thank-you names; phone and hours are one plain string; initials avatars only. |  | none (initials avatars) | 4 owners, 4 enquiries, 6 fields | the owners, their addresses and what each owns | list (owners, lines), interactive |
| Map Split `contact-us-map-split` | A photo of the place with a pin card, beside the address, hours and phone (places) | **There is no map**: a photo slot with a "Fasla HQ" pin card on it; directions default to a Google search for Fasla's address; a `mailto:` and a `tel:` link; no form. |  | `photo`, optional (a muted box, 28.75rem tall from Desktop) | 3 address rows, 2 buttons | a photo or map image of the real place; address; phone | fixed (3 rows, 2 buttons) |

---

## 3. Composition rules

What the design says, translated for code:

- **Keep the fields to what you will act on**: name, email and message at least, seven at most. Do not ask for company, budget and phone you will not use. The shared form has **no field count limit in code**; the guide's limit is the design's.
- **Use one solid primary button per block** and never a second solid button beside the submit action.
- **Replace the image by changing its fill with a photo of a similar shape**; do not stretch or crop the frame. In code the frame keeps its size and the photo is cropped to it (`object-cover`); pass a photo of the frame's shape.
- **Do not promise a reply time your team cannot keep.** This is the design's own rule; the agent writes a reply time only as tracked sample content and asks for the real one (section 1).
- **Switch layout with the Type and screen size with the container**, never by resizing the block.
- **The shared item.** Every Contact Us Type imports the shared item `contact-us` (`contact-us/contact-us.tsx`, which the install brings): `ContactUsSection`, `ContactUsHeader`, `useContactUsForm`, `ContactUsForm`, `ContactUsField`, `ContactUsSubmit`, `ContactUsPhotoSlot`, `ContactUsSocialLinks`, `ContactUsRule` and the reveal hooks. It needs the atoms `button`, `checkbox`, `date-picker`, `input`, `select`, `social-icons` and `textarea`; the Types in this folder add `avatar` as their Type file lists. **No Type needs the inverse tokens** (`theme-inverse`).
- **Photo rules.** Every photo slot you fill is a photo you add: get it as rules 3 and 14 say, credit it as rule 15 says, and check the legibility of text over a photo as rule 21 says. No Type ships a photo or an image address.

- **The form is controlled and `noValidate`.** It checks only that a required field is filled, that a checkbox marked required is ticked, and that an e-mail field looks like an address (`name@host.tld`). **It does not check a phone number, a date, a minimum length, a pattern or a maximum length in script** (a textarea's `maxLength` is the browser's).
- **`onSubmit` is optional, and with none the form shows the success panel.** The thank-you message appears whether or not anything was sent.
- **A handler that throws or rejects shows the error line** ("We could not send that. Please try again.") and keeps the values; editing a field clears it.

| Fixed part | Where | What the agent does |
| --- | --- | --- |
| **With no handler the form shows "Thank you. Your message is on its way to the team."** and sends nothing | `contact-us-classic-centered`, `contact-us-named-owners`, `contact-us-ruled-split-form` | These screens' purpose is the backend: place the Type as it is, **say clearly in your closing message that the form is not wired and that it shows a thank-you although nothing is sent**, name each handler left empty (`onSubmit`), and **never write a handler that only pretends to succeed** (rule 22). Say it **in one sentence**; do not edit the block to remove the thank-you (rule 22). Wire `onSubmit` to the user's mail or CRM when the user gave one |
| **Fasla's own details in the default copy**: the e-mail `hello@fasla.com`, phone numbers, Google Maps links to Fasla's address, profile links to Fasla's accounts, four named owners | the Types named in section 2 | Pass the user's own values (`emailAddress`, `phoneNumber`, `phoneNumbers`, `emailAddresses`, `directionsHref`, `socialLinks`, the offices and owners). With none, use the reserved and fictional values of rule 25 (tracked): an address on `example.com`, a phone number from `+1 555 0100` to `+1 555 0199`, never a real person's or company's. **Never leave a default that dials, mails or links to Fasla.** |
| **Social links go nowhere by default** (their address is `#`) | `contact-us-ruled-split-form` | Ask the user for the real addresses and pass them. Until you have them, the links stay visible, go nowhere, and are listed in the closing message as not wired (rule 22). Never write a `#` yourself |
| **A consent or privacy line the block cannot link** | the checkbox labels and notes of `contact-us-classic-centered` | A checkbox label is a string and cannot hold a link. Ask the user for their privacy-policy wording and address; never write a consent, confidentiality, opt-out or unsubscribe statement (rule 23): pass the user's text or a neutral label, and ask. Where the user has no policy, remove the required checkbox (edit the source and say so) and tell the user |
| **No map** | `contact-us-map-split` (a photo with a pin card) | Ask the user for an image of the real place (rules 3 and 14 allow a stock photo, but a stock photo of a generic map misleads: say in the closing message that it is a stand-in). Never present the photo as a live map |
| **A fixed number of fields or owners**: the form fields of each Type, the four owners of Named Owners | the Types named | To change them, choose a Type with the counts you need; edit the source only if the user insists, and say so (rule 1) |

Not present in any Contact Us Type (checked): a map or `iframe`, a CAPTCHA or honeypot, a form `action`, a year written in code, a `<video>`.

---

## 4. Content limits

The limits are in [../limits/contact-us.json](../limits/contact-us.json) and in each Type file's Limits table. Do not copy them here.

- **Joined by name.** Figma names the slot, not the prop. The guide applies the limits by the code's slot name (for example `eyebrow`, `heading` and `description` or `intro`), and says "applied by name" in the Type file where Figma does not name the slot: every field label, field placeholder and button label key (`send`, `submit`, `directionsLabel` and so on).
- **Arabic equals English here:** the design measured the English layouts and gives the same numbers in Arabic; check an Arabic text against the limit and look at the result at the phone width.
- **No limit:** contact-method titles and detail lines, office and owner names, addresses, FAQ questions and answers, topics and options, social handles, the hours and day names, success, error and consent messages, accessible labels and the notes. List them as "no limit" in the table of counts (rule 17).

---

## 5. Item counts

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

| Type | The list | Figma ships | What the code does | Class |
| --- | --- | --- | --- | --- |
| every form Type | the form's fields | 3 to 8 | fixed fields in each Type; a field cannot be removed by a prop; the design allows seven at most | fixed |
| `contact-us-named-owners` | `owners`, `findLines`, `talkLines` | 4, 2, 2 | every owner and line | list |

**What to do when a count is outside the documented range:**

- **A list** (owners, social links, FAQs, options, address lines): add or remove entries in the same pattern, then check right-to-left, a phone width and dark mode, and say the file now differs from the original (rule 6). Re-check every typed count that sits beside it (section 1, "Numbers typed over data"): "four open roles", the proof line.
- **A fixed Type** (the fields of a form, the five tiles, the three methods, the three cards): warn, suggest a Type that fits, and edit only if the user insists.
- **A form with more than seven fields:** the design says seven at most; choose a Type with fewer fields and ask the user which fields they will act on.

**Interactive behaviour** (state and handlers, and what each Type does with none):

| Types | State and handlers | What the Type does with no handler | What the agent does |
| --- | --- | --- | --- |
| every form Type | the form's values, errors and status; `onSubmit(values)`, `disabled` | **Validates, then shows the thank-you panel; nothing is sent**; a rejecting handler shows the error line | Section 3's first row. |
| every other Type | none | Links work when an address is set | Pass real links only when the user gave the addresses; otherwise leave the links as the block draws them and say so (rule 22). |

---

## 6. Responsive notes

- **The section's own padding follows the window** (`md:` and `lg:` prefixes on the shared section: `lg` padding is `p-24`, `md` is `p-16` at `lg`; the column is at most 1248px). A block in a narrow column can therefore change its padding at the screen's width: check the block in the page, not alone. For these prefixes, read the project's Tailwind `screens` setting and test at the four widths of rule 10 (390, 768, 1024 and 1440), as rule 8 says; do not change the user's `screens`.

---

## 7. "How to use it", translated for code

Figma's six steps, and what the agent does:

| Figma step | For code |
| --- | --- |
| Drag it onto your page | Run the install command of the Type (`npx @smicolon/fasla-ui@latest add <registry-name>`); it brings the shared `contact-us` item and the atoms |
| Pick your layout | Choose the Type by what the visitor needs and what the user has behind it (section 2); choose before you write, the Types differ in fields |
| Set the screen size | Nothing to set: the block follows its own width (section 6); do not resize it |
| Leave Direction on LTR (English); set it to RTL for Arabic | Page `dir="rtl"` for Arabic and `locale="ar"`; never flip by hand |
| Replace the text | Pass your own heading, intro, field labels, placeholders and button labels; keep to the limits of section 4 |
| Replace the image and details | Pass `photo` (or `photos`), the phone, e-mail and hours as props; remove a part you do not need in the source, not by hiding the block |

Figma's Do's and don'ts, and what they mean in code:

| Figma rule | For code |
| --- | --- |
| Keep the fields to what you will act on (three to seven) | Choose a Type whose fields match; do not add fields (section 5) |
| Say when visitors will hear back in the intro | Write a plausible time as tracked sample content (rule 16) and ask the user for the real one (rule 28) |
| Use one solid primary button per block | One submit or primary action; do not add a second solid button |
| Replace the image with a photo of a similar shape | Pass a photo of the frame's shape (section 2) |
| Switch layout with Type and screen size with Breakpoint | Choose the Type; the container query does the sizes |
| Don't ask for company, budget and phone you will not use | Choose a Type with fewer fields |
| Don't promise a reply time your team cannot keep | Ask the user for the real time (section 1) |
| Don't put a second solid button beside the submit action | Do not add one |
| Don't stretch or crop the image frame | The frame keeps its size; pass a photo of its shape |
| Don't detach the block to resize it | After `add` the file is the user's (rule 1); there is no library link to keep |
