import * as React from "react"
import { FaslaLogo } from "../../../../../packages/fasla-ui/registry/ui/fasla-logo/fasla-logo"

/**
 * What the Authentications examples pass besides `locale`: the Fasla Logo in
 * the slot Figma shows it in, and the photos and avatars no block ships with,
 * in apps/docs/public/free/blocks/authentications/.
 *
 * A block's people live in its copy, so the avatars are added to the copy the
 * caller passes in: the block's own `…Copy`, which the caller has loaded
 * already. Imported by relative path, as Storybook has no `@/` alias.
 */

type Locale = "en" | "ar"
type Copy = Record<Locale, Record<string, unknown>>
type Person = { name: string; avatar?: string }

const DIR = "/free/blocks/authentications"

// Built once, not per render: Storybook's source panel and React both expect
// the same element each time.
const ICON: React.ReactElement = <FaslaLogo variant="icon" />
const LOCKUP: React.ReactElement = <FaslaLogo />

const MEMBERS = [1, 2, 3, 4].map((n) => `${DIR}/avatar-member-${n}.webp`)

/** The copy's `key` list of people, each with the photo at the same place in `photos`. */
const withPhotos = (copy: Copy | undefined, locale: Locale, key: string, photos: string[]) =>
  ((copy?.[locale]?.[key] as Person[] | undefined) ?? []).map((person, index) => ({ ...person, avatar: photos[index] }))

const EXAMPLES: Record<string, (locale: Locale, copy?: Copy) => Record<string, unknown>> = {
  "auth-centered-card-sign-in": () => ({ logo: ICON }),
  "auth-social-first-sign-in": () => ({ logo: LOCKUP }),
  "auth-minimal-centered-sign-in": () => ({ logo: ICON }),
  "auth-tabbed-sign-in-sign-up": () => ({ logo: ICON }),
  "auth-forgot-password": () => ({}),
  "auth-photo-background-sign-in": () => ({ logo: ICON, image: { src: `${DIR}/photo-background.webp`, alt: "" } }),
  "auth-waitlist-early-access": (locale, copy) => ({
    logo: LOCKUP,
    image: { src: `${DIR}/waitlist-art.webp`, alt: "" },
    members: withPhotos(copy, locale, "members", MEMBERS),
  }),
}

/** The example props for one block, in one language. Pass the block's own copy when it lists people. */
export function authExample(slug: string, locale: Locale, copy?: Copy): Record<string, unknown> {
  return EXAMPLES[slug]?.(locale, copy) ?? {}
}
