"use client"

import * as React from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { ExternalLink, Lock, Monitor, Moon, Smartphone, Sun, Tablet } from "lucide-react"
import { Badge } from "@fasla-ui/ui/badge/badge"
import { Button } from "@fasla-ui/ui/button/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@fasla-ui/ui/tabs/tabs"
import { CodeBlock } from "@/components/component-preview"
import { InstallCommand } from "@/components/install-command"
import { cn } from "@/lib/utils"
import { secondaryButton } from "@/lib/launch-buttons"
import { familyFromHash, familyInView, freeType, hashFor, highlightedFamily, underlinedTab, type FreeFamily } from "@/lib/free-blocks"
import { setTocActive } from "@/lib/toc-sync"
import {
  PREVIEW_MESSAGE,
  frameScale,
  frameSrc,
  frameWidth,
  getCodeHref,
  manifestFamily,
  manifestTemplate,
  type FrameLocale,
  type ManifestFamily,
  type ManifestTemplate,
  type Theme,
  type Viewport,
} from "@/lib/pro-gallery"

export type GalleryLabels = {
  proBadge: string
  getCode: string
  /** The "open in a new tab" link, for screen readers and the tooltip. */
  newTab: string
  viewport: string
  desktop: string
  tablet: string
  phone: string
  theme: string
  light: string
  dark: string
  language: string
  /** With a literal `{name}` for the Type's name. */
  frameTitle: string
  loading: string
  loadFailed: string
  retry: string
  /** The free blocks' labels: the badge, the Preview and Code switch and the code's states. */
  freeBadge: string
  show: string
  preview: string
  code: string
  codeLoading: string
  codeFailed: string
  previewUnavailable: string
}

type Load<T> = { state: "loading" } | { state: "failed" } | { state: "ready"; entry: T | null }

/** The preview host's manifest.json, read once, with a retry. `pick` takes the entry the page needs. */
function useManifestEntry<T>(base: string, pick: (manifest: unknown) => T | null) {
  const [load, setLoad] = React.useState<Load<T>>({ state: "loading" })
  const [attempt, setAttempt] = React.useState(0)
  const pickRef = React.useRef(pick)
  pickRef.current = pick

  React.useEffect(() => {
    let cancelled = false
    setLoad({ state: "loading" })
    fetch(`${base}/manifest.json`, { credentials: "omit" })
      .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
      .then((manifest: unknown) => {
        if (!cancelled) setLoad({ state: "ready", entry: pickRef.current(manifest) })
      })
      .catch(() => {
        if (!cancelled) setLoad({ state: "failed" })
      })
    return () => {
      cancelled = true
    }
  }, [base, attempt])

  return [load, () => setAttempt((value) => value + 1)] as const
}

/** The loading and failed states, shared by the family and template pages; null once ready. */
function ManifestState({ load, labels, retry, cards }: { load: Load<unknown>; labels: GalleryLabels; retry: () => void; cards: number }) {
  if (load.state === "loading") {
    return (
      <div role="status" className="space-y-8">
        <span className="sr-only">{labels.loading}</span>
        {Array.from({ length: cards }, (_, index) => (
          <div key={index} aria-hidden="true" className="h-72 animate-pulse rounded-xl border border-border bg-muted/50" />
        ))}
      </div>
    )
  }
  if (load.state === "failed") {
    return (
      <div role="alert" className="space-y-4 rounded-xl border border-border p-6">
        <p className="text-muted-foreground">{labels.loadFailed}</p>
        <Button variant="outline" tone={secondaryButton.tone} size="sm" className={secondaryButton.className} onClick={retry}>
          {labels.retry}
        </Button>
      </div>
    )
  }
  return null
}

/**
 * A family's Types, each live in a frame from the preview host. The host's
 * manifest.json says whether the family is live and lists its Types by number
 * and name; a family it marks "soon", or does not list, shows Coming soon.
 */
