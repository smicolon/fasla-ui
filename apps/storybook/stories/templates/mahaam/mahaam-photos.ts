/**
 * The Mahaam template's demo images for the stories. The six people pictures
 * are the ones the template loads by default from the assets host; the
 * painting is public domain and is in apps/docs/public/free/. The flags are
 * drawn by the template.
 */
const HOST = "https://assets.smicolon.com/fasla/mahaam"

export const mahaamDemoPhotos = {
  /** The painting behind the Hero's planner. Decorative. */
  scene: "/free/images/mahaam/hero-signac-harbour.webp",
  /** The three faces, in the Hero's social proof and on its tasks. */
  avatars: { noura: `${HOST}/avatar-noura.webp`, khalid: `${HOST}/avatar-khalid.webp`, faisal: `${HOST}/avatar-faisal.webp` },
  /** The three people on the Testimonials cards, 800×992. Decorative: the attribution names them. */
  portraits: { noura: `${HOST}/portrait-noura.webp`, khalid: `${HOST}/portrait-khalid.webp`, faisal: `${HOST}/portrait-faisal.webp` },
} as const

/** The props the Hero takes its photos by. */
export const mahaamHeroPhotoProps = { sceneSrc: mahaamDemoPhotos.scene, avatars: mahaamDemoPhotos.avatars }

/** The props every section takes its photos by; sections take only the ones they use. */
export const mahaamPhotoProps = { sceneSrc: mahaamDemoPhotos.scene, avatars: mahaamDemoPhotos.avatars, portraits: mahaamDemoPhotos.portraits }
