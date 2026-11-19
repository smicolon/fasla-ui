import type { Metadata, ResolvingMetadata } from "next"
import { LegalPage, legalMetadata } from "../_components/legal-page"

type Props = { params: Promise<{ locale: string }> }

export function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  return legalMetadata("terms", params, parent)
}

/** /{locale}/terms/: the text is content/legal/{locale}/terms.mdx. */
export default function TermsPage({ params }: Props) {
  return <LegalPage doc="terms" params={params} />
}
