import { SITE_URL } from "@/lib/seo-routes"

/**
 * A whole document that sends the reader on to `to`. `output: "export"` has no
 * middleware and no HTTP redirects, so a bare path is a real page, as
 * app/page.tsx does for "/". It renders its own <html> (lang and dir included)
 * because it sits outside app/[locale]; it is never indexed and names its
 * target as the canonical.
 */
export function RedirectDocument({ to, label }: { to: string; label: string }) {
  return (
    <html lang="en" dir="ltr">
      {/* A whole document from the app router, as app/page.tsx renders; the rule targets pages/. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <meta httpEquiv="refresh" content={`0;url=${to}`} />
        <meta name="robots" content="noindex" />
        <link rel="canonical" href={new URL(to, SITE_URL).toString()} />
        <title>{label}</title>
      </head>
      <body>
        <a href={to}>{label}</a>
      </body>
    </html>
  )
}