export function ProGallery({
  base,
  family,
  locale,
  labels,
  soon,
}: {
  base: string
  family: string
  locale: FrameLocale
  labels: GalleryLabels
  soon: React.ReactNode
}) {
  const [load, retry] = useManifestEntry<ManifestFamily>(base, (manifest) => manifestFamily(manifest, family))
  if (load.state !== "ready") return <ManifestState load={load} labels={labels} retry={retry} cards={2} />

  const live = load.entry
  if (!live || live.status !== "live") return <>{soon}</>

  return (
    <div className="space-y-8">
      {live.types.map((type) => (
        <TypeCard
          key={type.n}
          base={base}
          address={`${family}/${type.n}`}
          desktop={live.desktop}
          name={type.name[locale]}
          locale={locale}
          labels={labels}
          free={freeType(family, type.n)?.slug}
        />
      ))}
    </div>
  )
}

/**
 * A whole template in one frame from the preview host, once the manifest
 * calls it live; Coming soon until then.
 */
export function ProTemplate({
  base,
  template,
  name,
  locale,
  labels,
  soon,
}: {
  base: string
  template: string
  name: string
  locale: FrameLocale
  labels: GalleryLabels
  soon: React.ReactNode
}) {
  const [load, retry] = useManifestEntry<ManifestTemplate>(base, (manifest) => manifestTemplate(manifest, template))
  if (load.state !== "ready") return <ManifestState load={load} labels={labels} retry={retry} cards={1} />

  const live = load.entry
  if (!live || live.status !== "live") return <>{soon}</>

  return <TypeCard base={base} address={`templates/${template}`} desktop={live.desktop} name={name} locale={locale} labels={labels} />
}

/** A row of toggle buttons, one pressed. Not tabs: the frame changes in place. */
function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { value: T; label: string; icon?: React.ReactNode; lang?: string }[]
  onChange: (value: T) => void
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-lg bg-muted p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          lang={option.lang}
          aria-pressed={value === option.value}
          aria-label={option.icon ? option.label : undefined}
          title={option.icon ? option.label : undefined}
          onClick={() => onChange(option.value)}
          className={cn(
            "inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fasla-red [&_svg]:size-4",
            value === option.value && "bg-background text-foreground shadow-sm"
          )}
        >
          {option.icon ?? option.label}
        </button>
      ))}
    </div>
  )
}

/** The "Open in a new tab" button: its arrow at the start of the label, mirrored in Arabic. */
function NewTabButton({ href, label, className }: { href: string; label: string; className?: string }) {
  return (
    <Button asChild variant="outline" tone={secondaryButton.tone} size="sm" className={cn(secondaryButton.className, className)}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        <ExternalLink aria-hidden="true" className="rtl:-scale-x-100" />
        {label}
      </a>
    </Button>
  )
}

/**
 * A Pro card's two buttons. In the header (from 640px) they sit in one row,
 * "Open in a new tab" before Get Code, which stays last; under the preview on a
 * phone (`stacked`) they are full width, one above the other, Get Code first.
 * The row follows the page's direction, so it mirrors in Arabic. Pass the
 * visibility class for the place it is used in.
 */
function ProActions({
  getCode,
  newTab,
  labels,
  stacked,
  className,
}: {
  getCode: string
  /** The frame's address; null where the preview host is not set. */
  newTab: string | null
  labels: GalleryLabels
  stacked?: boolean
  className?: string
}) {
  const getCodeButton = (
    <Button asChild size="sm" className={stacked ? "w-full" : undefined}>
      <Link href={getCode}>
        <Lock aria-hidden="true" />
        {labels.getCode}
      </Link>
    </Button>
  )
  const newTabButton = newTab ? <NewTabButton href={newTab} label={labels.newTab} className={stacked ? "w-full" : undefined} /> : null
  return stacked ? (
    <div className={cn("flex flex-col gap-2", className)}>
      {getCodeButton}
      {newTabButton}
    </div>
  ) : (
    <div className={cn("items-center gap-2", className)}>
      {newTabButton}
      {getCodeButton}
    </div>
  )
}

