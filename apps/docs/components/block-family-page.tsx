import { notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"
import { FreeFamilyGallery, ProGallery } from "@/components/pro-gallery"
import { ComingSoon, GalleryHeading, galleryLabels } from "@/components/pro-gallery-page"
import { FREE_FAMILIES } from "@/lib/free-blocks"
import { familyKey, figmaFamily, galleryFamily, previewBase } from "@/lib/pro-gallery"
import { PRO_INSTALL_PATH } from "@/lib/pro-install-page"

/**
 * A block family's page, shared by [family]/page.gallery.tsx and Navbar's own
 * page (navbar/page.tsx):
 * - a family whose Types are all free (Navbar) always shows them all, each
 *   with its preview, code and install command;
 * - with the Free blocks switch alone, a family shows only its free Types;
 * - with the Pro switch, every Type live, the free ones with their Free badge,
 *   code and install command; a family only in Figma shows Coming soon.
 * The switches are tested where they gate code, written out, so the bundler
 * drops the dead branch (lib/pro-install-page.ts).
 */
export async function BlockFamilyPage({ locale, family }: { locale: string; family: string }) {
  const withCode = galleryFamily(family)
  const free = FREE_FAMILIES.find((candidate) => candidate.key === family)
  const entry = withCode ?? figmaFamily(family) ?? free
  if (!entry) notFound()

  const g = await getTranslations("docs.blocksGallery")
  // Written out here so the build inlines it: empty means Coming soon.
  const base = previewBase(process.env.NEXT_PUBLIC_PRO_PREVIEW_URL)
  const frameLocale = locale === "ar" ? "ar" : "en"
  const name = locale === "ar" ? entry.ar : entry.name

  // Free in full (Navbar), or the Free blocks switch alone: the free Types only.
  if (free && (!withCode || process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE !== "1")) {
    const f = await getTranslations("docs.freeBlocks")
    return (
      <div className="space-y-8">
        <div className="space-y-4">
          <GalleryHeading name={name} freeBadge={g("free.badge")} />
          <p className="text-xl text-muted-foreground">{f("lead")}</p>
        </div>
        <FreeFamilyGallery base={base} family={free} locale={frameLocale} labels={galleryLabels(g)} />
      </div>
    )
  }
  if (process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE !== "1") notFound()

  const soon = await getTranslations("landing.soon")
  const soonPanel = (
    <ComingSoon
      badge={soon("badge")}
      title={soon("title")}
      body={g(withCode ? "soon.body" : "soon.figma")}
      link={{ href: `/${locale}${PRO_INSTALL_PATH}`, label: g("soon.link") }}
    />
  )

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <GalleryHeading name={name} proBadge={g("proBadge")} />
        {withCode ? (
          <p className="text-xl text-muted-foreground">
            {g(`lead.${withCode.messages}`)} {g("try")}
          </p>
        ) : null}
      </div>

      {withCode && base ? (
        <ProGallery base={base} family={familyKey(withCode.path)} locale={frameLocale} soon={soonPanel} labels={galleryLabels(g)} />
      ) : (
        soonPanel
      )}
    </div>
  )
}
