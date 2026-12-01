import { getTranslations } from "next-intl/server"
import { Badge } from "@fasla-ui/ui/badge/badge"
import { FaslaComma } from "./fasla-mark"
import { DotIcon } from "./icons"
import { LandingFooter } from "./landing-footer"
import { LandingNav } from "./landing-nav"
import { FlipSettled } from "./locale-flip"
import { WaitlistForm } from "./waitlist-form"

/**
 * A Coming soon page: the landing page's nav, hinge comma and footer, so the
 * language switch flips it in place like the home page. `title` and `lede`
 * default to the general page's; an item's page (coming-soon/[item]) passes
 * its own.
 */
export async function ComingSoonView({ title, lede }: { locale: string; title?: string; lede?: string }) {
  const t = await getTranslations("landing.soon")

  return (
    <div className="l-page flex min-h-screen flex-col">
      <FlipSettled />
      <LandingNav />

      <main id="top" className="flex flex-1 items-center">
        <section aria-labelledby="soon-h" className="l-wrap w-full py-[var(--l-section)] text-center">
          <span aria-hidden="true" className="mx-auto mb-6 block h-9 w-[18px] [view-transition-name:hinge]">
            <FaslaComma className="size-full" />
          </span>
          <Badge variant="soft" tone="primary" size="md" icon={<DotIcon />} className="mb-5">
            {t("badge")}
          </Badge>
          <h1
            id="soon-h"
            className="text-[length:clamp(40px,6vw,80px)] font-bold leading-[1.04] tracking-[-0.04em] [text-wrap:balance] rtl:font-extrabold rtl:leading-[1.34]"
          >
            {title ?? t("title")}
          </h1>
          <p className="l-lede mx-auto max-w-[56ch]">{lede ?? t(process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? "ledeLaunch" : "lede")}</p>
          {/* Where the plain mailto link was: the waitlist form, which falls back to that link if it cannot save. */}
          <WaitlistForm source="coming-soon" className="mt-9" />
        </section>
      </main>

      <LandingFooter />
    </div>
  )
}
