/**
 * The prompt the landing page's "Copy prompt" button puts on the clipboard.
 *
 * One constant, in English in both locales: agents follow English instructions
 * best, and the commands are English anyway. Only open-source commands, as the
 * CLI publishes them (0.8.0 or later, which has the flags that skip the prompts): the CLI does not check a license key, so nothing here
 * mentions licenses or premium blocks. No secrets, no private URLs.
 * Step 3 is the one shadcn command, with the full registry URL (the host the init entry points at).
 *
 * tests/agent-prompt.test.mjs holds every command in here to the CLI's own.
 */
export const agentPrompt = `Set up Fasla in this project. Fasla is an Arabic-first, RTL-ready React component library built on shadcn/ui and Tailwind CSS (docs: https://fasla.smicolon.com).

1. Check that this is a React (18 or 19) and Tailwind CSS (3.4 or 4) project, such as Next.js or Vite, and tell me what you find.
2. Ask me which theme I want: "fasla" (Fasla's own colours, for a project without colours of its own) or "brand" (keep my project's colours). Then initialize without prompts: run \`npx @smicolon/fasla-ui@latest init --yes --path src/components --style default --theme <my choice>\` (use \`--path components\` if the project has no src folder; \`--path\` is the components folder and the CLI adds \`ui\` itself). Never wait for interactive prompts. If you get an error that lists flags, add them and run again: nothing is written on that error. Then read the "What init did" list and tell me what changed.
3. Install the free Fasla agent guide: run \`npx shadcn@latest add https://fasla.smicolon.com/r/agent-guide.json --yes\`. It adds an agent-guide folder to the project. Read agent-guide/AGENTS.md before you add, change or fill any Fasla component. If the command fails, continue without it and tell me.
4. Run \`npx @smicolon/fasla-ui@latest list\`, then add the components I ask for, for example \`npx @smicolon/fasla-ui@latest add button --yes\`, and import them from the path the CLI prints.
5. Fasla copies component source into my project, so I can edit the files freely.
6. Use CSS logical properties (margin-inline-start, not margin-left) and keep both LTR and RTL working. Set dir="rtl" on the root for Arabic pages.
7. Do not change my existing components unless I ask, and show me your plan before you install anything.

Ask me which components I want first.`
