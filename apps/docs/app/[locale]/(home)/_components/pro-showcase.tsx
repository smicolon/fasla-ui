import Link from "next/link"
import { getLocale, getTranslations } from "next-intl/server"
import { Badge } from "@fasla-ui/ui/badge/badge"
import { Button } from "@fasla-ui/ui/button/button"
import { freeCount } from "@/lib/free-blocks"
import { cn } from "@/lib/utils"
import { ArrowEndIcon } from "./icons"
import { landingLinks } from "./links"
import { ProTemplateRail } from "./pro-template-rail"
import { SectionHead, Stroked } from "./section-head"

/**
 * The Fasla Pro showcase on the home page: the block families and the
 * templates, shown as pictures. The blocks and templates themselves are part
 * of Fasla Pro and are not in this repository. Each block card opens its own
 * page: a family in code its family page (with the Free blocks switch alone,
 * its free Types), a card with no code its own Coming soon page; "Browse all
 * blocks" opens the Free blocks page. With the switches off they open Coming
 * soon (links.ts).
 *
 * Each picture exists per language and theme in public/landing/pro/, named
 * `<section>-<item>-<en|ar>-<light|dark>.webp`. The language is chosen on the
 * server; the theme by CSS on the `dark` class, so only the visible one loads.
 */

/** A picture in both themes: the light one, and the dark one under `.dark`. */
export function ThemedPicture({
  base,
  width,
  height,
  className,
}: {
  /** The file name without the theme and extension: `blocks-hero-en`. */
  base: string
  width: number
  height: number
  className?: string
}) {
  const img = "block h-auto w-full"
  return (
    <>
      {/* Static export: plain pictures, sized by their width and height. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/landing/pro/${base}-light.webp`} alt="" width={width} height={height} loading="lazy" decoding="async" className={cn(img, "dark:hidden", className)} />
      {/* Static export: plain pictures, sized by their width and height. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/landing/pro/${base}-dark.webp`} alt="" width={width} height={height} loading="lazy" decoding="async" className={cn(img, "hidden dark:block", className)} />
    </>
  )
}

/**
 * The block families, in order: [message key, file name, block count, new
 * this release]. The count is the number of Types the family has in code
 * (preview host manifest, 2026-11-30). The families with free Types come
 * first, then Video Call (code, no free Type), then the cards with no block
 * code, which have 0 and show the Coming soon badge's words instead of a count.
 */
const FAMILIES: [string, string, number, number][] = [
  ["hero", "hero", 29, 2],
  ["feat", "features", 27, 0],
  ["gallery", "gallery", 22, 3],
  ["auth", "auth", 26, 0],
  ["faq", "faq", 26, 0],
  ["err", "error", 28, 0],
  ["nav", "navbar", 17, 0],
  ["pricing", "plans", 5, 0],
  ["footer", "footer", 33, 0],
  ["blog", "blog", 21, 0],
  ["careers", "careers", 11, 0],
  ["contact", "contact", 23, 0],
  ["how", "howitworks", 24, 0],
  ["social", "socialproof", 23, 0],
  ["team", "team", 14, 0],
  ["logos", "logocloud", 22, 0],
  ["about", "about", 19, 0],
  ["video", "videocall", 14, 0],
  ["ban", "banners", 0, 0],
  ["price", "pricing", 0, 1],
  ["checkout", "checkout", 0, 0],
  ["order", "order", 0, 0],
  ["dash", "dashboard", 0, 2],
  ["prod", "product", 0, 0],
  ["chat", "chat", 0, 0],
  ["ai", "assistant", 0, 1],
  ["cal", "calendar", 0, 0],
  ["toast", "toast", 0, 1],
]

/** The block family behind a card's file name, for its count of free Types. */
const FREE_FAMILY: Record<string, string> = {
  hero: "hero",
  features: "features",
  gallery: "gallery",
  auth: "authentications",
  faq: "faq",
  error: "error-state",
  navbar: "navbar",
  plans: "pricing",
  footer: "footer",
  blog: "blog-cards",
  careers: "careers",
  contact: "contact-us",
  howitworks: "how-it-works",
  socialproof: "social-proof",
  team: "team",
  logocloud: "logo-cloud",
  about: "about",
}

/** Narrower screens show fewer cards: twelve below 1180px, eight below 860px, four below 640px. */
const hideFrom = (i: number) =>
  cn(i >= 12 && "max-[1180px]:hidden", i >= 8 && "max-[860px]:hidden", i >= 4 && "max-[640px]:hidden")

/** Keeps a count left to right inside Arabic copy. */
const ltr = (chunks: React.ReactNode) => <bdi dir="ltr">{chunks}</bdi>

/**
 * "Blocks for every page, in both directions." Four columns of block
 * families, then three, two and one. The last row fades into the page under
 * "Browse all blocks".
 */
export async function ProBlocksShowcase() {
  const locale = await getLocale()
  const t = await getTranslations("landing.blocks")
  const soon = await getTranslations("landing.soon")

  return (
    <section id="blocks" aria-labelledby="bl-h" className="py-[var(--l-section)]">
      <div className="l-wrap">
        <SectionHead id="bl-h" center title={<Stroked text={t("title")} />} lede={t("lede")} />

        <div className="relative">
          <ul className="grid grid-cols-4 gap-5 max-[1180px]:grid-cols-3 max-[860px]:grid-cols-2 max-[860px]:gap-4 max-[640px]:grid-cols-1">
            {FAMILIES.map(([key, file, count, fresh], i) => (
              <li key={key} className={hideFrom(i)}>
                <Link
                  href={landingLinks.card(locale, key)}
                  className="block overflow-hidden rounded-xl border border-transparent bg-muted transition-colors duration-300 hover:border-border hover:bg-[color-mix(in_oklch,var(--muted)_70%,var(--border))] focus-visible:outline focus-visible:outline-2 focus-visible:outline-foreground dark:bg-card"
                >
                  <div className="p-3">
                    <div className="aspect-[4/3] overflow-hidden rounded-md bg-background">
                      <ThemedPicture base={`blocks-${file}-${locale}`} width={542} height={407} className="size-full object-cover" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-0.5 px-4 pb-4 pt-1">
                    <div className="flex min-w-0 items-center gap-2">
                      <h3 className="min-w-0 truncate text-lg font-semibold leading-[1.4] tracking-[-0.01em] rtl:font-bold rtl:tracking-normal max-[640px]:text-[17px]">
                        {t(`families.${key}`)}
                      </h3>
                      {fresh > 0 && (
                        <Badge variant="soft" tone="warning" size="md" className="shrink-0 text-[13px]">
                          {t.rich("new", { num: String(fresh), n: ltr })}
                        </Badge>
                      )}
                    </div>
                    <small className="text-sm font-medium text-muted-foreground">
                      {count > 0
                        ? // The free count shows only with the Free blocks switch on (written out, so the bundler folds it).
                          process.env.NEXT_PUBLIC_FREE_BLOCKS === "1" && freeCount(FREE_FAMILY[file] ?? "") > 0
                          ? t.rich("countFree", {
                              count,
                              num: String(count),
                              free: freeCount(FREE_FAMILY[file] ?? ""),
                              freeNum: String(freeCount(FREE_FAMILY[file] ?? "")),
                              n: ltr,
                            })
                          : t.rich("count", { count, num: String(count), n: ltr })
                        : soon("badge")}
                    </small>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          {/* The last row fades into the page. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-0.5 -bottom-0.5 h-[18%] bg-[linear-gradient(to_bottom,transparent,var(--background)_78%)] max-[640px]:h-[16%]"
          />
        </div>

        <div className="relative z-[1] -mt-16 flex justify-center">
          <Button asChild size="lg" className="h-12 rounded-[10px] px-[22px] text-[15px]">
            <Link href={landingLinks.blocks(locale)}>
              {t("all")}
              <ArrowEndIcon />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

/**
 * "Templates, on their way." (with the Free blocks switch: "Templates,
 * starting with Mahaam.") Six example sites in a rail that runs
 * past the page edge; on hover each card scrolls through its page.
 */
export async function ProTemplatesShowcase() {
  const t = await getTranslations("landing.templates")

  return (
    <section id="templates" aria-labelledby="tp-h" className="pb-[var(--l-section)]">
      <div className="l-wrap">
        {/* With the Free blocks switch Mahaam is free and live, so the title and lede say so (written out, so the bundler folds it). */}
        {process.env.NEXT_PUBLIC_FREE_BLOCKS === "1" ? (
          <SectionHead id="tp-h" center title={<Stroked text={t("titleFree")} />} lede={t("ledeFree")} />
        ) : (
          <SectionHead id="tp-h" center title={<Stroked text={t("title")} />} lede={t("lede")} />
        )}
      </div>
      <ProTemplateRail />
    </section>
  )
}
