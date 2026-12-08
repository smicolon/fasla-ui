import { getTranslations, setRequestLocale } from "next-intl/server"
import { metadataForRoute } from "@/lib/seo-routes"
import { AGENT_GUIDE_PATH } from "@/lib/pro-install-page"
import type { Locale } from "@/i18n/routing"
import { CodeBlock } from "@/components/component-preview"

/*
 * The free agent guide's page: step 3 of the landing page's agent prompt, with
 * the full URL. The @fasla name works only after our init wrote the registry
 * entry, and this page is read by projects that never ran it. It names nothing
 * of the Pro side.
 */
const GUIDE_COMMAND = "npx shadcn@latest add https://fasla.smicolon.com/r/agent-guide.json --yes"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return metadataForRoute(AGENT_GUIDE_PATH, locale as Locale)
}

export default async function AgentGuidePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  // Static export: pin the locale or next-intl reads headers() and the
  // route drops out of the prerender.
  setRequestLocale(locale)
  const i = await getTranslations("docs.agentGuide")
  // A file name is its own left-to-right unit, so an Arabic sentence never splits it.
  const rich = {
    code: (chunks: React.ReactNode) => (
      <bdi dir="ltr">
        <code className="whitespace-nowrap rounded-md bg-muted px-1.5 py-0.5 text-[0.875em] font-medium text-foreground">{chunks}</code>
      </bdi>
    ),
  }

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">{i("title")}</h1>
        <p className="text-xl text-muted-foreground">{i("lead")}</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("installTitle")}</h2>
        <p className="text-muted-foreground">{i.rich("body", rich)}</p>
        <p className="text-sm font-medium">{i("command")}</p>
        <CodeBlock language="bash">{GUIDE_COMMAND}</CodeBlock>
      </section>
    </div>
  )
}
