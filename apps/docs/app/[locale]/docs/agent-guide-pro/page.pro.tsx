import Link from "next/link"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { metadataForRoute } from "@/lib/seo-routes"
import { AGENT_GUIDE_PATH, AGENT_GUIDE_PRO_PATH, PRO_INSTALL_PATH } from "@/lib/pro-install-page"
import type { Locale } from "@/i18n/routing"
import { CodeBlock } from "@/components/component-preview"

/*
 * The Pro agent guide's page. The file is `page.pro.tsx`, so it is built only
 * when the launch-day switch is on (next.config.mjs, lib/pro-install-page.ts).
 * It explains the install and what an agent gets in general terms. It names no
 * Pro block or Type, and shows no real token: the token line is the one the
 * Install Pro blocks page shows.
 */
const ADD_GUIDE = "npx shadcn@latest add @fasla-pro/agent-guide"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return metadataForRoute(AGENT_GUIDE_PRO_PATH, locale as Locale)
}

export default async function AgentGuideProPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  // Static export: pin the locale or next-intl reads headers().
  setRequestLocale(locale)
  const i = await getTranslations("docs.agentGuidePro")
  const anchor = (href: string) =>
    function Anchor(chunks: React.ReactNode) {
      return (
        <Link href={`/${locale}${href}`} className="font-medium text-foreground underline underline-offset-4">
          {chunks}
        </Link>
      )
    }
  const linkTo = (href: string) => ({
    link: anchor(href),
    code: (chunks: React.ReactNode) => (
      <bdi dir="ltr">
        <code className="whitespace-nowrap rounded-md bg-muted px-1.5 py-0.5 text-[0.875em] font-medium text-foreground">{chunks}</code>
      </bdi>
    ),
  })

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">{i("title")}</h1>
        <p className="text-xl text-muted-foreground">{i("lead")}</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("before.title")}</h2>
        <p className="text-muted-foreground">{i.rich("before.body", {
            ...linkTo(PRO_INSTALL_PATH),
            install: anchor(PRO_INSTALL_PATH),
            // The "If something goes wrong" section of Install Pro blocks.
            trouble: anchor(`${PRO_INSTALL_PATH}#trouble`),
          })}</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("install.title")}</h2>
        <p className="text-muted-foreground">{i("install.body")}</p>
        <CodeBlock language="bash">{ADD_GUIDE}</CodeBlock>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("includes.title")}</h2>
        <p className="text-muted-foreground">{i.rich("includes.body", linkTo(AGENT_GUIDE_PATH))}</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("gets.title")}</h2>
        <p className="text-muted-foreground">{i.rich("gets.body", linkTo(AGENT_GUIDE_PATH))}</p>
      </section>
    </div>
  )
}
