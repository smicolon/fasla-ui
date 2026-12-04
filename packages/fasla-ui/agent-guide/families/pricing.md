# Pricing family guide

---

## 1. What the family is for

Pricing is the block family for the part of a page where visitors **compare plans and choose one**: the plans, what each costs, what each includes and the action that starts it.

- The plans, prices and features in the layouts are **invented sample content**, there to be replaced.
- The block exists because a pricing section built from scratch for each launch prices, labels and lays out the plans differently every time.
- **Do not use these blocks to take a payment.** Nothing in them takes a payment. The buttons start whatever the user wires (section 5).

**Default copy that claims something.** The sample copy in every layout is in English and Arabic and is replaced (rule 13). None of it names Fasla, so rule 13's Fasla warning does not apply here. Read the following as claims or commitments the user must not inherit:

- **Wording about a free tier**: `pricing-tiers` says "Start free" in its default intro although none of its three plans is free.
- **A ranking**: the badges "Most popular" and "Recommended" mark one plan as the one most people pick.

**Allowed and forbidden here (rules 5 and 16).**

| Allowed, as tracked sample content | Forbidden, even as sample content |
| --- | --- |
| Plan names, prices, units, discounts and offers, the saving badge, the struck-through old price, a free-trial **length** ("14-day free trial"), totals and the renewal date, a "Most popular" or "Recommended" badge on one plan. Support hours and reply times as sample values ("24/7 chat support", "reply within a day"), and an uptime figure shown as a statistic ("99.9% uptime"), tracked | A certification or compliance row (SOC 2, ISO), a security claim ("256-bit encryption", "secure checkout"), a service-level agreement written as a promise (the row "Uptime SLA 99.9%") |
| A currency symbol: the user's, else `$` as in Figma, with Western numerals, also on an Arabic page (rule 20) | A guarantee or cancellation terms ("30-day money-back guarantee", "cancel anytime"), "no hidden fees", "no credit card required" |

**What the agent writes in these places.** Write the user's own plans, prices and features when given. When the user gave none:

- **Support hours, reply times and an uptime figure** ("24/7 chat support", "reply within a day", "99.9% uptime") are tracked sample content (rule 16): write them as plain values, with a `SAMPLE:` comment, and list them in the closing message.
- Ask the user for their real plans and prices in the closing message: the sample figures are a layout, not an offer, and must be replaced (rule 16).
- **A trial** is a tracked sample offer: write its length ("14-day free trial") and no condition about cards or cancelling.

---

## 2. Choosing a Type

Start from **how many plans the user sells**, then from how many features differ between plans.

How to read the table:

- **When to use** comes from the Type's header comment in code, the group from blocks.ts and the Do's and don'ts (plan counts).
- **Key constraint** is from the Type file and the code.
- **Alternative** is the nearest Type with a similar structure.
- **Media**: none. No Pricing Type has a photo slot; there is no photo to find, credit or check (rules 3, 14, 15 and 21 do not apply).
- **Plans (Figma ships)**: counted in the code; English and Arabic are equal.
- **Data beyond the plans**: what the user must supply besides the plans' text. With no data from the user it is sample content (rules 13 and 16).
- **Structure**: see section 5.

These are selection guidance. If your content needs something else, choose by the constraints and say why in your closing message.

| Type | When to use (group) | Key constraint | Alternative | Media | Plans (Figma ships) | Data beyond the plans | Structure |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Pricing Tiers `pricing-tiers` | Three plans as cards with a Monthly / Yearly toggle. Prices in the thousands fit. | **The toggle is always drawn** (it cannot be hidden): sell one billing cycle with another Type. Each plan needs a price and a note for both cycles. Opens on Yearly. `onPlanSelect` or an `action.href` on a plan only when the user gave the handler or the address (section 5). |  | none | 3 plans × 5 features | billing labels, the saving badge, a link or handler per plan | list (plans), list (features), interactive (billing toggle) |

---

## 3. Composition rules

What the design says, translated for code:

- **One Type per section.** The design shows each layout as the whole pricing section; place one Pricing block per page section.
- **Recommend at most one plan**, with one badge: `highlighted` on one plan and a `badge` on it only.
- **The shared item.** Every Pricing Type imports the shared item `pricing` (`pricing/pricing.tsx`, which the install brings): `PricingSection` (the query container and the 1280px column), `PricingHeader` (eyebrow badge, `h2`, paragraph), `PricingPlanCard`, `PricingPrice`, `PricingFeatureList`, `PricingRule`, `PricingActionButton` and `Figures`. Its `PricingAction` is `{ label, href? }`: **with an `href` the button is a link; without one it is a button that calls the Type's handler, and with no handler it does nothing.**
- **Prices are text.** The code does no number or currency formatting (no `Intl`, no `toFixed`): you type `$24`, `24 ر.س` or `€24` as the string you want shown, and the same for every total and discount. `Figures` wraps each figure of a string in `<bdi dir="ltr">`, so numbers stay in order inside Arabic text.
- **No Type needs `theme-inverse`.**

