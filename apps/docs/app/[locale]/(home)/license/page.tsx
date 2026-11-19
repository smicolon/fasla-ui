import type { Metadata, ResolvingMetadata } from "next"
import { LegalPage, legalMetadata } from "../_components/legal-page"

type Props = { params: Promise<{ locale: string }> }

export function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  return legalMetadata("license", params, parent)
}

/** /{locale}/license/: the text is content/legal/{locale}/license.mdx. */
export default function LicensePage({ params }: Props) {
  return <LegalPage doc="license" params={params} />
}
