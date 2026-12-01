
/*
 * The Mahaam template's default people pictures: six files on Smicolon's own
 * host, folder `fasla/mahaam/`. They show three fictional people, generated with
 * an AI image tool, and they are the only addresses the template holds.
 *
 * A site replaces them through the `photos` prop (`avatars`, `portraits`). Pass
 * only the people you want to change; the rest keep these. Pass an empty string
 * for a person to draw the neutral tint instead of a picture.
 *
 * The files never change under the same name: a new picture gets a new name.
 */

export type MahaamPeople = { noura?: string; khalid?: string; faisal?: string }

/** The three faces: 128×128, shown at 24 and 32px. */
export const MAHAAM_AVATARS = {
  noura: "https://assets.smicolon.com/fasla/mahaam/avatar-noura.webp",
  khalid: "https://assets.smicolon.com/fasla/mahaam/avatar-khalid.webp",
  faisal: "https://assets.smicolon.com/fasla/mahaam/avatar-faisal.webp",
} as const satisfies Required<MahaamPeople>

/** The three portraits on the Testimonials cards: 800×992. */
export const MAHAAM_PORTRAITS = {
  noura: "https://assets.smicolon.com/fasla/mahaam/portrait-noura.webp",
  khalid: "https://assets.smicolon.com/fasla/mahaam/portrait-khalid.webp",
  faisal: "https://assets.smicolon.com/fasla/mahaam/portrait-faisal.webp",
} as const satisfies Required<MahaamPeople>

/**
 * Key by key: a person left out (`undefined`) keeps the default, a person given
 * as an empty string has no picture, anything else replaces it.
 */
export function mergePeople(defaults: Required<MahaamPeople>, given?: MahaamPeople): MahaamPeople {
  const pick = (key: keyof MahaamPeople) => {
    const value = given?.[key]
    return value === undefined ? defaults[key] : value || undefined
  }
  return { noura: pick("noura"), khalid: pick("khalid"), faisal: pick("faisal") }
}
