import { getTranslations, setRequestLocale } from "next-intl/server"
import { metadataForRoute } from "@/lib/seo-routes"
import type { Locale } from "@/i18n/routing"
import { PackageManagerTabs } from "@/components/package-manager-tabs"
import { shadcnAdd } from "@/lib/package-managers"
import { CodeBlock } from "@/components/component-preview"
import { INVERSE_CONFIG, INVERSE_CSS } from "@/lib/inverse-tokens"
import { inlineCode } from "@/components/inline-code"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return metadataForRoute("/docs/installation/", locale as Locale)
}

export default async function InstallationPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  // Static export: pin the locale or next-intl reads headers() and the
  // route drops out of the prerender.
  setRequestLocale(locale)
  const t = await getTranslations("docs")
  const i = await getTranslations("docs.installation")

  // Commands, file names and code stay Latin in both locales; the sentence
  // around them is the locale's.
  const rich = { code: (chunks: React.ReactNode) => <code>{chunks}</code> }
  // The same pill as inlineCode, but a flag or a path never breaks across lines.
  const flagCode = {
    code: (chunks: React.ReactNode) => (
      <code className="whitespace-nowrap rounded-md bg-muted px-1.5 py-0.5 text-[0.875em] font-medium text-foreground">{chunks}</code>
    ),
  }

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">{i("title")}</h1>
        <p className="text-xl text-muted-foreground">{i("lead")}</p>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("requirementsTitle")}</h2>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>{i("requirements.react")}</li>
          <li>{i("requirements.tailwind")}</li>
          <li>{i("requirements.typescript")}</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("cliTitle")}</h2>
        <p className="text-muted-foreground">{i.rich("cliBody", rich)}</p>

        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium mb-2">{i.rich("cliInit", rich)}</p>
            <pre className="whitespace-pre-wrap break-words rounded-lg bg-terminal p-4">
              <code className="text-green-400">npx @smicolon/fasla-ui@latest init</code>
            </pre>
            {/* The CLI moved into @smicolon/fasla-ui at 0.5.0. A project set up
                with @smicolon/cli 0.4 or later carries on as it is; 0.3 and
                earlier wrote a components.json the shadcn CLI rejects outright,
                which init repairs. One notice, so neither case is read alone. */}
            <p className="mt-2 rounded-lg border border-border p-4 text-sm">{i.rich("cliPrevious", rich)}</p>
          </div>

          <div>
            {/* init installs these itself; this is the fallback when that fails. */}
            <p className="text-sm text-muted-foreground mb-2">{i.rich("cliDepsFallback", rich)}</p>
            <PackageManagerTabs packages="clsx tailwind-merge" />
            <p className="text-sm text-muted-foreground mt-2 mb-2">{i.rich("cliDepsTailwind3", rich)}</p>
            <PackageManagerTabs packages="clsx tailwind-merge@^2" />
          </div>

          <div>
            <p className="text-sm font-medium mb-2">{i("cliAdd")}</p>
            <pre className="whitespace-pre-wrap break-words rounded-lg bg-terminal p-4">
              <code className="text-green-400">npx @smicolon/fasla-ui@latest add button</code>
            </pre>
            <p className="text-sm font-medium mt-4 mb-2">{t("addSeveral")}</p>
            <pre className="whitespace-pre-wrap break-words rounded-lg bg-terminal p-4">
              <code className="text-green-400">npx @smicolon/fasla-ui@latest add card input badge</code>
            </pre>
            {/* add installs what the components import, as init does for the cn helper. */}
            <p className="text-sm text-muted-foreground mt-2">{i.rich("cliAddInstalls", rich)}</p>
          </div>

          <div>
            <p className="text-sm font-medium mb-2">{i("cliList")}</p>
            <pre className="whitespace-pre-wrap break-words rounded-lg bg-terminal p-4">
              <code className="text-green-400">npx @smicolon/fasla-ui@latest list</code>
            </pre>
          </div>

          <div>
            {/* A real heading, so it is in "On this page" and can be linked. */}
            <h3 id="without-questions" className="scroll-mt-24 text-xl font-semibold mb-2">
              {i("cliFlagsTitle")}
            </h3>
            <p className="text-muted-foreground mb-2">{i.rich("cliFlagsBody", flagCode)}</p>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground mb-4">
              <li>{i.rich("cliFlagYes", flagCode)}</li>
              <li>{i.rich("cliFlagPath", flagCode)}</li>
              <li>{i.rich("cliFlagStyle", flagCode)}</li>
              <li>{i.rich("cliFlagTheme", flagCode)}</li>
              <li>{i.rich("cliFlagNoInstall", flagCode)}</li>
            </ul>
            <p className="text-sm font-medium mb-2">{i("cliFlagsExample")}</p>
            {/* Scrolls sideways instead of wrapping, so a flag or a path is never
                split across two lines. Focusable so a keyboard can scroll it,
                as the package-manager tabs' panel is. */}
            <pre
              dir="ltr"
              tabIndex={0}
              className="overflow-x-auto whitespace-pre rounded-lg bg-terminal p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-fasla-red"
            >
              <code className="font-mono text-sm text-green-400">{"npx @smicolon/fasla-ui@latest init --yes --theme fasla\nnpx @smicolon/fasla-ui@latest init --path src/components --style default --theme fasla\nnpx @smicolon/fasla-ui@latest add button --yes"}</code>
            </pre>
            <p className="text-muted-foreground mt-2">{i.rich("cliFlagsEnd", flagCode)}</p>
          </div>
        </div>
      </div>

      {/* The free agent guide: step 3 of the landing page's agent prompt, with the full URL: the @fasla name works only after our init wrote the registry entry, and the page is read by projects that never ran it. */}
      <div className="space-y-4">
        <h2 id="agent-guide" className="scroll-mt-24 text-2xl font-semibold">
          {i("guideTitle")}
        </h2>
        <p className="text-muted-foreground">{i.rich("guideBody", rich)}</p>
        <pre
          dir="ltr"
          tabIndex={0}
          className="overflow-x-auto whitespace-pre rounded-lg bg-terminal p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-fasla-red"
        >
          <code className="font-mono text-sm text-green-400">{"npx shadcn@latest add https://fasla.smicolon.com/r/agent-guide.json --yes"}</code>
        </pre>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("themeTitle")}</h2>
        <p className="text-muted-foreground">{i.rich("themeBody", rich)}</p>

        {/* Run where there is no components.json, `shadcn add` sets the project
            up itself, and its preset's colours win over Fasla's. */}
        <p className="rounded-lg border border-border p-4 text-sm">{i.rich("themeSetupFirst", rich)}</p>

        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium mb-2">{i.rich("themeFasla", rich)}</p>
            <PackageManagerTabs run={shadcnAdd("theme", "font-geist")} />
            <p className="text-sm text-muted-foreground mt-2 mb-2">{i.rich("themeNext14", rich)}</p>
            <PackageManagerTabs run={shadcnAdd("theme")} />
          </div>

          <div>
            <p className="text-sm font-medium mb-2">{i.rich("themeBrand", rich)}</p>
            <PackageManagerTabs run={shadcnAdd("theme-base")} />
          </div>

          {/* shadcn's own question, which defaults to No and stops the install. */}
          <p className="text-sm text-muted-foreground">{i.rich("themeConfirm", rich)}</p>

          <p className="text-sm text-muted-foreground">{i.rich("themeArabicFont", rich)}</p>
        </div>

        {/* Said plainly, before anyone adds a component to a shadcn project. */}
        <p className="rounded-lg border border-border p-4 text-sm">{i.rich("themeReplaces", rich)}</p>

        {/* The inverse tokens: what they paint, where the mapping comes from,
            and how to add it by hand. */}
        <div className="space-y-4">
          <h3 id="inverse-tokens" className="scroll-mt-24 text-xl font-semibold">
            {i("inverseTitle")}
          </h3>
          <p className="text-muted-foreground">{i.rich("inverseBody", inlineCode)}</p>
          <p className="text-muted-foreground">{i.rich("inverseFallback", inlineCode)}</p>
          <p className="text-sm font-medium">{i.rich("inverseTailwind4", inlineCode)}</p>
          <CodeBlock language="css">{INVERSE_CSS}</CodeBlock>
          <p className="text-sm font-medium">{i.rich("inverseTailwind3", inlineCode)}</p>
          <CodeBlock language="ts">{INVERSE_CONFIG}</CodeBlock>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">{i("manualTitle")}</h2>
        <p className="text-muted-foreground">{i("manualBody")}</p>

        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium mb-2">{i("manualDeps")}</p>
            <PackageManagerTabs packages="class-variance-authority clsx tailwind-merge framer-motion" />
            <p className="text-sm text-muted-foreground mt-2 mb-2">{i.rich("manualTailwind3", rich)}</p>
            <PackageManagerTabs packages="class-variance-authority clsx tailwind-merge@^2 framer-motion" />
          </div>

          <div>
            <p className="text-sm font-medium mb-2">{i.rich("manualCn", rich)}</p>
            <pre className="overflow-x-auto rounded-lg bg-terminal p-4 text-sm">
              <code className="text-gray-300">{`// lib/utils.ts
import { type ClassValue, clsx } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

const twMerge = extendTailwindMerge({
  extend: { classGroups: { "font-size": [{ text: ["xxs", "link", "list-header"] }] } },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}`}</code>
            </pre>
          </div>

          <div>
            <p className="text-sm font-medium mb-2">{i.rich("manualCopy", rich)}</p>
            <p className="text-sm text-muted-foreground">{i.rich("manualCopyDetail", rich)}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