/**
 * One Type, or one template: its name, its label, the three switchers and the
 * frame. A Pro one has Get Code; a free one (`free`, its registry name) has a
 * Preview and Code switch and its install command instead.
 */
function TypeCard({
  base,
  address,
  desktop,
  name,
  caption,
  locale,
  labels,
  free,
  heading = "h2",
}: {
  /** The preview host, or null where it is not set: a free card still shows its code. */
  base: string | null
  /** The frame's address on the preview host: `navbar/3`, or `templates/mahaam`. */
  address: string
  /** The family's (or template's) desktop canvas width. */
  desktop: number
  name: string
  /** A line under the name, such as the family and the number. */
  caption?: string
  locale: FrameLocale
  labels: GalleryLabels
  free?: string
  heading?: "h2" | "h3"
}) {
  const { resolvedTheme } = useTheme()
  const [viewport, setViewport] = React.useState<Viewport>("desktop")
  const [chosenTheme, setChosenTheme] = React.useState<Theme | null>(null)
  const [frameLocale, setFrameLocale] = React.useState<FrameLocale>(locale)
  const [view, setView] = React.useState<"preview" | "code">("preview")
  // The site's theme until the reader picks one for this card.
  const theme: Theme = chosenTheme ?? (resolvedTheme === "dark" ? "dark" : "light")
  const id = address.replace("/", "-")
  const Heading = heading
  const showPreview = !free || view === "preview"

  return (
    <section aria-labelledby={`${id}-title`} className="scroll-mt-24 space-y-4 rounded-xl border border-border p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Heading id={`${id}-title`} className="text-xl font-semibold">
              {name}
            </Heading>
            {free ? (
              <Badge variant="soft" tone="success" size="sm">
                {labels.freeBadge}
              </Badge>
            ) : (
              <Badge variant="soft" tone="primary" size="sm">
                {labels.proBadge}
              </Badge>
            )}
          </div>
          {caption ? <p className="text-sm text-muted-foreground">{caption}</p> : null}
        </div>
        {free ? (
          <Segmented
            label={labels.show}
            value={view}
            onChange={setView}
            options={[
              { value: "preview", label: labels.preview },
              { value: "code", label: labels.code },
            ]}
          />
        ) : (
          <ProActions
            className="hidden sm:flex"
            getCode={getCodeHref(locale)}
            newTab={base ? frameSrc(base, frameLocale, address, theme) : null}
            labels={labels}
          />
        )}
      </div>

      {free ? <InstallCommand name={free} /> : null}

      {free && view === "code" ? <RegistrySource slug={free} labels={labels} /> : null}

      {showPreview && !base ? (
        <p role="status" className="rounded-md border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
          {labels.previewUnavailable}
        </p>
      ) : null}

      {showPreview && base ? (
      <>
      <div className="flex flex-wrap items-center gap-2">
        <Segmented
          label={labels.viewport}
          value={viewport}
          onChange={setViewport}
          options={[
            { value: "desktop", label: labels.desktop, icon: <Monitor aria-hidden="true" /> },
            { value: "tablet", label: labels.tablet, icon: <Tablet aria-hidden="true" /> },
            { value: "phone", label: labels.phone, icon: <Smartphone aria-hidden="true" /> },
          ]}
        />
        <Segmented
          label={labels.theme}
          value={theme}
          onChange={setChosenTheme}
          options={[
            { value: "light", label: labels.light, icon: <Sun aria-hidden="true" /> },
            { value: "dark", label: labels.dark, icon: <Moon aria-hidden="true" /> },
          ]}
        />
        <Segmented
          label={labels.language}
          value={frameLocale}
          onChange={setFrameLocale}
          options={[
            { value: "en", label: "English", lang: "en" },
            { value: "ar", label: "العربية", lang: "ar" },
          ]}
        />
        {free ? <NewTabButton href={frameSrc(base, frameLocale, address, theme)} label={labels.newTab} className="ms-auto" /> : null}
      </div>

      <PreviewFrame
        base={base}
        address={address}
        locale={frameLocale}
        theme={theme}
        viewport={viewport}
        width={frameWidth(viewport, desktop)}
        title={labels.frameTitle.replace("{name}", name)}
      />
      {!free ? (
        <ProActions
          stacked
          className="sm:hidden"
          getCode={getCodeHref(locale)}
          newTab={frameSrc(base, frameLocale, address, theme)}
          labels={labels}
        />
      ) : null}
      </>
      ) : null}
    </section>
  )
}

