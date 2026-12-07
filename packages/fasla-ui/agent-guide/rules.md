# Rules for the agent

These rules are for an agent working in **the user's own project**, placing and filling Fasla UI blocks. They are not the rules for building the library itself.

Each rule has the rule, its reason in one line, and where it makes sense a "do not use when / exception" line.

## How to read the rules

- Limits, slots, install commands, sub-parts, atoms and breakpoints are per block, in `types/<registry-name>.md`. Never guess them from memory.
- Name every sub-part by its exact name from the Type file (for example `HeroBrandColorBlockAction`, `HeroBrandColorBlockPhoto`), never as "the button object" or "the image prop".
- Whenever you mention a block, give its install command with it, as written in its Type file.
- Colours, radius, spacing and type come from the theme tokens the project already has. Do not write colour values by hand. For what the tokens are and how the inverse tokens are installed, see the docs Installation page (section "Inverse tokens"), not this file.

---

## 1. At build time, everything is open

**Rule.** While building, the agent may change anything in the block it installed: props, copy, classes, structure. Nothing is locked.

**Why.** After `add`, the file belongs to the user; locks would only make the agent work around the block.

**Prefer the lighter change.** Pass a prop, or give a handler, before you edit an installed file; edit the source only when there is no other way (a part with no prop, a fixed logo, a link the block cannot draw). Every edit to an installed file is reported, one line per file and what changed, a removed class included (rule 12, item 6).

**Exception.** None for editing. The agent must still say what it changed (rule 12), because the file no longer matches the original.

## 2. Long text: shorten headings, truncate paragraphs

