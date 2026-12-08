import { getTranslations, setRequestLocale } from "next-intl/server"
import { metadataForRoute } from "@/lib/seo-routes"
import { PRO_INSTALL_PATH } from "@/lib/pro-install-page"
import type { Locale } from "@/i18n/routing"
import { CodeBlock } from "@/components/component-preview"
import { supportEmail } from "@/app/[locale]/(home)/_components/links"

/*
 * The Fasla Pro install guide, "Install Pro blocks", in the Docs section's
 * sidebar after Install free blocks. The file is
 * `page.pro.tsx` so that it is built only when the launch-day switch is on
 * (next.config.mjs, lib/pro-install-page.ts). Every command and line here was
 * run in the compat and Mahaam tests; keep it that way.
 */

/**
 * The example block: a real Pro block, shown on the site (Hero 1). No template
 * step: Mahaam is free now, and no Pro template has code yet.
 */
const EXAMPLE_BLOCK = "hero-editorial-arch"

const INIT = "npx @smicolon/fasla-ui@latest init"
const INIT_CI = "npx @smicolon/fasla-ui@latest init --yes --theme fasla"
const REGISTRY_ENTRY = `"@fasla-pro": {
  "url": "https://fasla-pro.smicolon.com/r/{name}.json",
  "headers": {
    "Authorization": "Bearer \${FASLA_PRO_TOKEN}"
  }
}`
const TOKEN_LINE = "FASLA_PRO_TOKEN=fpro_…"
const ADD_BLOCK = `npx shadcn@latest add @fasla-pro/${EXAMPLE_BLOCK}`
const COMMIT = 'git add -A && git commit -m "Before Fasla Pro"'
const THEME = "npx shadcn@latest add https://fasla.smicolon.com/r/theme-base.json"
// Fasla's own command (CLI 0.11.0): the same item through @smicolon/fasla-ui. @latest, as on every page: without it npx runs the copy a project already has.
const ADD_FASLA = `npx @smicolon/fasla-ui@latest add @fasla-pro/${EXAMPLE_BLOCK}`
const ADD_CI = `${ADD_BLOCK} --yes --overwrite`

/** The errors a buyer can meet, with the text shadcn or the registry prints. */
const TROUBLE = [
  { key: "noEnv", message: "requires the following environment variables: FASLA_PRO_TOKEN" },
  { key: "missing", message: "missing_token (401)" },
  { key: "invalid", message: "invalid_token (401)" },
  { key: "https", message: "https_required (400)" },
  { key: "inactive", message: "inactive (403)" },
  { key: "notFound", message: "not_found (404)" },
  { key: "rateLimited", message: "rate_limited (429)" },
  { key: "unavailable", message: "unavailable (503)" },
] as const

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return metadataForRoute(PRO_INSTALL_PATH, locale as Locale)
}

