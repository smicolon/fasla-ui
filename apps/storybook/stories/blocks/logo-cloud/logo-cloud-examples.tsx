import { brandLogos, type Brand } from "./brand-logos"

/*
 * What the Logo Cloud stories pass each free Type: the logos no block ships,
 * the marks Figma shows for that Type, in its LTR order; the same order serves
 * Arabic, as the page's direction does the mirroring. Built once, when the
 * module loads, never inside a render: Storybook's source snippet walks an
 * element made during a render until the stack overflows.
 */

/** The twelve marks Figma's light grids show. */
const TWELVE: Brand[] = ["google", "amazon", "hubspot", "walmart", "microsoft", "fedex", "airbnb", "adobe", "shopify", "paypal", "huawei", "netflix"]

const example = () => ({
  "logo-cloud-centered-caption-row": { logos: brandLogos(TWELVE.slice(0, 6)) },
  "logo-cloud-heading-grid": { logos: brandLogos(TWELVE.slice(0, 8)) },
})

export const LOGO_CLOUD_EXAMPLES = { en: example(), ar: example() }
