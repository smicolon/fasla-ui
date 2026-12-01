import type { Metadata, ResolvingMetadata } from "next"
import { LegalPage, legalMetadata } from "../_components/legal-page"

type Props = { params: Promise<{ locale: string }> }

export function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  return legalMetadata("privacy", params, parent)
}

/** /{locale}/privacy/: the text is content/legal/{locale}/privacy.mdx. */
export default function PrivacyPage({ params }: Props) {
  return <LegalPage doc="privacy" params={params} />
}
