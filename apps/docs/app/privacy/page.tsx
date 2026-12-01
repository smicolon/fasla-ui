import { RedirectDocument } from "@/components/redirect-document"
import { bareLegalRedirects } from "@/lib/legal"

/** /privacy, with no locale: links in the checkout and the emails land here. */
export default function Page() {
  return <RedirectDocument to={bareLegalRedirects["privacy"]} label="Continue" />
}
