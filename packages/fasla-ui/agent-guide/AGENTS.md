# Fasla UI: agent guide for blocks and atoms

Fasla agent guide v1.

You are working in a project that uses Fasla UI: blocks built from the atoms. This folder tells you how to place a block, fill it, and know when it is finished, and how to use the atoms underneath. It is not the library's own contributor guide.

## Read in this order

1. **This file**: where things are.
2. **[rules.md](rules.md)**: the rules you follow in the project. Read all of it once per task.
3. **[families/](families/)**: one file per block family (`families/hero.md`, `families/faq.md`, `families/footer.md` and the others): how to choose a Type, and what the family needs. **Before you install anything, read sections 2, 3 and 5 of the family file of every family you use** (2: choosing a Type, 3: the fixed parts and traps, 5: item counts). A Type file does not repeat the fixed parts, and the table of section 2 alone is not enough.
4. **[index.md](index.md)**: every Type with its install command, and every atom with its guide.
5. **[types/](types/)**: one file per Type, named by its registry name (`types/<registry-name>.md`). Read the Type file before you place or fill a block; its "Fixed parts" block points back to section 3 of the family file.
6. **[atoms/](atoms/)**: one file per atom (`atoms/button.md`). A Type file links the atoms it imports; read an atom's file before you use the atom yourself, or change how a block uses it.

`llms.txt` lists the same files in the llms.txt format.

## What a Type file gives you

A Type file holds:

- the component name, the import, and the **install command**;
- the **slots** (props and copy), with type, default and "hidden when empty";
- the **content limits** in English and Arabic (`limits/<family>.json`);
- the **sub-parts** (the item types and internal components) by name;
- the **atoms** the block imports, each linked to its file in `atoms/`, and the **breakpoints** from the code.

If a Type file and your memory disagree, the Type file wins. If a Type file and the installed source disagree, the installed source wins; say so.

## What an atom file gives you

The install command, the parts and how they nest, the props, the variants and sizes, every state the atom has (hover, keyboard focus, disabled, error, loading, open or closed, where it exists) and how to get each, accessibility, right to left, common mistakes and a short example. Atoms are installed from the Fasla registry, with the command in their file.

## The task, in short

