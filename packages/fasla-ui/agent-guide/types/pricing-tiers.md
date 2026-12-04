# Pricing Pricing Tiers

## Component

- Component: `PricingTiers`
- Registry name: `pricing-tiers`
- Import: `import { PricingTiers } from "@/components/blocks/pricing-tiers"` (the `@/` alias is the project's; use the path the install command prints)
- Also exported: `pricingTiersCopy` (the default copy, English and Arabic), `PricingTiersPlan`
- Source in the registry: `registry/blocks/pricing-tiers/PricingTiers.tsx`
- Description: Three plan cards under a Monthly and Yearly toggle that swaps every price, with the recommended plan tinted.

## Install

```bash
npx @smicolon/fasla-ui@latest add pricing-tiers
```

- Needs no `components.json` registry entry: the command reads the Fasla registry
- Components it needs: `badge`, `tabs`, `pricing` (the install brings them with the block)
- npm packages it needs: none
- Needs the inverse tokens (`theme-inverse`): no
- Manual route (copying the source by hand), what to install first: `npx shadcn@latest add https://fasla.smicolon.com/r/badge.json https://fasla.smicolon.com/r/tabs.json https://fasla.smicolon.com/r/pricing.json`

Setup, once per project (the same for every block):

- New project: run `npx @smicolon/fasla-ui@latest init` first. It writes `components.json` and the Fasla theme.
- Existing shadcn/ui project: commit your changes first, then add the Fasla theme once: `npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json`.
- If shadcn asks to replace files such as button.tsx, answer yes: these are the Fasla versions that the blocks need. Answering no breaks the project.
- If the project uses Base UI and its code passes `render` or `nativeButton` to Button, change those calls to `asChild` with Fasla's Button.

## Fixed parts

Read section 3 of [the Pricing family guide](../families/pricing.md) before you install: a Type file does not repeat the fixed parts, the traps and what to do about them.

The rows of that section that name this Type:

- **A plan button with no `href` and no handler does nothing**. Use an `action.href` (the sign-up address) or wire the Type's handler only when the user gave it. If the user gave neither, the plan buttons are the block's purpose: place the block as it is, leave them visible and unwired, **say clearly in your closing message that the plan buttons are not wired**, and **never write a handler that fakes success** (rule 22). Do not invent an address and do not use `#`.

## Slots

Content the block takes. Every `PricingTiersProps` field below marked "from the default copy" is a `PricingTiersCopy` field, so the block renders with Figma's English or Arabic text until you pass your own.

| Slot | Type | Required | Default | Hidden when empty | Limit | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `eyebrow` | `React.ReactNode` | optional | from the default copy | yes | Badge label, applied by name | The Soft badge above the heading. Hidden when empty. |
| `heading` | `React.ReactNode` | optional | from the default copy |  | Heading | The section's heading, an `h2`. |
| `description` | `React.ReactNode` | optional | from the default copy |  | Supporting paragraph | The line under the heading. |
| `billingLabels` | `Record<PricingTiersBilling, string>` | optional | from the default copy |  |  | The toggle's two labels. |
| `saving` | `React.ReactNode` | optional | from the default copy | yes | Badge label, applied by name | The Soft Success badge beside the toggle. Hidden when empty. |
| `plans` | `PricingTiersPlan[]` | optional | from the default copy |  | Plan name (repeats) (`plans[].name`); Plan description (repeats) (`plans[].description`); Price (repeats) (`plans[].price`); Billing note (`plans[].note`); Feature line (repeats) (`plans[].features`); Feature lines per plan (`plans[].features`); Button label (`plans[].action.label`); Badge label (`plans[].badge`); Plans (items) | The plans, in reading order. |
| `locale` | `"en" \| "ar"` | optional |  |  |  | Which language the default copy is in. The page's `dir` sets the direction. |
| `billing` | `PricingTiersBilling` | optional |  |  |  | The billing cycle shown, to control the toggle. |
| `defaultBilling` | `PricingTiersBilling` | optional | "yearly" |  |  | The billing cycle shown first. |
| `onBillingChange` | `(billing: PricingTiersBilling) => void` | optional |  |  |  | Called when the toggle switches. |
| `onPlanSelect` | `(planId: string, billing: PricingTiersBilling) => void` | optional |  |  |  | Called with the plan's `id` when a button without an `href` is pressed. |

Props `extends Omit<React.HTMLAttributes<HTMLElement>, "title">, Partial<PricingTiersCopy>`

## Limits

| Slot | Limit slot | English | Arabic |
| --- | --- | --- | --- |
| `heading` | Heading (required) | 3–8 words · up to 48 characters · measured 13–38 | 2–9 words · up to 55 characters · measured 8–44 |
| `description` | Supporting paragraph (required) | 7–22 words · up to 138 characters · measured 32–110 | 5–24 words · up to 130 characters · measured 24–104 |
| `plans[].name` | Plan name (repeats) (required) | 1–2 words · up to 13 characters · measured 4–10 | 1–2 words · up to 10 characters · measured 5–8 |
| `plans[].description` | Plan description (repeats) (in its only layout) | 4–15 words · up to 104 characters · measured 29–83 | 3–16 words · up to 90 characters · measured 26–72 |
| `plans[].price` | Price (repeats) (required) | up to 6 characters · measured 2–3 | up to 6 characters · measured 2–3 |
| `plans[].note` | Billing note (in its only layout) | 2–6 words · up to 45 characters · measured 14–36 | 4–7 words · up to 33 characters · measured 17–26 |
| `plans[].features` | Feature line (repeats) (required) | 1–6 words · up to 35 characters · measured 7–28 | 1–6 words · up to 36 characters · measured 5–29 |
| `plans[].features` | Feature lines per plan (required) | drawn as 5 lines, no cap in the code | drawn as 5 lines, no cap in the code |
| `plans[].action.label` | Button label (required) | 1–4 words · up to 25 characters · measured 5–20 | 1–4 words · up to 29 characters · measured 5–23 |
| `plans[].badge` | Badge label (optional) | 1–4 words · up to 21 characters · measured 7–17 | 1–5 words · up to 26 characters · measured 7–21 |
| `saving`, `eyebrow` | Badge label (optional, applied by name) | 1–4 words · up to 21 characters · measured 7–17 | 1–5 words · up to 26 characters · measured 7–21 |
| `plans` | Plans (items) (optional) | drawn as 3 items, no cap in the code | drawn as 3 items, no cap in the code |

Items: `plans`: drawn as 3, no cap in the code (advisory, not a limit).

Slots with no documented limit: `billingLabels`, `billing`, `defaultBilling`, `onBillingChange`, `onPlanSelect`.

Not carried by any Pricing Type: Eyebrow. The optional Eyebrow has no limit row of its own. In Pricing Tiers it takes the Badge label limit by name.

The English figures cover the English variants only; Arabic runs longer in some slots and shorter in others, so the Arabic column carries its own measurements.

## Sub-parts

### `PricingTiersPlan`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` | Passed to `onPlanSelect`. |
| `name` | `React.ReactNode` |  |
| `description`? | `React.ReactNode` |  |
| `price` | `Record<PricingTiersBilling, React.ReactNode>` | The price for each billing cycle, as the toggle shows it. |
| `unit`? | `React.ReactNode` | What the price is per, `/user/mo`. |
| `note`? | `Record<PricingTiersBilling, React.ReactNode>` | The line under the price, for each billing cycle. |
| `badge`? | `React.ReactNode` | A Solid badge beside the name, "Most popular". |
| `highlighted`? | `boolean` | The plan you recommend: the tinted card with the Solid button. |
| `action` | `PricingAction` |  |
| `featuresLabel`? | `React.ReactNode` | The short label above the features. |
| `features` | `React.ReactNode[]` |  |

Types this file imports from the shared `pricing` item (defined there, not here):

### `PricingAction`

A plan's button: a link when it has an `href`, a button that calls `onPlanSelect` when it hasn't.

| Field | Type | Notes |
| --- | --- | --- |
| `label` | `React.ReactNode` |  |
| `href`? | `string` |  |

## Atoms it imports

- the shared `pricing` item: `Figures`, `PricingActionButton`, `PricingHeader`, `PricingPlanCard`, `PricingSection`, `PricingAction`
- [`badge`](../atoms/badge.md): `Badge`
- [`tabs`](../atoms/tabs.md): `Tabs`, `TabsList`, `TabsTrigger`

## Breakpoints

The block sizes itself by its own width (a container query), not by the window's.

- `@container(min-width:40rem)`: 640px, Figma's Tablet
- `@container(min-width:64rem)`: 1024px, Figma's Desktop
