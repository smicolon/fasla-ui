/**
 * The demo photos of the free contact-us Types, as Figma shows them, by the Type's
 * name without its family prefix and by language. The files are in
 * apps/docs/public/free/, which Storybook serves.
 */
export const contactUsPhotos: Record<string, Record<"en" | "ar", Record<string, unknown>>> = {
  "map-split": {
    "en": {
      "photo": {
        "src": "/free/images/contact-us/map-split.webp",
        "alt": "The Burj Khalifa and skyscrapers above a multi-level highway interchange at sunrise"
      }
    },
    "ar": {
      "photo": {
        "src": "/free/images/contact-us/map-split.webp",
        "alt": "برج خليفة وناطحات السحاب فوق تقاطع طرق متعدد المستويات عند شروق الشمس"
      }
    }
  },
  "named-owners": {
    "en": {},
    "ar": {}
  }
}