**Rule.** If a headline is over its limit (the limit for the page's language, from the Type file), shorten the wording and check again, until it fits. If a paragraph is over its limit, truncate it with an ellipsis (`…`).

**Why.** A cut headline loses its claim, while a long paragraph only needs to stop; both push the buttons down if left long.

**Do not use when.** The slot is not a headline or a paragraph.

## 3. Missing images

**Rule.** Use the user's images. If the user gave no photo, look for a suitable free stock photo under rule 14, with the credit of rule 15. If nothing matches exactly, pick the closest available photo and say so in your closing message: what you searched for and what you picked. Never show a marker, or "a spot with a description", in the design.

**Why.** A visible marker makes the design look unfinished, and a close photo is easy to swap.

**Exception.** The user supplied a photo, or a source they have the rights to. Or you really searched (at least 3 different searches) and found nothing that works. Then leave the photo slot in the block's default look (the muted box, or the plain colour, that the block draws when no photo is passed; the Type file says which) and say so clearly in your closing message, without adding any marker.

## 4. Numbers, logos, testimonials, posts and reviews are sample content

**Rule.** Numbers, counts (such as "12,000+ teams"), logos, customer testimonials, posts on platforms (X and others) and app-store reviews that the user did not give are tracked sample content under rule 16, which the user replaces. The **people and the companies that speak in them are fictional**: never a real person or a real company as an author, a customer or a quoted source. **Logos** are the one exception: as placeholders the agent may use the marks and names of well-known companies (a logo wall, a list of named integrations), and if it has none, invented wordmarks. A real company never speaks in a quote and is never named as the user's customer in a figure or a result. If the user gave data, use it. Your closing message ends with a loud warning, as its own paragraph and in these words or close to them: **"The testimonials, posts, reviews, names, photos and figures on this page are sample data. They are not real customers. Replace every one with a real one, from a customer who agreed to be quoted, before you publish."** When the page shows the marks or names of real companies, add one more loud line, as its own line: **"Sample logos of real companies: replace them before publishing."** After the warning, ask: "what do you want to replace?" (rule 28).

**Why.** An invented figure, client, post or quote reads as a real claim once it ships, so it is tracked (rule 16) and the user is told in plain words at the end, where it is read last and remembered. A real company's mark on a page says that company is the user's customer, so it is a placeholder the user must replace.

**Do not use when.** The user supplied the value. Then it is not sample content, even if it is round or looks like a sample.

## 5. The agent does not make certification or security claims, and does not write terms

**Rule.** The agent never writes certification, compliance or security claims ("encrypted", "certified", "secure", "compliant", "audited"), or terms: a guarantee, a refund or cancellation terms ("30-day money-back guarantee", "cancel anytime", "full refund", "free returns", "warranty") and a service-level agreement (the word "SLA" or "service-level agreement"). The user writes them. A trial length ("14-day free trial") is not a term: it is a sample offer under rule 16. Dates, durations, reply times (a promise included), availability, an uptime figure such as "Uptime 99.9%", ratings, discounts and offers are not covered by this rule: they are sample content under rule 16.

**Why.** Only the user can stand behind a claim of this kind, and a false one is a legal problem, not a copy problem.

**Do not use when.** The user wrote the claim, or pasted it. Use it exactly, and do not strengthen it.

## 6. Item count outside a block's limits

**Rule.** When the user's items do not match the count the block was drawn for:

- **A list-based block** (items repeat in the same pattern): add or remove items in the same pattern, then check RTL, mobile and dark, and say that the file now differs from the original.
- **A fixed-structure block** (each item has its own place): warn, suggest another Type that fits the count, and edit only if the user insists.

**Why.** A list can grow without breaking its layout; a fixed arrangement breaks when it is forced to.

**Design against code.** When the design says a count is fixed (for example "12 cards") but the code renders any count, follow the code, advise the user of the documented count, and check the result by looking at it (a crop, a wall, a row that was tuned for the documented count), at the widths of rule 8 and in both directions.

**Do not use when.** The Type file says the code already handles the count (for example, items beyond the fourth are left out).

## 7. Language and direction

**Rule.** Direction always comes from the page language. If the language is not one the block has copy for, use the closest direction and warn. If it is right-to-left but not Arabic, ask first.

**Why.** Mirroring is built for Arabic; another right-to-left script may need different type and numerals.

**Exception.** None: do not set `dir` from the browser, the locale of the user's machine or a guess.

## 8. Breakpoints come from the code

**Rule.** Read breakpoints from the Type file (`Breakpoints`), which lists them from the code. Do not assume 640, 768, 1024 or 1440 apply. Many blocks respond to the block's own width (a container query), not the screen's.

**Why.** A block placed in a narrow column changes layout at the column's width, so a screen-width test gives the wrong answer.

**Window or container.** Some families (such as FAQ) respond to the **window's width** through Tailwind's responsive classes (`md:`, `lg:`), not to the container. The Type file says which: its Breakpoints section lists container queries, or says that the block follows the window and lists the prefixes it uses. For a window-width block, read the project's Tailwind `screens` setting (installing a block does not set it) and test at its widths.

**Do not change the user's screens.** If a window-prefix block assumes a width that the project's `screens` setting does not give (for example a comment that says `lg:` is 1440 while Tailwind's default `lg` is 1024), do not edit the user's `screens` setting and do not edit the block to match. Test the block at the four widths of rule 10 (390, 768, 1024 and 1440) and say in your closing message what you saw at each.

**Do not use when.** The Type file shows no container query; then the block follows the window (see above).

## 9. Close every gap before closing a block

**Rule.** A block is not done while any gap is open: a limit not checked, a slot left on sample text, a missing image, an unchecked direction or size, a sample value not tracked (rule 16).

**Why.** An open gap that is not named is the one that ships.

**Console errors are gaps.** Close every error the browser console shows on every page you placed (a missing favicon is the usual one: add an icon link and a file), and name any you leave in your closing message (rule 10).

**Exception.** A gap the user decides to keep. Record it in the final message.

## 10. Check the views before saying it is done

**Rule.** For each block placed, check right-to-left, a phone width and dark mode, and say which were checked and where (the addresses, the widths, what the console showed: rule 12, item 7). Check **four widths: 390, 768, 1024 and 1440**, in light and dark, and open the browser console on every page: close each error (a missing favicon, a failed image) or name it in your closing message (rule 9).

**Method (do not improvise another tool).**

1. Pick a free port and start the project's own dev script on it, in the background, with the port fixed (for example `npm run dev -- --port 5317`, `bun dev --port 5317`, `next dev -p 5317` or `vite --port 5317 --strictPort`: use the script the project has and the flag it takes for the port), and keep its process id (`SERVER_PID=$!`). Check that the page answers on that port before you test it; if the script moved to another port on its own, stop it by its id and start again. If the port is taken, take another one; never stop a server you did not start.
2. Run Playwright once per page (`npx playwright install chromium` the first time). This script checks the four widths, the console, failed requests and sideways scroll, and takes a screenshot of each width:

   ```js
   import { chromium } from "playwright"
   const browser = await chromium.launch()
   for (const width of [390, 768, 1024, 1440]) {
     const page = await browser.newPage({ viewport: { width, height: 900 } })
     page.on("console", (m) => m.type() === "error" && console.log(width, "console:", m.text()))
     page.on("response", (r) => r.status() >= 400 && console.log(width, r.status(), r.url()))
     await page.goto("http://localhost:5317/") // your port
     console.log(width, "sideways scroll:", await page.evaluate(() => document.documentElement.scrollWidth > innerWidth))
     console.log(width, "h1 count (rule 30):", await page.locator("h1").count())
     await page.screenshot({ path: `check-${width}.png`, fullPage: true })
   }
   await browser.close()
   ```

3. Look at the screenshots, in the page's direction. For dark mode, repeat with the project's dark switch (the class or attribute it uses on `<html>`).
4. Stop the server by its id: `kill $SERVER_PID`. Never `pkill` by name: the pattern can match another project's server.

**Why.** These are the ways a block most often breaks after content changes (a width, a direction, a colour mode), and a console error is the one a screenshot does not show.

**Do not use when.** The project has no dark mode or no right-to-left language; say so instead of skipping silently.

## 11. Every block has its install command

**Rule.** Install with the command in the Type file. Never write a block by hand that the registry has.

**Why.** The install brings the components and packages the block imports.

**Exception.** The user asks to copy the source by hand; then use the Type file's manual route, components first.

## 12. At the end, say what you guessed

**Rule.** The closing message is a numbered checklist of seven items, in this order. Every item is **in the text of the message itself**, never "in the command output" or "in the file". An item with nothing to say is written with its number and the word "none".

1. **The table of counts** (rule 17): the full table the count script printed (`node agent-guide/tools/count.mjs`), pasted unchanged, one row per slot with the longest text, its length, the limit, the number of items, the allowed range and the flag. If a row is flagged, the closing message says what you did about it.
2. **The photo credits** (rule 15): one line per photo with its title, author, site and link, and for each how you got it (rule 14: the user's, a stock-photo tool, or a direct link), what you searched for and what you picked (rule 3). Name any photo of a project that is a 3D render and say why no real photograph was used (rule 14).
3. **The legibility line** (rule 21): what you changed and why, or that nothing needed changing, or "no text sits over a photo".
4. **Every sample value** (rule 16): every value and every group of copy you wrote (headlines, intros, descriptions, plan lists, the year included), one line per prop group and where it is. **Prices, savings and totals come first**, with the result of the script that checked that the sums agree, **then the sample logos, if the page has any, with the warning line of rule 4**. A state the block computes from sample data (an "open now" badge) is named with the sample values it is computed from (rule 26). Fixed parts that look like content are listed too (the five stars of a testimonial card, the `#` links, a default year).
5. **Every unwired control** (rule 22): each control you left visible and unwired, by name and handler (`onSubmit`, `action.href`), the remember-me checkbox of a login included. A block that fakes a result with no handler gets one sentence saying so (rule 22).
6. **Source edits and prop values, in two separate lists.**
   - **(a) Source edits:** every edit to an installed block or atom file, so that the file now differs from the original (rule 1): one line per file and what changed, **including a removed or changed class** (a fixed logo height, for example) and a prop you added to the block.
   - **(b) Values passed as props:** what you passed to a file that is still the original (`null`, `""`, `[]`, a handler, a changed label). Do not put one in the other's list.
7. **Everything you guessed**, and where you checked: the assumed language, assumed items, a simple icon you added beside a text logo (rule 16), a visually hidden h1 you added (rule 30), the router you built (rule 31), a photo slot left in the block's default look, any demo copy still in place; **the console errors you left open**; and **where you checked**: the page addresses, the four widths (390, 768, 1024 and 1440), light and dark, and what the console showed (rule 10).

After the list, when the page holds testimonials, posts, reviews, names or photos of people, end with the warning of rule 4 (and its logo line when the page shows logos of real companies). Last, ask "what do you want to replace?" and list what you need from the user to replace the samples (rule 28).

**Why.** The user can only fix what they know was a guess, and a table or a list that sits in a tool result never reaches them. A fixed template cannot be shortened by mistake, and the script prints the table the same way every time.

**Exception.** None.

## 13. Never leave a text slot without text

**Rule.** Pass text for every text slot of the block. If you pass nothing, the component shows Figma's demo copy (a made-up brand, people, figures and quotes in English or Arabic), and that copy does not belong to the user's brand. When the user gave no text for a slot:

- a slot the Type file marks "Hidden when empty" may be passed as empty, so it is hidden, if the user does not want it. **Do not rely on "Hidden when empty" alone**: if the Type file does not say a slot is hidden when empty, it always shows (an empty string leaves an empty element and its gap, and nothing at all shows the default copy), so fill it with text, from the user or as tracked sample content under rule 16;
- a slot that is not hidden when empty and holds data the user did not give (such as the figure and the line on the proof card in Framed Full-Bleed, which cannot be hidden) gets sample content under rule 16, written for that slot and tracked;
- any other slot gets text written from what the user told you, or sample content under rule 16 (without the claims rule 5 forbids), and you ask the user for the real text (rule 28). Either way, list it as a guess (rule 12).

**Why.** Demo copy that is left in looks finished and ships under the user's name; Figma's own guidance is to replace every sample name and figure. In 4 of the 5 FAQ Types the default copy is about Fasla itself (claims about the product that the agent cannot know), so leaving it would put a false claim on the user's page.

**Exception.** The user asks to keep the demo copy for now (a prototype, a layout check). Then say in the closing message that demo copy is still in place and where.

## 14. Stock photos: where from, and what to check

**Rule.** When the user gave no photo and the slot needs one, get it in this order, and use the first way that works:

- (a) the user's own photo;
- (b) a stock-photo tool the agent has, such as an Unsplash connector, used first when it is present;
- (c) the direct image link from the photo's page on a free stock site (Unsplash, Pexels or Pixabay, under its free licence), downloaded into the project;
- (d) never get around a site's protection against automated requests. If (a) to (c) all fail, fall back to the exception of rule 3 (after 3 searches).

**Photos of people** (a portrait, an avatar, a team, a customer) are allowed from the same sources. They are tracked sample content (rule 16) with a credit (rule 15), and **no initials are needed**: a stock portrait fills an avatar or a portrait slot by itself. **On an Arabic page, pass a stock portrait for every avatar the block lets you fill** (testimonials and team Types take photos by person id, as the Type file says), instead of letting the block draw initials. This applies only to a Type that has an avatar or portrait prop; a Type with none draws initials or nothing, and its Type file says so, so there is nothing to pass. The reason for passing portraits on an Arabic page: the initials of a name that starts with the article "ال" read as a word ("لا"). A Type whose avatar has no photo prop (the Blog Cards author avatar, for one) draws initials by itself, and no portrait can be passed: its Type file says so; use it as it is, and do not edit the block for it. Check the avatars in the screenshot. **One photo is one person**: never use the same person's photo or name for two roles on a page (rule 16). Do not give a stock photo the name of a real person; the name is a fictional one (rule 16), and the closing message says the photos of people are stand-ins (rule 4).

Choose calm, unique and premium photos:

- **Calm**: warm, natural light, a clean composition, no clutter.
- **Unique**: not the first repeated search result, and not a familiar stock photo.
- **Premium**: restrained colours, real textures and close-up details, no heavy filters, and no staged corporate look.
- **Avoid** industrial or crowded scenes, and café chains or big stores.
- **Real photographs, not renders.** For projects (interiors, buildings, products) prefer real photographs over 3D renders and virtual staging (flat light, no real texture). Use a render only when no real photograph matches after your searches, and say so in the closing message (item 2 of rule 12).
- Text over the photo must stay clear (rule 21).

Never take a photo from a brand's or a company's own site. Before using a photo, look at it (open the image and see what is in it). Do not use a photo with overlaid text or a watermark. A brand mark that happens to appear inside a licensed stock photo is not a reason to reject it, and neither is a brand name in the photo's title or description on the stock site. Judge the photo by what is visible in it (text or a watermark). Check that the photo loads and fits the slot; the Type file gives the size when it is known. In your closing message, write which way you used for each photo: (a), (b) or (c).

**Why.** Stock sites block automated requests, and roundabout routes will not be available to a user's agent. Industrial photos make a small brand look like a big company. A photo from a brand's site is not licensed for the user, and a photo with text or a watermark carries someone else's words onto the page; a photo that does not load or fit leaves a hole in a finished block.

**Exception.** The user supplies the photo, or names another source they have the rights to (rule 3), or describes a different style (then follow their description). The size is not in the Type file for most slots yet (open gap in the Hero family guide); then check by looking at the result in the block.

## 15. Photo credit

**Rule.** For every stock photo used, write a comment line in the code, where the photo is used, in this format: `Photo: <title> by <name> on <site> <link>` (`// Photo: …` in code, `{/* Photo: … */}` in JSX). List the same in your closing message, one line per photo, in the message text (rule 12, item 2). Do not show the credit on the page unless the user asks.

**Why.** The page stays clean, and the user can still trace each photo to its source to check the licence or swap it.

**Exception.** The user asks for a visible credit, or the source the user chose requires one. Then show it on the page as well.

## 16. Sample content is the default: realistic, tracked, not visible

**Rule.** If the user gave data, use it. If not, **sample content is the default**: write realistic sample content in the page language, with no brackets and no visible marker, so the design looks complete. The agent may write dummy data and numbers freely, as tracked sample content:

- dates, including a last-updated date, and the current year;
- names of people (fictional);
- durations and process times ("takes about two hours", "twelve weeks"), the steps of a process, and done and current progress markers, as a design choice;
- a founding year and a company history, a team size and a count of places;
- discounts and offers, and a trial length (such as a 14-day free trial);
- ratings and review counts, and a "most popular" or "most requested" badge on a plan;
- prices, savings and totals, **consistent with each other**: the saving is a percentage the prices really give and is never rounded up, a total is the sum of its lines, and a count agrees with what is on the page. Check the sums with a script and list the result;
- counts of customers, teams or members (such as "12,000+ teams"), and figures, results and benchmarks (a customer-result headline such as "cut reporting time by a third", "measured across 900 teams", an uptime figure shown as a statistic);
- reply times and availability ("median first reply 2 min", "we reply within a day", an explicit promise such as "every application gets a reply in 5 days", an "online" dot, "back shortly", "24/7", opening hours), an uptime figure ("Uptime 99.9%"), and a newsletter cadence ("one email a month");
- a remembered state with a period ("Remember this device for 30 days"): sample content, tracked; the handler is not wired, and the closing message says so (rule 22);
- vacancies with pay and dates, benefits, an equal-opportunity text and a hiring process;
- statuses and states of a drawn product, and the strings of a drawn vendor product (rule 27);
- neutral addresses and hours, and sample e-mail addresses, phone numbers and identifiers in the reserved or fictional values of rule 25;
- stock photos of people (rule 14);
- a simple icon beside a logo the user gave as text (the name only): the agent may add one, as a tracked sample, and says so in the closing message (rule 12, item 7);
- posts on platforms (X and others) and app-store reviews, with fictional names;
- logos and named integrations: the marks and names of well-known companies as placeholders, or invented wordmarks when you have none (rule 4).

Keep a sample consistent with the page: a count agrees with its list, a total with its lines, and the same sample name keeps the same role. **A person appears once**: the same name or the same photo is never used for two roles on one page (the host and a post's author, a customer and a team member). Give each person their own name and photo.

**Still forbidden for the agent**, even as sample content:

- certification, compliance and security claims, and no health or legal claims (rule 5);
- legal text the user did not write: consent, privacy, terms, retention ("we keep applications for a year"), recording and unsubscribe notices (rule 23);
- a guarantee, a refund or cancellation terms ("30-day money-back guarantee", "cancel anytime", "free returns", "warranty") and a service-level agreement (the word "SLA"): they are terms, which only the user writes (rule 5);
- copy that says the block does something the code does not (rule 24);
- awards and superlatives ("Fortune 500", "#1", "the best"; a "most popular" badge on a plan is ordinary sample content, not a superlative claim), and real people (a real company appears only as a logo or an integration name, rule 4);
- Eastern Arabic digits: write Western numerals.

**All copy you write is sample content.** Headlines, intros, descriptions, plan names and lists, button labels and the year are sample like any value the user did not give. One `SAMPLE:` comment per prop group is enough (for example one for a plan's description, price and feature list, or one for all the FAQ items), and the closing message lists every group (rule 12). **The comments go in the page and component files as well as in the content file**: a value written in a page file (the social links, a rating, an icon, a figure) gets its own `SAMPLE:` comment there, one per prop group, even when the copy lives in a content file.

**Track it, and ask for the real data.** Tracking is mandatory but not visible. Put a `SAMPLE:` comment next to every sample value in the code (`// SAMPLE:` in code, `{/* SAMPLE: */}` in JSX), saying what it is and what the user should replace. In your closing message, list every sample value and where it is, **and say that these values are sample and must be replaced** (rule 4 gives the warning's words, including the logo line). Ask the user for the real data (rule 28); anything the user gives replaces the sample.

**Why.** Brackets spoil the design, but realistic figures, dates and reviews could be published by mistake, so they are tracked, the user is told, and the user is asked for the real values. Terms and legal text are different: a made-up guarantee or privacy line binds the user in law, so the agent leaves them to the user.

**Exception.** The user asks for visible markers (for example for a client review). Then write the markers where the user asks, and still keep the comments and the list.

## 17. Count characters with the count script

**Rule.** Count every text slot with the guide's script, not by eye and not with your own: `agent-guide/tools/count.mjs`. It runs with plain node (no packages), reads the limits in `agent-guide/limits/` (the Arabic limits for an Arabic page, the English ones otherwise) and counts with `Array.from(text).length`.

1. Write a small JSON file with the language and, for each block you placed (its registry name, the one in its install command), the props you filled, named as in the "Limits" table of its Type file. A text is a string, the items of a list are a list of strings (the longest is checked), and the number of items of a list slot is a number or the list itself:

   ```json
   {
     "language": "ar",
     "blocks": {
       "careers-open-roles-hairline-list": {
         "heading": "الوظائف المفتوحة",
         "roles[].title": ["مهندس واجهات أمامية", "مصمم منتجات"],
         "roles": 2
       }
     }
   }
   ```

   `node agent-guide/tools/count.mjs --template <registry-name>` prints such a file for a Type, with every prop of its family; delete the lines the Type does not have. A list of texts is also counted as items: when a Type limits the lines per list (features per plan, bullets per tab), give one list per parent, `"plans[].features": [["a", "b"], ["c", "d", "e"]]`, and the table has a row for the texts and a row for the count. Write the texts exactly as they are on the page (a text with a placeholder such as `{host}` is written with the placeholder filled). **Include every prop that holds text, the ones with no limit too, and every list you filled**: a row you leave out is a slot the table does not show. When the copy lives in a content file, a short script that reads that file and writes `texts.json` is the easy way and cannot drift from the page.
2. Run `node agent-guide/tools/count.mjs texts.json`. It prints one table, one row per slot: the longest text, its length, the limit, the number of items, the allowed range and a flag. The exit code is 1 when a text is over its maximum or under its minimum, or a list has too many or too few items.
3. Fix every flagged row (rule 2: shorten a heading, truncate a paragraph, or choose another Type, rule 6), run the script again, and **paste the final table, unchanged, into the text of your closing message** (rule 12, item 1). Sample content is text too.

A row marked "no limit" is a prop the limits file does not cover: it stays in the table and is not counted against anything.

**Why.** A count by eye is wrong for long text and for Arabic, a script of your own gets the slots and the language wrong, and the limits are the only thing that keeps the layout from breaking. The same table every time lets the user see at once that nothing is out.

**Exception.** None. If node cannot run, say so in the closing message and count with `Array.from(text).length` by another means, listing every slot in the same columns.

## 18. A Latin term inside Arabic text may go in `<bdi dir="ltr">`

**Rule.** When Arabic text contains a Latin term (a brand name such as Acme, or a product term such as V60 or French Press), wrapping it in `<bdi dir="ltr">` is optional. Wrap it when the neighbouring punctuation or digits could reorder it (a name next to a number, a year, a comma or a bracket), as the block's own Arabic copy does for numbers and names. In a slot typed `string`, which cannot hold an element, the paired Unicode isolates U+2066 (before the name) and U+2069 (after it) are an accepted way to isolate a Latin name.

**Why.** Without it, the neighbouring punctuation and numbers can reorder around the Latin text in a right-to-left line.

**Scope.** This holds for **Hero**, **FAQ** and **Footer**. For another family, read the installed code before relying on it.

- **Hero**, for the eyebrow slot: in the Hero Types that have an `eyebrow` slot (each Type file says so) the block renders the value as passed (`{label}` or `{eyebrow ?? copy.eyebrow}` inside a `<p>`, a `<span>` or plain), with no `bdi` around it. **The agent does it when a neighbour could reorder the name:** put the `<bdi dir="ltr">` inside the node you pass. No `bdi` wraps any `label` or `badge` slot either. The blocks wrap only figures, times, codes and similar values themselves (for example `statValue`, `stats[].value`).

**Exception.** A slot the Type file types as `string` (not `React.ReactNode`) cannot hold an element. Put U+2066 before and U+2069 after the Latin name, or pass the text as it is when no neighbour can reorder it, and say which in the closing message.

## 19. Always pass `locale`, equal to the page language

**Rule.** Always pass the `locale` prop, set to the page's language (`"en"` or `"ar"`). If the page's language is neither, pass the one nearest in direction (rule 7).

**Why.** In the code, `locale` only picks which language of default copy the block uses for every slot you did not pass; some of those slots are accessible names (play, pause, muted and controls labels), so a wrong `locale` leaves them in the wrong language.

**Exception.** A Type with no `locale` prop (none in Hero).

## 20. Arabic copy

**Rule.** Arabic text you write for the user is Modern Standard Arabic, with Western numerals (0 to 9, never Eastern Arabic digits). Button labels follow the style of the Type's own default copy: short verbs where the block's default labels are verbs (for example "احجز عرضًا", "شاهد الأعمال"), short nouns where its defaults are nouns ("إرسال", "دخول"). Never mix the two styles on one page. A Latin brand name or term stays in Latin letters; wrap it as rule 18 says when a neighbour could reorder it (optional otherwise). Sample person names on an Arabic page are fictional names written in Arabic script (rule 16). **A currency symbol** is the user's; if the user gave none, use `$` as Figma does, also on an Arabic page, with Western numerals.

**Why.** Fasla's own Arabic content is written this way, so the text the agent adds reads as one with the blocks' Arabic copy.

**Exception.** The user supplies the Arabic text, or asks for another register or for Eastern Arabic digits. Use what they gave and say so in the closing message.

## 21. Text over photos must be legible

**Rule.** When text (a label, a paragraph or buttons) sits over a photo, check in the screenshots (light and dark, at 390 and 1440 only: the narrowest and the widest, where the text sits closest to its photo and then farthest from it) that it is clear. If it is hard to read, change the photo before you finish (a lighter or more even-toned area under the text is the better choice), and say in your closing message what you changed and why. If the text is clear, say that you checked. If no text sits over a photo (the text is beside it or on its own card), say so in one line ("no text sits over a photo"). The line is item 3 of the closing message (rule 12).

**Why.** A photo that works without text can ruin the reading.

**Exception.** The user supplied the photo. Then only report that the text is hard to read, without changing the photo.

## 22. Never remove or hide a control because it is not wired yet, and never fake it

**Rule.** Anything the user may need stays visible, as the block draws it, even when nothing is wired behind it yet: a sign-in or sign-up form, login provider buttons, forgot-password and sign-up links, a quote card, a search box, a newsletter form, a picker, plan buttons that start a purchase, a "load more" button, a play button and the like. **Do not remove it, do not hide it** (not by editing the source, not by passing `null`, `""` or `[]` to it: those values are for a text slot whose Type file says it is hidden when empty, rule 13, and for nothing else), and do not write a handler that only pretends: no `setTimeout` that "succeeds", no fixed success message, no empty `onSubmit` that looks done. The user can wire it later. State clearly in your closing message, in its own paragraph (rule 12, item 5), that **the screen is not wired**, and name each control and handler left empty (for example `onSubmit`, `action.href`). If the project has a backend, wire it, and say what you wired.

**Why.** A control that is removed because the agent could not wire it is gone for a user who needed it, and a fake success is worse than a visible gap: the user ships a form that takes email addresses and sends them nowhere, or a pricing button that goes nowhere. Left visible and named, the gap is easy to find and to fill.

**Exception.** Two cases only. (1) The user asks to remove a control: then remove it, and say so. (2) A Type that needs something the agent cannot make (a video file): there, choose another Type, as the family guide says, and say so. "Choose another Type" is never the answer to a control that is merely unwired.

**A block that fakes a result by itself.** Some blocks show a result with no handler behind it: a form that shows its thank-you panel, an Admit button that removes a row, a toast that says "Recap shared". Leave the block as it is: do not edit the source to remove the behaviour and do not hide it (the same rule as above). Say so in **one sentence** in your closing message (for example: "Admit removes the row although no handler is wired."). This is accepted behaviour of the library, not a fix for the agent to make.

**A `#` address.** You never write `#` (or an empty `href`) as a link yourself. A `#` that a Type draws by default goes nowhere: leave it as drawn, so the control stays visible, list it in the closing message as not wired (item 5 of rule 12), and replace it only when the user gives the address. A link you must pass and the user did not give is a reserved sample address, tracked and listed (rules 16 and 25).

## 23. Legal text and terms are not sample copy

**Rule.** Unless the user wrote it, the agent does not write, even as sample content, legal text and notices: consent, privacy, confidentiality, **retention** ("we keep applications for a year", "data is deleted after 30 days"), recording and unsubscribe or opt-out lines ("I agree to the privacy policy", "reply STOP to opt out"), and terms of any kind.

Statuses, reply times (a promise included), availability, an uptime figure, a newsletter cadence, a remembered state with a period ("Remember this device for 30 days"), figures framed as measured or compared, and plan and pricing statements are sample content under rule 16: write them, track them and list them. A **remembered state** is not retention text: it names a feature, not what the user does with the user's data; as with any handler (rule 22), the closing message says it is not wired.

**The copyright line is not legal text**: the year, the user's name and "All rights reserved" ("جميع الحقوق محفوظة") may be written, as tracked sample content (rule 16). A privacy, terms or cookie notice is not part of it.

Where a Type always draws a legal slot, pass the user's text. Where the Type file says the slot is hidden when empty, pass an empty string. Otherwise never pass an empty string or `null`: write a label that names the slot and states nothing ("Privacy"), and ask the user for the text (rule 28).

**Why.** Rule 16 allows invented numbers and names. Legal text binds the user, and only the user can stand behind it.

**Exception.** The user wrote or pasted the line. Use it exactly, and do not strengthen it (rule 5).

## 24. Copy that describes behaviour the code lacks

**Rule.** When default copy says the block does something the code does not do ("Press ⌘ D to talk" with no key handler, "remembers these settings", "Most read" or "Sorted by newest" over lists in the order given, "generated automatically", "Every control works"), replace it with copy that claims no behaviour: a neutral label of what is shown ("Notes", "More posts"). The Type's family guide names the places.

A **sample state or figure** is not a behaviour claim: a reply time, an "online" dot, "back shortly", a status or a count shown as content is sample content under rule 16, tracked and listed. It becomes a behaviour claim only when the copy says the block itself does it ("updates live", "refreshes every minute", "sorted by newest").

**Why.** The line is a promise about the user's product that no code keeps.

**Exception.** The user says the user's product does it (a real shortcut, a real sort). Use their words, and the user wires the behaviour.

## 25. Sample identifiers and contact details point at no real party

**Rule.** A sample e-mail address, phone number, link, handle, room address or request id uses a reserved or fictional value: an address on `example.com` (`hello@example.com`), a phone number in a fictional range (`+1 555 0100` to `+1 555 0199`), a link on `https://example.com/...`, an id that cannot be mistaken for a real one (`REQ-000000`). Never Fasla's value (its address, number, handle, profile or room link) and never a real person's or company's. The values are tracked sample content (rule 16).

**Why.** The defaults in the blocks point at the vendor, and a real-looking number or address may belong to someone.

**Exception.** The user gave the value. A link the user did not give is still asked for where the family guide says so. A `#` address a Type draws by default is not a value you ship: it stays as drawn, goes nowhere, and is listed as not wired (rule 22).

## 26. A state computed at run time from sample data is allowed

**Rule.** A state a Type computes by itself from the data you pass (an "open now" badge from sample hours and the visitor's clock, a count from a list) is allowed with sample data. The sample data (hours, time zones, entries) are tracked sample content under rule 16: ordinary neutral hours. The closing message says that the state is computed from the sample values and which values to replace.

**Why.** The computation is real code; only the data is invented, so it is tracked like any other sample value.

**Exception.** The user gave the data: use it, and say the state follows it.

## 27. A drawn vendor product is filled with sample strings

**Rule.** A Type that draws a product inside the block (an app mock-up with file names, people, a chat transcript, a console, figures, progress bars or switches) is filled with sample strings, tracked under rule 16: invented product, file and people names, modest figures, statuses and progress values. The user's own strings replace them (rule 28). A mock-up that cannot be filled without a claim that rule 5 or rule 23 forbids (a security statement, a privacy line, a retention period) gets a neutral label for that string, or another Type. A switch or button the mock-up animates with no handler behind it is left as it is, with one sentence in the closing message (rule 22).

**Why.** The mock-up looks finished with sample strings, and every string is tracked, so none ships by mistake.

**Exception.** None.

## 28. Ask the user for the real data

**Rule.** Before building, the agent asks the user ONE short set of questions, and **the first two are the business name and the logo**, even when the user has already said "make anything I don't have sample data". That sentence says what to do with the data the user lacks; it does not say what the user has, and the name and the logo are the two things a page needs and the user most often has. After them, ask only what the chosen Types need: the texts, the prices and plans, the photos and the links. Say that for anything the user does not answer, you will build with sample data. Continue when the user answers or says to go on. **If there is no answer, or the session cannot ask, build with sample data (rule 16) and say so: in the closing message, the business name and the logo are sample, and the same questions are put there.** Anything the user provides replaces the sample, and the comment, the list and the count are updated.

**Why.** Sample data finishes the design, but only the user has the real name and logo. One question before building costs one answer; the same question after the page is built costs a second pass.

**Exception.** The user already gave the business name and the logo (in the request or in the project): ask only what is still missing. Nothing else lets you skip the question.

## 29. Install the way the setup says

**Rule.** Before the first install, check the setup in AGENTS.md: the Fasla init or theme, shadcn 3.0 or newer. Answer yes when shadcn asks to replace button.tsx and similar files, and use --yes --overwrite in CI. Use https only. If the setup is missing, tell the user which step is missing instead of writing the block by hand.

**Why.** The setup was tested on a real install. Answering no to a replaced file leaves the project broken; without --overwrite a CI install can stop halfway and still report success.

**Exception.** The user asks for the manual route (rule 11).

---

## 30. Every page has one h1

**Rule.** After you place the blocks of a page, check the page's headings in the browser (or `document.querySelectorAll("h1")`): there is exactly one h1. Most blocks start at an h2, so a page of such blocks has none. When a page has no h1, add one that is visually hidden (`sr-only`), first in the page's main content, with the page's title in the page's language, and say so in the closing message (rule 12, item 7). When a block already draws an h1, add nothing, and never add a second one.

**Why.** A page with no h1 has no title for a screen reader and for a search engine, and the blocks cannot give it one without becoming a different Type.

**Exception.** The user wants a visible page title: then pass it through the block that carries it, or write it as the visible h1.

## 31. Routing: the user's router first

**Rule.** When the page needs links between pages (a navbar, a 404, a footer), use the router the project already has. If it has none, build a minimal one (a path or hash check in one file, and plain links), never a `#` link, and say so in the closing message (rule 12, item 7): what you built, how the pages are reached, and that a static host needs a rewrite of every path to `index.html` when the pages use paths.

**Why.** A block is a bar or a page, not a router (the family guides say so), and a user who has a router must not get a second one.

**Exception.** The user names a router to install.
