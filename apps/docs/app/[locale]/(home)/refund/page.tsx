import type { Metadata, ResolvingMetadata } from "next"
import { LegalPage, legalMetadata } from "../_components/legal-page"

type Props = { params: Promise<{ locale: string }> }

export function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  return legalMetadata("refund", params, parent)
}

/** /{locale}/refund/: the text is content/legal/{locale}/refund.mdx. */
export default function RefundPage({ params }: Props) {
  return <LegalPage doc="refund" params={params} />
}