1. **Ask first (rule 28).** Before building, ask the user ONE short set of questions: **the business name and the logo first, even when the user said "make anything I don't have sample data"**, then only the real data the chosen blocks need (the texts, the prices and plans, the photos, the links). Say: "if you do not have them I will build with sample data". Continue when the user answers or says to go on. If there is no answer, or the session cannot ask, build with sample data, and say in your closing message that the name and the logo are sample, with the same questions.
2. Find the block: [index.md](index.md), then the family file: **sections 2, 3 and 5 of every family you place, before you install** (the Type file does not repeat the fixed parts).
3. Install it with the command in its Type file. The command installs the CSS for dark bands (`theme-inverse`) by itself, for a Type whose file says "Needs the inverse tokens (`theme-inverse`): yes". Only when you added the flag `--no-install` (it makes the command print what it would install instead of installing it), or the command says it could not install the CSS, run this once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-inverse.json`.
4. Fill the slots. Check each text against its limit for the page's language, with the count script (rule 17).
5. Handle images, numbers, logos, testimonials, posts and reviews as [rules.md](rules.md) says: sample content is the default, tracked with `SAMPLE:` comments, and the real data replaces it as the user gives it. A screen that needs a backend is placed as it is and never faked (rule 22).
6. Check right-to-left, four widths (390, 768, 1024 and 1440), dark mode, the browser console, one h1 per page (rule 30) and every state of the atoms you changed. Rule 10 has the short method (a dev server on a free port that you stop by its process id, and one Playwright script); do not build your own tooling. Links between pages: the project's router, else a minimal one that you name (rule 31). Prefer a prop or a handler to editing a block's source (rule 1).
7. Before you finish, close every gap, then write the closing message as a **numbered checklist of seven items, every item in the text of the message itself** (never "in the command output"; rule 12 has the full wording; an empty item says "none"):
   1. **the table of counts**: write the texts you passed to a small JSON file and run `node agent-guide/tools/count.mjs texts.json`; fix every flagged row, run it again, and paste the final table, unchanged (rule 17);
   2. the photo credits, one line per photo with title, author, site and link, how each was got and what you searched for (rules 3, 14 and 15), with any render named;
   3. the legibility line of rule 21 (what you changed, or "no text sits over a photo");
   4. every sample value and every group of copy you wrote and where it is, prices and totals first (rule 16);
   5. every unwired control, by name and handler: nothing is removed or hidden because it is not wired (rule 22);
   6. **two separate lists**: (a) source edits, every edit to an installed block file, a removed class included, and (b) values passed as props (rule 12);
   7. everything you guessed (a hidden h1, a router, an icon beside a text logo), the console errors left open, and **where you checked**: the addresses, the four widths, light and dark, and what the console showed (rule 10).

   Then, if the page holds testimonials, posts, reviews, names or photos of people, the warning of rule 4 (and, for logos of real companies, the line "Sample logos of real companies: replace them before publishing."), and last the question "what do you want to replace?" with the list of what you need from the user (rule 28).

## Setup the project must already have

Once per project, before the first install (the same text is in every Type file):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It rewrites `components.json`.
- Existing shadcn/ui project: commit your changes first (`git add -A && git commit -m "Before Fasla"`), then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- Needs shadcn 3.0 or newer (tested with 4.23.0).

- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- In CI or any non-interactive run, use --yes --overwrite. Without --overwrite the install can stop halfway and still report success.
- Use https only.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

If the setup is missing, say so and stop; do not write the block by hand (rule 29).

## Facts to remember

- Direction comes from the page language, never from a guess.
- Many blocks size to their own width, not the screen's; some families (FAQ) follow the window through Tailwind's `md:` and `lg:` classes instead. Breakpoints are in each Type file, and the Type file says which. Installing a block does not set Tailwind's `screens`: check the project's own setting (rule 8).
- Colours and spacing come from the project's theme tokens. See the docs Installation page, "Inverse tokens", for the inverse ones.
- Name sub-parts by their exact names. Give the install command whenever you name a block.
- Pass props to an atom; do not write colour, radius or spacing by hand.
- If the guide is unclear, read the installed code.

## Atoms

The 35 atoms are what every block is built from. Each atom's file in [atoms/](atoms/) gives the install command, parts, props, variants and sizes, states, accessibility, right to left, common mistakes and an example. If an atom file and the installed source disagree, the installed source wins; say so. Rules when you use an atom yourself:

1. **Install with the command in the atom's file** (each atom's file prints it). Never write an atom by hand that the registry has. After the install the file is the project's: you may edit it, and you say what you changed.
2. **Pass props; do not write colour, radius or spacing by hand.** Pick `variant`, `tone`, `size` and `radius` where the atom has them.
3. **Every state the user can reach must work** (hover, keyboard focus, disabled, error, loading), set with the prop the atom's file names, never a colour class.
4. **An icon-only control needs an accessible name**; a field needs a label.
5. **Direction comes from the page language.** The atoms use logical properties: do not add `rtl:` classes, and do not flip a symmetrical icon.
6. **Text you write and names in examples** follow rules.md: sample text is tracked with a `SAMPLE:` comment, never a legal text or a guarantee, and addresses are fictional (`name@example.com`).
7. **Check before you say it is done:** right to left, a phone width, dark mode, and every state the atom has.

## What is here

| Path | What |
| --- | --- |
| `AGENTS.md` | this router |
| `rules.md` | the rules |
| `families/<family>.md` | one guide per block family |
| `limits/<family>.json` | content limits per family, English and Arabic |
| `tools/count.mjs` | the count script (rule 17): counts your texts against the limits and prints the table for your closing message |
| `types/<registry-name>.md` | one file per block Type |
| `atoms/<atom>.md` | one file per atom |
| `templates/<name>.md` | one guide per template, with its own rules |
| `index.md`, `llms.txt` | indexes of the blocks and the atoms |