/**
 * A free block's source, as the registry publishes it on this site
 * (/r/<name>.json), fetched when the Code view first opens: every file of the
 * item, the path above each when there is more than one.
 */
function RegistrySource({ slug, labels }: { slug: string; labels: GalleryLabels }) {
  const [source, setSource] = React.useState<string | null | undefined>(undefined)
  React.useEffect(() => {
    let cancelled = false
    fetch(`/r/${slug}.json`)
      .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
      .then((item: { files?: { target?: string; path?: string; content?: string }[] }) => {
        const files = item.files ?? []
        const text =
          files.length === 1
            ? (files[0]!.content ?? "")
            : files.map((file) => `// ${file.target ?? file.path}\n${file.content ?? ""}`).join("\n\n")
        if (!cancelled) setSource(text)
      })
      .catch(() => {
        if (!cancelled) setSource(null)
      })
    return () => {
      cancelled = true
    }
  }, [slug])
  if (source === undefined) return <p role="status" className="text-sm text-muted-foreground">{labels.codeLoading}</p>
  if (source === null) return <p role="alert" className="text-sm text-muted-foreground">{labels.codeFailed}</p>
  return <CodeBlock>{source}</CodeBlock>
}

/**
 * The Free blocks page's gallery: a row of line tabs (Tabs, `bordered`: All,
 * then one per family) in one row that scrolls sideways when it does not fit,
 * over every free Type, each with its preview, its code and its install
 * command. The frames load lazily, as the reader scrolls to them. Only the
 * family headings reach the page's table of contents: the cards sit in a
 * [data-toc-ignore] box.
 */
