/**
 * The demo photos of the free careers Types, as Figma shows them, by the Type's
 * name without its family prefix and by language. The files are in
 * apps/docs/public/free/, which Storybook serves.
 */
export const careersPhotos: Record<string, Record<"en" | "ar", Record<string, unknown>>> = {
  "featured-role-spotlight": {
    "en": {
      "photo": {
        "src": "/free/images/careers/spotlight-photo.webp",
        "alt": "Three colleagues laughing around a wooden table with laptops and notebooks"
      }
    },
    "ar": {
      "photo": {
        "src": "/free/images/careers/spotlight-photo.webp",
        "alt": "ثلاثة زملاء يضحكون حول طاولة خشبية عليها حواسيب محمولة ودفاتر"
      }
    }
  },
  "perks-benefits": {
    "en": {
      "photo": {
        "src": "/free/images/hero/office-corridor.webp",
        "alt": "A long office corridor with a slatted ceiling and dark kitchen units"
      }
    },
    "ar": {
      "photo": {
        "src": "/free/images/hero/office-corridor.webp",
        "alt": "ممر مكتب طويل بسقف مشقوق ووحدات مطبخ داكنة"
      }
    }
  }
}
