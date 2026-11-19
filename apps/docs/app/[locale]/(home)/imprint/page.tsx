import type { Metadata, ResolvingMetadata } from "next"
import { LegalPage, legalMetadata } from "../_components/legal-page"

type Props = { params: Promise<{ locale: string }> }

export function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  return legalMetadata("imprint", params, parent)
}

/** /{locale}/imprint/: the text is content/legal/{locale}/imprint.mdx. */
export default function ImprintPage({ params }: Props) {
  return <LegalPage doc="imprint" params={params} />
}