export default async function InstallBlocksPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  // Static export: pin the locale or next-intl reads headers() and the
  // route drops out of the prerender.
  setRequestLocale(locale)
  const i = await getTranslations("docs.blocksInstall")
  // The Installation page's pill for flags and paths: a command, a file name
  // or a CSS line never breaks across lines.
  const code = {
    code: (chunks: React.ReactNode) => (
      <code dir="ltr" className="whitespace-nowrap rounded-md bg-muted px-1.5 py-0.5 text-[0.875em] font-medium text-foreground">{chunks}</code>
    ),
    // A Latin name in an Arabic sentence is its own left-to-right unit, so a
    // list of them reads in the sentence's order and not as one Latin run.
    bdi: (chunks: React.ReactNode) => <bdi dir="ltr">{chunks}</bdi>,
  }

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">{i("title")}</h1>
        <p className="text-xl text-muted-foreground">{i("lead")}</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("requirements.title")}</h2>
        <p className="text-muted-foreground">{i.rich("requirements.body", code)}</p>
        <ul className="list-disc space-y-2 ps-6 text-muted-foreground">
          <li>{i("requirements.plan")}</li>
          <li>{i("requirements.replace")}</li>
          <li>{i("requirements.internet")}</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("new.title")}</h2>
        <p className="text-muted-foreground">{i.rich("new.body", code)}</p>
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium mb-2">{i.rich("new.init", code)}</p>
            <CodeBlock language="bash">{INIT}</CodeBlock>
          </div>
          <div>
            <p className="text-sm font-medium mb-2">{i.rich("new.initCi", code)}</p>
            <CodeBlock language="bash">{INIT_CI}</CodeBlock>
          </div>
          <div>
            <p className="text-sm font-medium mb-2">{i.rich("new.registry", code)}</p>
            <CodeBlock language="json">{REGISTRY_ENTRY}</CodeBlock>
          </div>
          <div>
            <p className="text-sm font-medium mb-2">{i.rich("new.token", code)}</p>
            <CodeBlock language="bash">{TOKEN_LINE}</CodeBlock>
          </div>
          <div>
            <p className="text-sm font-medium mb-2">{i("new.add")}</p>
            <CodeBlock language="bash">{ADD_BLOCK}</CodeBlock>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("existing.title")}</h2>
        <p className="text-muted-foreground">{i.rich("existing.body", code)}</p>
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium mb-2">{i("existing.commit")}</p>
            <CodeBlock language="bash">{COMMIT}</CodeBlock>
          </div>
          <div>
            <p className="text-sm font-medium mb-2">{i.rich("existing.theme", code)}</p>
            <CodeBlock language="bash">{THEME}</CodeBlock>
            {/* Tested in a Next.js 16 project made with plain `shadcn init`:
                the theme step leaves the self-referencing line, and this one
                line brings Geist back. */}
            <p className="mt-4 rounded-lg border border-border p-4 text-sm">{i.rich("existing.font", code)}</p>
          </div>
          <p className="text-sm font-medium">{i.rich("existing.registry", code)}</p>
          <div>
            <p className="text-sm font-medium mb-2">{i.rich("existing.add", code)}</p>
            <CodeBlock language="bash">{ADD_BLOCK}</CodeBlock>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("fasla.title")}</h2>
        <p className="text-muted-foreground">{i.rich("fasla.body", code)}</p>
        <CodeBlock language="bash">{ADD_FASLA}</CodeBlock>
        <p className="text-muted-foreground">{i.rich("fasla.token", code)}</p>
        <p className="text-muted-foreground">{i("fasla.same")}</p>
        <p className="rounded-lg border border-border p-4 text-sm">{i("fasla.safe")}</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("ci.title")}</h2>
        <p className="text-muted-foreground">{i.rich("ci.body", code)}</p>
        <CodeBlock language="bash">{ADD_CI}</CodeBlock>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("notes.title")}</h2>
        <ul className="list-disc space-y-2 ps-6 text-muted-foreground">
          <li>{i.rich("notes.button", code)}</li>
          <li>{i.rich("notes.baseUi", code)}</li>
          <li>{i.rich("notes.rerun", code)}</li>
          <li>{i("notes.https")}</li>
          <li>{i("notes.offline")}</li>
        </ul>
      </section>

      {/* Linked from the Pro Agent guide (#trouble). */}
      <section id="trouble" className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("trouble.title")}</h2>
        {/* The props table's layout: cells keep the page's direction, so on
            /ar every column aligns to the start; the message is code and stays
            one LTR unit. */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="px-3 py-2 text-start font-semibold">{i("trouble.message")}</th>
                <th className="min-w-[9rem] px-3 py-2 text-start font-semibold">{i("trouble.meaning")}</th>
                <th className="min-w-[15rem] px-3 py-2 text-start font-semibold">{i("trouble.action")}</th>
              </tr>
            </thead>
            <tbody>
              {TROUBLE.map((row) => (
                <tr key={row.key} className="border-b align-top">
                  <td className="px-3 py-2 text-start">
                    <code className="text-xs">{row.message}</code>
                  </td>
                  <td className="px-3 py-2 text-start text-muted-foreground">{i(`trouble.${row.key}.meaning`)}</td>
                  <td className="px-3 py-2 text-start text-muted-foreground">{i.rich(`trouble.${row.key}.action`, { ...code, email: supportEmail })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("limits.title")}</h2>
        <ul className="list-disc space-y-2 ps-6 text-muted-foreground">
          <li>{i("limits.monorepo")}</li>
        </ul>
      </section>
    </div>
  )
}
