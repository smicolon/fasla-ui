/**
 * The site's one secondary button, on launch day: the Button's outline type in
 * the primary tone, with a transparent fill (the primary colour for border and
 * text). With NEXT_PUBLIC_PRO_INSTALL_PAGE off, a secondary button keeps the
 * outline type's neutral tone and fill, as before.
 *
 * Spread it on a Button: `<Button variant="outline" {...secondaryButton}>`.
 * The variable is tested here, written out, so the build inlines it like the
 * other launch switches (lib/pro-install-page.ts).
 */
/** The corner radius of the home page's body buttons (hero, plan cards), which the headers' buttons reuse on launch day. */
export const bodyButtonRadius = "rounded-[10px]"

/**
 * The docs header's bar on launch day: a 16px corner radius and 14px between the
 * bar's edge and its content on all four sides. The 14px is the 1px border plus
 * the padding: 13px at the sides; at the top and bottom 13px below `sm`, where
 * the 36px controls are the tallest content, and 11px from `sm`, where the 32px
 * Get started and Sign in buttons sit centred in that 36px row (2px more each side).
 * Written out in full so Tailwind finds the classes.
 */
export const headerBar = "rounded-[16px] px-[13px] py-[13px] sm:py-[11px]"

export const secondaryButton: { tone?: "primary"; className: string } =
  process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? { tone: "primary", className: "bg-transparent" } : { className: "" }