**Composition manifest** (Figma's components, and where the code has them):

| Figma component | In code |
| --- | --- |
| Icon library (check, minus, shield-check; 58 instances) | `lucide-react` (`Check`, `Minus`, `ShieldCheck`) |

Follow the code where it differs from the design: the design lists a Separator atom, but no Pricing item depends on a `separator` component; the shared item draws its own hairline and says to swap it once the library has one.

| Fixed part | Where | What the agent does |
| --- | --- | --- |
| **A plan button with no `href` and no handler does nothing** | `pricing-tiers` | Use an `action.href` (the sign-up address) or wire the Type's handler only when the user gave it. If the user gave neither, the plan buttons are the block's purpose: place the block as it is, leave them visible and unwired, **say clearly in your closing message that the plan buttons are not wired**, and **never write a handler that fakes success** (rule 22). Do not invent an address and do not use `#`. |

Not present in any Pricing Type (checked): a logo, a `#` link, a year or a name written in code outside the default copy, a status dot, a photo.

---

## 4. Content limits

The limits are in [../limits/pricing.json](../limits/pricing.json) and in each Type file's Limits table. Do not copy them here.

- **Slots with a limit:** heading, supporting paragraph, plan name, plan description, price, billing note, feature line, button label and badge label (nine rows; each a maximum in characters with a words range). Every Figma row holds **one** range.
- **Joined by name.** Figma names the slot, not the prop. The guide applies a limit by the code's slot name (for example `plans[].name` to Plan name).
- **Arabic differs from English:** the heading ceiling is 55 characters in Arabic (48 in English), the paragraph 130 (138), the plan name 10 (13), the plan description 90 (104), the billing note 33 (45), the feature line 36 (35), the button label 29 (25) and the badge 26 (21). Use the limit of the page's language (rule 17).
- **No limit:** the eyebrow (Figma lists it but gives it no row), the unit, the saving badge text beyond the Badge label row and every accessible label. List them as "no limit" in the table of counts (rule 17).

---

## 5. Item counts

**General rule** (rule 6): a count outside what the block was drawn for is handled by structure.

| Type | The list | Figma ships | What the code does | Class |
| --- | --- | --- | --- | --- |
| `pricing-tiers` | `plans` | 3 | renders every plan passed (`plans ?? copy.plans`, then `map`); one row on Desktop (columns share the width), two to a row on Tablet with an odd last card across the full width, one column on phones | list |
| `pricing-tiers` | each plan's `features` | 5 | renders every line | list |

**What to do when a count is outside the documented range:**

- **Fewer than three features per plan, or more than eight**: add or remove lines; check that neighbouring cards still line up.

**Interactive behaviour** (state and handlers, and what each Type does with none):

| Types | State and handlers | What the Type does with no handler | What the agent does |
| --- | --- | --- | --- |
| `pricing-tiers` | State: `billing` (`"monthly"` or `"yearly"`; starts on `defaultBilling`, default `"yearly"`); props `billing`, `defaultBilling`, `onBillingChange(billing)`, `onPlanSelect(planId, billing)` | The toggle works (it swaps every price and note); a plan button with no `href` and no `onPlanSelect` does nothing. Nothing is computed: the saving badge is typed text. | Use an `action.href` or wire `onPlanSelect` (with the chosen cycle) only when the user gave the address or the handler; otherwise leave the plan buttons visible and unwired and say so in the closing message (rule 22). Never invent a `#` link or a handler that fakes success. Leave the toggle's state alone unless the user's page needs to know the cycle (`onBillingChange`). Type the saving from the prices. |

---

## 6. Responsive notes

- **The section's own padding follows the window** (`md:` and `lg:` prefixes on the section: `md:px-6 md:py-16 lg:px-20 lg:py-24`) and the column is at most 1280px wide. A block in a narrow column can therefore change its padding at the screen's width: check the block in the page, not alone. For these prefixes, read the project's Tailwind `screens` setting.
- **Direction and language.** `locale` only chooses the default copy, and no Pricing Type reads it for anything else (checked: every other mention is a comment). Pass `locale` equal to the page language (rule 19) and the page's `dir` sets the direction. **`bdi` (rule 18):** no Pricing Type writes a `bdi` around text you pass, except that the shared `Figures` helper wraps each figure inside any string you pass for a price, a total or a note in `<bdi dir="ltr">`; wrap a Latin plan or brand name inside Arabic text yourself.

---

## 7. "How to use it", translated for code

Figma's seven steps, and what the agent does:

| Figma step | For code |
| --- | --- |
| Drag Pricing in from Assets | Run the install command of the Type (`npx @smicolon/fasla-ui@latest add <registry-name>`); it brings the shared `pricing` item and the atoms |
| Choose the layout from Type | Choose the Type by plan count (section 2) |
| Set Breakpoint to match your frame | Nothing to set: the block follows its own width (section 6) |
| Leave Direction on LTR; switch to RTL only for Arabic | Set the page's `dir` to `rtl` for Arabic, pass `locale="ar"`, never flip by hand |
| Replace the sample plans and prices | Pass your own `plans`, with prices as the strings you want shown; compute every total by script; the sample figures are tracked under rule 16 |
| Set the button labels on the Button | Set each plan's `action.label` , with an `href` or a handler |
| Check your copy against Content limits | Count every text with a script against the page's language (rule 17), then check Tablet and phone widths |

Figma's Do's and don'ts, and what they mean in code:

| Figma rule | For code |
| --- | --- |
| Recommend one plan at most, one badge | `highlighted` and `badge` on one plan only |
| Make the saving match the prices (yearly $24 and monthly $29: "Save 17%") | Compute the percentage by script from the prices you pass and round it **down**; never type a percentage first |
| Switch Breakpoint for each screen size | Check the block at the Tablet and phone widths of its own container (section 6) |
| Switch Direction to RTL for an Arabic page | Page `dir="rtl"` and `locale="ar"` |
| Don't add or remove plan cards by hand | Add or remove entries in the data, not in the JSX; the layout follows the data (section 5) |
| Don't flag more than one plan | One `badge`, one `highlighted` |
| Don't round a saving up | As above: round down |
| Don't scale a Desktop variant into a phone frame | Do not scale or transform the block; the container query stacks it |
| Don't mirror an English variant by hand | Do not flip with a transform; the block mirrors from the page `dir` |