export function FreeGallery({
  base,
  families,
  locale,
  labels,
  filter,
}: {
  base: string | null
  families: FreeFamily[]
  locale: FrameLocale
  labels: GalleryLabels
  filter: { label: string; all: string; count: string }
}) {
  const keys = React.useMemo(() => families.map((family) => family.key), [families])
  // The tab the reader chose: "all" or a family. It follows the address hash
  // (#footer), so a link opens its tab; no hash is "all".
  const [shown, setShown] = React.useState<string>("all")
  // With "all": the family whose heading has scrolled up past the header.
  const [inView, setInView] = React.useState<string | null>(null)
  const rowRef = React.useRef<HTMLDivElement>(null)
  const tab = underlinedTab(shown, inView)

  React.useEffect(() => {
    const fromHash = () => {
      const family = familyFromHash(window.location.hash, keys)
      setShown(family)
      setInView(null)
      // Once the other families are hidden, bring the chosen one's heading to the top.
      if (family !== "all") requestAnimationFrame(() => document.getElementById(family)?.scrollIntoView({ block: "start" }))
    }
    fromHash()
    window.addEventListener("hashchange", fromHash)
    return () => window.removeEventListener("hashchange", fromHash)
  }, [keys])

  /** A choice from the tabs: show it, write its hash, and bring the row back into view. */
  const choose = (value: string) => {
    if (value === shown) return
    setShown(value)
    setInView(null)
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}${hashFor(value)}`)
    const row = rowRef.current
    if (row && row.getBoundingClientRect().top < 0) row.scrollIntoView({ block: "start" })
  }

  // With "all", the family in view follows the scroll.
  React.useEffect(() => {
    if (shown !== "all") return
    const update = () => {
      const tops = keys.flatMap((key) => {
        const heading = document.getElementById(key)
        return heading ? [{ key, top: heading.getBoundingClientRect().top }] : []
      })
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setInView(familyInView(tops, 104, atBottom))
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [shown, keys])

  // The "On this page" list highlights the same family; handed back on leaving the page.
  React.useEffect(() => {
    setTocActive(highlightedFamily(shown, inView, keys[0] ?? ""))
  }, [shown, inView, keys])
  React.useEffect(() => () => setTocActive(undefined), [])

  // The underlined tab scrolls into view inside the row (not the page).
  React.useEffect(() => {
    const row = rowRef.current
    const active = row?.querySelector<HTMLElement>(`[role="tab"][data-key="${tab}"]`)
    if (!row || !active) return
    const rowBox = row.getBoundingClientRect()
    const tabBox = active.getBoundingClientRect()
    if (tabBox.left < rowBox.left) row.scrollBy({ left: tabBox.left - rowBox.left - 16, behavior: "smooth" })
    else if (tabBox.right > rowBox.right) row.scrollBy({ left: tabBox.right - rowBox.right + 16, behavior: "smooth" })
  }, [tab])

  // The row has no scrollbar, so a mouse wheel moves it sideways while it
  // can still move that way; at either end the wheel scrolls the page.
  React.useEffect(() => {
    const row = rowRef.current
    if (!row) return
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return
      const max = row.scrollWidth - row.clientWidth
      if (max <= 0) return
      // In RTL scrollLeft runs from 0 down to -max: the end of the row is to the left.
      const toEnd = getComputedStyle(row).direction === "rtl" ? -1 : 1
      const position = Math.abs(row.scrollLeft)
      const forward = event.deltaY > 0
      if ((forward && position >= max - 1) || (!forward && position <= 0)) return
      event.preventDefault()
      row.scrollBy({ left: event.deltaY * toEnd })
    }
    row.addEventListener("wheel", onWheel, { passive: false })
    return () => row.removeEventListener("wheel", onWheel)
  }, [])
  const familyName = (family: FreeFamily) => (locale === "ar" ? family.ar : family.name)

  return (
    <div className="space-y-8">
      <Tabs value={tab} onValueChange={(value) => choose(String(value))}>
        {/* No scrollbar over the labels: it scrolls by trackpad, finger, wheel and keyboard. */}
        <div ref={rowRef} className="scrollbar-hide -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <TabsList variant="bordered" aria-label={filter.label}>
            {[{ key: "all", label: filter.all }, ...families.map((family) => ({ key: family.key, label: familyName(family) }))].map((option) => (
              // A click also chooses the tab already underlined while "all" scrolls by.
              <TabsTrigger key={option.key} value={option.key} data-key={option.key} onClick={() => choose(option.key)}>
                {option.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        <TabsContent value={tab} className="mt-8 space-y-8">
      {/* Every family stays in the page, the others hidden, so the "On this
          page" list and a #family link always find its heading. */}
      {families.map((family) => (
        <section key={family.key} hidden={shown !== "all" && shown !== family.key} aria-labelledby={family.key} className="space-y-6">
          <div className="flex items-baseline gap-3">
            <h2 id={family.key} className="scroll-mt-24 text-2xl font-semibold">
              {familyName(family)}
            </h2>
            <span className="text-sm text-muted-foreground">{filter.count.replace("{n}", String(family.types.length))}</span>
          </div>
          <div data-toc-ignore className="space-y-6">
          {family.types.map((type) => (
            <TypeCard
              key={type.n}
              base={base}
              address={`${family.key}/${type.n}`}
              desktop={family.desktop}
              name={type.name[locale]}
              caption={`${familyName(family)} ${type.n}`}
              locale={locale}
              labels={labels}
              free={type.slug}
              heading="h3"
            />
          ))}
          </div>
        </section>
      ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}

/**
 * One family's free Types on its family page, while only the Free blocks
 * switch is on: the same cards as the Free blocks page, without its tabs.
 */
export function FreeFamilyGallery({
  base,
  family,
  locale,
  labels,
}: {
  base: string | null
  family: FreeFamily
  locale: FrameLocale
  labels: GalleryLabels
}) {
  const familyName = locale === "ar" ? family.ar : family.name
  return (
    <div className="space-y-6">
      {family.types.map((type) => (
        <TypeCard
          key={type.n}
          base={base}
          address={`${family.key}/${type.n}`}
          desktop={family.desktop}
          name={type.name[locale]}
          caption={`${familyName} ${type.n}`}
          locale={locale}
          labels={labels}
          free={type.slug}
        />
      ))}
    </div>
  )
}

/** The free template in one frame, with its code and install command. */
export function FreeTemplate({
  base,
  template,
  slug,
  name,
  desktop,
  locale,
  labels,
}: {
  base: string | null
  template: string
  slug: string
  name: string
  desktop: number
  locale: FrameLocale
  labels: GalleryLabels
}) {
  return <TypeCard base={base} address={`templates/${template}`} desktop={desktop} name={name} locale={locale} labels={labels} free={slug} />
}

/** The available width of an element, kept current. */
function useWidth<T extends HTMLElement>() {
  const ref = React.useRef<T>(null)
  const [width, setWidth] = React.useState(0)
  React.useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return [ref, width] as const
}

/**
 * The preview at one breakpoint's width, scaled down to fit the column, so the
 * block's own breakpoints apply. A desktop frame always fits; "Open in a new
 * tab" shows it at full size. The height comes from the preview's message;
 * the theme goes to it by message, so changing it does not reload the frame.
 * Messages are taken only from the preview host and from this frame.
 */
function PreviewFrame({
  base,
  address,
  locale,
  theme,
  viewport,
  width,
  title,
}: {
  base: string
  address: string
  locale: FrameLocale
  theme: Theme
  viewport: Viewport
  width: number
  title: string
}) {
  const [boxRef, available] = useWidth<HTMLDivElement>()
  const frameRef = React.useRef<HTMLIFrameElement>(null)
  const [height, setHeight] = React.useState(480)
  const themeRef = React.useRef(theme)
  themeRef.current = theme
  const scale = frameScale(available, width, viewport)
  const scrollerRef = React.useRef<HTMLDivElement>(null)
  // The address changes with the language only; the theme it loads with is
  // the one at that moment, and later changes go by message.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const src = React.useMemo(() => frameSrc(base, locale, address, themeRef.current), [base, locale, address])

  const sendTheme = React.useCallback(
    (value: Theme) => frameRef.current?.contentWindow?.postMessage({ type: PREVIEW_MESSAGE.theme, theme: value }, base),
    [base]
  )

  React.useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== base || event.source !== frameRef.current?.contentWindow) return
      if (event.data?.type === PREVIEW_MESSAGE.height && typeof event.data.height === "number" && event.data.height > 0) {
        setHeight(Math.ceil(event.data.height))
      }
      if (event.data?.type === PREVIEW_MESSAGE.ready) sendTheme(themeRef.current)
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [base, sendTheme])

  React.useEffect(() => {
    sendTheme(theme)
  }, [theme, sendTheme])

  // A tablet frame wider than the column scrolls sideways. An Arabic block
  // starts at its right edge, so the scroll starts there too.
  React.useEffect(() => {
    const scroller = scrollerRef.current
    if (scroller) scroller.scrollLeft = locale === "ar" ? scroller.scrollWidth : 0
  }, [locale, width, available])

  return (
    <div ref={boxRef} className="w-full">
      {/* Laid out left to right in both directions, so scaling from the
          top-left corner keeps the frame inside the box; a tablet frame wider
          than the column scrolls sideways inside this box, never the page. */}
      <div ref={scrollerRef} dir="ltr" className="max-w-full overflow-x-auto">
      <div
        className="mx-auto overflow-hidden rounded-md border border-border bg-background"
        style={{ width: width * scale, height: height * scale }}
      >
        {available > 0 ? (
          <iframe
            ref={frameRef}
            src={src}
            title={title}
            loading="lazy"
            referrerPolicy="strict-origin"
            sandbox="allow-scripts allow-same-origin"
            style={{ width, height, transform: `scale(${scale})`, transformOrigin: "0 0" }}
            className="block border-0"
          />
        ) : null}
      </div>
      </div>
    </div>
  )
}
