import Link from "next/link"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { metadataForRoute } from "@/lib/seo-routes"
import { INSTALL_FREE_PAGE_PATH } from "@/lib/pro-install-page"
import { NAVBAR_PATH } from "@/lib/pro-gallery"
import { freeInstallCommand } from "@/lib/free-blocks"
import type { Locale } from "@/i18n/routing"
import { CodeBlock } from "@/components/component-preview"

/*
 * "Install free blocks": how to add a free block. The file is `page.free.tsx`,
 * so it is built only when the Free blocks switch is on (next.config.mjs,
 * lib/free-blocks.ts). Short on purpose: the set-up step is explained once, on
 * Install free components, and linked from here.
 */
const INIT = "npx @smicolon/fasla-ui@latest init"
const EXAMPLE_BLOCK = "navbar-default"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return metadataForRoute(INSTALL_FREE_PAGE_PATH, locale as Locale)
}

export default async function InstallFreeBlocksPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  // Static export: pin the locale or next-intl reads headers().
  setRequestLocale(locale)
  const i = await getTranslations("docs.installFreeBlocks")
  const linkTo = (href: string) => ({
    link: (chunks: React.ReactNode) => (
      <Link href={`/${locale}${href}`} className="font-medium text-foreground underline underline-offset-4">
        {chunks}
      </Link>
    ),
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
        <h2 className="text-2xl font-semibold">{i("setup.title")}</h2>
        <p className="text-muted-foreground">{i.rich("setup.body", linkTo("/docs/installation/"))}</p>
        <CodeBlock language="bash">{INIT}</CodeBlock>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("add.title")}</h2>
        <p className="text-muted-foreground">{i.rich("add.body", linkTo("/docs/installation/"))}</p>
        <p className="text-sm font-medium">{i("add.example")}</p>
        <CodeBlock language="bash">{freeInstallCommand(EXAMPLE_BLOCK)}</CodeBlock>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("find.title")}</h2>
        <p className="text-muted-foreground">{i.rich("find.body", linkTo(NAVBAR_PATH))}</p>
      </section>
    </div>
  )
}
