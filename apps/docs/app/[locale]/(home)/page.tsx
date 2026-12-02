import Link from "next/link"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { localeDirection, type Locale } from "@/i18n/routing"
import { Button } from "@fasla-ui/ui/button/button"
import { CopyCommand } from "@/components/copy-command"
import { registryCounts } from "@/lib/registry"
import { AnnotatedCard } from "./_components/annotated-card"
import { ArabicWord } from "./_components/arabic-word"
import { AtomsTable } from "./_components/atoms-table"
import { AgentPromptCompact } from "./_components/agent-prompt"
import { CommandBand } from "./_components/command-band"
import { FaqSection } from "./_components/faq-section"
import { DirectionSwitch } from "./_components/direction-switch"
import { FaslaComma } from "./_components/fasla-mark"
import { FilmPlayer } from "./_components/film-player"
import { Reserve, Sub, TitleGhost, TitleText, heroLangs, titleClass } from "./_components/hero-copy"
import { ArrowEndIcon } from "./_components/icons"
import { LandingFooter } from "./_components/landing-footer"
import { LandingNav } from "./_components/landing-nav"
import { MirrorCompare } from "./_components/mirror-compare"
import { ParityPlayground } from "./_components/parity-playground"
import { PricingSection } from "./_components/pricing-section"
import { ProBlocksShowcase, ProTemplatesShowcase } from "./_components/pro-showcase"
import { ReviewWall } from "./_components/review-wall"
import { installCommand, landingLinks } from "./_components/links"
import { FlipSettled } from "./_components/locale-flip"
import { SanadWindow } from "./_components/sanad-window"
import { TypeSpecimen } from "./_components/type-specimen"
import { XrayStage } from "./_components/xray-stage"

/**
 * The fasla.smicolon.com home page: the Fasla landing page, in English and Arabic.
 *
 * Built from the approved reference (fasla-landing-final, 6 Oct 2026) and its
 * handoff. The page is the demo: the hero's direction switch flips the whole
 * page between /en/ and /ar/, and the product window under it is assembled
 * from real Fasla components. Landing-only pieces live in ./_components and
 * have no Storybook stories.
 *
 * Brand red marks the comma, the active direction and the x-ray tags only.
 */
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  // Static export: pin the locale or next-intl reads headers() and the
  // route drops out of the prerender.
  setRequestLocale(locale)
  const t = await getTranslations("landing")
  const { lang, other } = heroLangs(locale)

  return (
    <div className="l-page">
      <FlipSettled />
      <LandingNav />

      <main id="top">
        {/* ── Hero ─────────────────────────────────────────────────
            A seam runs down the centre, the hinge between the two
            directions. The title, the line under it and the switch label
            sit on the page ground, which breaks the seam around them. */}
        <section aria-labelledby="hero-h" className="relative isolate pt-[clamp(36px,4.5vw,56px)] text-center">
          <div aria-hidden="true" className="absolute inset-y-0 left-1/2 -z-10 w-px -translate-x-1/2 bg-foreground/15 max-[560px]:hidden" />

          <div className="l-wrap">
            <span
              aria-hidden="true"
              className="relative mx-auto mb-[18px] block h-9 w-[18px] [view-transition-name:hinge] before:absolute before:-inset-x-3.5 before:-inset-y-2.5 before:bg-background before:content-['']"
            >
              <FaslaComma className="relative size-full" />
            </span>

            {/* Title and line keep one height in both languages, so nothing under them moves on a flip. */}
            <Reserve ghost={<TitleGhost lang={other} />}>
              <h1 id="hero-h" className={titleClass(lang)}>
                <TitleText lang={lang} />
              </h1>
            </Reserve>
            <Reserve className="mt-4" ghost={<Sub lang={other} ghost />}>
              <Sub lang={lang} />
            </Reserve>

            {/* Both languages at once, whichever page this is. The line height is
                pinned: text-sm's own is taller under [dir=rtl], which moved the
                switch 4px between the two pages. */}
            <div
              aria-hidden="true"
              className="mb-3 mt-7 grid grid-cols-[1fr_56px_1fr] items-center text-sm leading-6 text-muted-foreground max-[560px]:grid-cols-[1fr_32px_1fr] max-[560px]:text-[13px]"
            >
              <span lang="en" className="justify-self-end font-sans">
                {t("hero.flipEn")}
              </span>
              <i className="size-[7px] justify-self-center rounded-full bg-foreground" />
              <span lang="ar" dir="rtl" className="justify-self-start font-arabic font-medium">
                {t("hero.flipAr")}
              </span>
            </div>

            <DirectionSwitch label={t("hero.swLabel")} />

            {/* One shrink-to-fit box for the install row and the agent prompt, so the
                prompt button is exactly as wide as the row, and still is when the row stacks. */}
            <div className="mx-auto w-fit max-w-full">
              <div className="mt-7 flex flex-wrap justify-center gap-3 [view-transition-name:hero-cta]">
                <CopyCommand
                  command={installCommand}
                  className="h-12 rounded-[10px] border-foreground/15 bg-background py-0 max-[560px]:w-full max-[560px]:justify-between max-[560px]:gap-2 max-[560px]:px-3"
                />
                <Button asChild size="lg" className="h-12 rounded-[10px] px-[22px] text-[15px] max-[560px]:w-full">
                  {/* Launch day (NEXT_PUBLIC_PRO_INSTALL_PAGE=1): the plans on this page, like the header's Get started; the docs before. */}
                  <Link href={process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? `/${locale}/#pricing` : landingLinks.docs(locale)}>
                    {t("cta.start")}
                    <ArrowEndIcon />
                  </Link>
                </Button>
              </div>
              <AgentPromptCompact className="mt-3" />
            </div>
          </div>

          <XrayStage label={t("hero.xray")} windowLabel={t("sanad.label")}>
            <SanadWindow />
          </XrayStage>
        </section>

        {/* ── Film ─────────────────────────────────────────────── */}
        <section aria-label={t("film.label")} className="pb-[var(--l-section)] pt-[clamp(24px,4vw,56px)]">
          <div className="l-wrap">
            <FilmPlayer />
          </div>
        </section>

        <TypeSpecimen />
        <MirrorCompare />
        <AtomsTable />
        <ProBlocksShowcase />
        <ProTemplatesShowcase />
        <ArabicWord />
        <ParityPlayground pageDir={localeDirection[locale as Locale]} />
        <AnnotatedCard components={registryCounts.total} />
        <ReviewWall />
        <FaqSection />
        <PricingSection components={registryCounts.total} />
        <CommandBand />
      </main>

      <LandingFooter />
    </div>
  )
}
