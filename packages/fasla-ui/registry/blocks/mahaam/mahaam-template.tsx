"use client"

import * as React from "react"
import { cn } from "../../../src/lib/utils"
import { MahaamAsk } from "./mahaam-ask"
import { MahaamBanner } from "./mahaam-banner"
import { MahaamFaq } from "./mahaam-faq"
import { MahaamFeatures } from "./mahaam-features"
import { MahaamFooter } from "./mahaam-footer"
import { MahaamHero } from "./mahaam-hero"
import { MahaamLogoMarquee } from "./mahaam-logo-marquee"
import { MahaamMotionToggle } from "./mahaam-motion-toggle"
import { MahaamNavbar } from "./mahaam-navbar"
import type { MahaamPeople } from "./mahaam-photos"
import { MahaamPlans } from "./mahaam-plans"
import { MahaamTestimonials } from "./mahaam-testimonials"

// Still exported, for a site that sets `motionToggle={false}` and places its own (WCAG 2.2.2).
export { MahaamMotionToggle } from "./mahaam-motion-toggle"

/*
 * Mahaam: a Fasla landing template for a fictional voice-first task assistant.
 *
 * Figma: `Mahaam Template`, six variants: Breakpoint (Desktop 1440,
 * Tablet 768, Mobile 360) × Direction (LTR, RTL). One build covers all six: each
 * section is sized by its own width, the page's `dir` mirrors it, and `locale`
 * picks English or Arabic copy.
 *
 * MOTION EXCEPTION (see `mahaam-motion.ts`): the Hero, the logo strip, the
 * Features cards, the Ask rows and the Banner rings play on their own and loop,
 * which the repo's motion rules otherwise forbid. The template places a
 * `MahaamMotionToggle` (WCAG 2.2.2) in the Navbar's actions, from Tablet up, and
 * at the top of the menu on Mobile; it owns the paused state, or `paused` controls
 * it. A site that sets `motionToggle={false}` must offer its own. Motion
 * also stops under `prefers-reduced-motion: reduce`, under the pointer and while
 * a section is off screen. `reducedMotion` replaces that setting, `defaultPaused`
 * starts every section on its still frame and `still` holds it there.
 *
 * The people pictures are three fictional faces and portraits on Smicolon's own
 * host (see `mahaam-photos.ts`), used by default. Pass `photos` to replace them:
 * only the people you give change (the sections merge key by key), and an empty
 * string for a person draws the neutral tint from the surface tokens instead.
 * The Hero's painting has no default: without `sceneSrc` the stage is a plain
 * tint. The flags are drawn by the Features section; there is no file to host.
 */

type Locale = "en" | "ar"

export interface MahaamTemplatePhotos {
  /** The painting behind the Hero's planner. */
  sceneSrc?: string
  /** The three faces. Pass only the ones you change; `""` draws no picture for that person. */
  avatars?: MahaamPeople
  /** The flags on the Features card, by language key. */
  flags?: React.ComponentProps<typeof MahaamFeatures>["flags"]
  /** The three portraits on the Testimonials cards. Pass only the ones you change; `""` draws no picture for that person. */
  portraits?: MahaamPeople
}

export interface MahaamTemplateProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Which language the copy is in, to control it. The template sets `lang` and `dir` on its own root, so it mirrors whatever the page's `dir` is. */
  locale?: Locale
  /** The language it starts in when `locale` is left out. Without `locale` the template keeps its own state. @default "en" */
  defaultLocale?: Locale
  /** Called with the language the Navbar's language switch asks for. With `locale`, set it from this. */
  onLocaleChange?: (locale: Locale) => void
  /**
   * Whether the Navbar shows its language switch, a globe button that flips the copy and the direction with no reload.
   * @default true
   */
  languageSwitch?: boolean
  /** The photographs, since the template ships none. */
  photos?: MahaamTemplatePhotos
  /** Whether every animated section is paused, on the frame it stands on, to control it. Without it the template keeps its own state, which its toggle sets. */
  paused?: boolean
  /** Called with the state the toggle asks for. With `paused`, set it from this. */
  onPausedChange?: (paused: boolean) => void
  /**
   * Whether the Navbar carries the pause toggle. A site that turns it off must offer its own way to stop the motion (WCAG 2.2.2).
   * @default true
   */
  motionToggle?: boolean
  /** The credits line in the Footer, for the pictures you pass in `photos`. The default pictures need none, so by default the line is not drawn. */
  credits?: React.ReactNode
  /** Starts every animated section paused, on Figma's still frame, when `paused` is left out. */
  defaultPaused?: boolean
  /** Holds every animated section on Figma's still frame, whatever `paused` says. For stills of the finished state. */
  still?: boolean
  /** Replaces the visitor's reduced-motion setting. For stories and tests. */
  reducedMotion?: boolean
}

export function MahaamTemplate({
  locale: localeProp,
  defaultLocale = "en",
  onLocaleChange,
  languageSwitch = true,
  photos = {},
  paused: pausedProp,
  onPausedChange,
  motionToggle = true,
  credits,
  defaultPaused = false,
  still,
  reducedMotion,
  className,
  ...props
}: MahaamTemplateProps) {
  const [ownPaused, setOwnPaused] = React.useState(defaultPaused)
  const paused = pausedProp ?? ownPaused
  const changePaused = (next: boolean) => {
    if (pausedProp === undefined) setOwnPaused(next)
    onPausedChange?.(next)
  }
  const motion = { paused, still, reducedMotion }
  const [ownLocale, setOwnLocale] = React.useState<Locale>(defaultLocale)
  const locale = localeProp ?? ownLocale
  const changeLocale = (next: Locale) => {
    if (localeProp === undefined) setOwnLocale(next)
    onLocaleChange?.(next)
  }
  return (
    <div lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={cn("bg-background text-foreground", className)} {...props}>
      <MahaamNavbar
        locale={locale}
        onLocaleChange={changeLocale}
        languageSwitch={languageSwitch}
        motionToggle={motionToggle ? <MahaamMotionToggle paused={paused} onPausedChange={changePaused} locale={locale} /> : undefined}
      />
      <main>
        <div id="top">
          <MahaamHero locale={locale} sceneSrc={photos.sceneSrc} avatars={photos.avatars} {...motion} />
        </div>
        <MahaamLogoMarquee locale={locale} {...motion} />
        <div id="product">
          <MahaamFeatures locale={locale} avatars={photos.avatars} flags={photos.flags} {...motion} />
        </div>
        <MahaamAsk locale={locale} {...motion} />
        <MahaamBanner locale={locale} {...motion} />
        <div id="teams">
          <MahaamTestimonials locale={locale} portraits={photos.portraits} reducedMotion={reducedMotion} />
        </div>
        <div id="pricing">
          <MahaamPlans locale={locale} />
        </div>
        <MahaamFaq locale={locale} />
      </main>
      <div id="changelog">
        <MahaamFooter locale={locale} credits={credits} />
      </div>
    </div>
  )
}
