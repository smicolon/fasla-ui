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
export const secondaryButton: { tone?: "primary"; className: string } =
  process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? { tone: "primary", className: "bg-transparent" } : { className: "" }
