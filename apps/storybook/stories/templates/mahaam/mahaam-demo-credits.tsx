import type * as React from "react"

/**
 * The credits for the demo images (the painting and the six people pictures),
 * for the Storybook stories. The template draws no credits
 * of its own: its default people pictures need none, and a site that passes
 * other pictures as `photos` passes their credits as `credits`.
 */
export const mahaamDemoCredits: Record<"en" | "ar", React.ReactNode> = {
  en: "Artwork, public domain: Paul Signac, The Harbour at Marseilles, State Hermitage Museum. People pictures: generated with ChatGPT on 23 November 2026; the people are fictional.",
  // The Latin name is isolated, so the full stop stays at the end of the line.
  ar: (
    <>
      العمل الفني من الملكية العامة: بول سينياك، «ميناء مرسيليا»، متحف الإرميتاج. صور الأشخاص: أُنشئت باستخدام <bdi dir="ltr">ChatGPT</bdi> في 23 نوفمبر 2026، والأشخاص خياليون.
    </>
  ),
}
