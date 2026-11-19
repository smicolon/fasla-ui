import { Children, type ReactNode } from "react"

/**
 * A Latin run that holds an ASCII comma: a street address
 * ("Karl-Kessler-Str 1, 85551 Kirchheim b. München") or a company name
 * ("Polar Software, Inc."). Inside Arabic text the comma and the numbers
 * around it take the paragraph's direction and land in the wrong place.
 */
const LATIN_RUN = /[A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9.\-]*(?:,? [A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9.\-]*)*/g

/** The conjunction و glued to a Latin word, which Cairo draws as «Teamو». */
const WAW_BEFORE_LATIN = /(^|[^ء-ي])و(?=[A-Za-z])/g

/** One Arabic text string, with the waw spaced and each comma-bearing Latin run isolated left to right. */
export function arabicRuns(text: string): ReactNode[] {
  const spaced = text.replace(WAW_BEFORE_LATIN, "$1و ")
  const out: ReactNode[] = []
  let last = 0
  for (const match of spaced.matchAll(LATIN_RUN)) {
    const run = match[0]
    if (!run.includes(",")) continue
    const start = match.index ?? 0
    if (start > last) out.push(spaced.slice(last, start))
    out.push(
      <bdi key={start} dir="ltr">
        {run}
      </bdi>
    )
    last = start + run.length
  }
  if (last < spaced.length) out.push(spaced.slice(last))
  return out
}

/** The same for a node's direct text children; elements keep their own handling. */
export function arabicChildren(children: ReactNode): ReactNode {
  return Children.map(children, (child) => (typeof child === "string" ? arabicRuns(child) : child))
}
