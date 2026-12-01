import { RedirectDocument } from "@/components/redirect-document"
import { bareLegalRedirects } from "@/lib/legal"

/** /impressum, with no locale: the German name of the Imprint, in English. */
export default function Page() {
  return <RedirectDocument to={bareLegalRedirects["impressum"]} label="Continue" />
}
