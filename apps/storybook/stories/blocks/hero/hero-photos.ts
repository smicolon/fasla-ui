/**
 * The demo photos of the free hero Types, as Figma shows them, by the Type's
 * name without its family prefix and by language. The files are in
 * apps/docs/public/free/, which Storybook serves.
 */
export const heroPhotos: Record<string, Record<"en" | "ar", Record<string, unknown>>> = {
  "framed-full-bleed": {
    "en": {
      "photo": {
        "src": "/free/images/hero/loft-living-room-dusk.webp",
        "alt": "A double-height loft living room with a large sofa at dusk"
      },
      "people": [
        {
          "src": "/free/images/hero/woman-monochrome-portrait.webp",
          "name": "Nadia Rahman"
        },
        {
          "src": "/free/images/hero/woman-hat-portrait.webp",
          "name": "Lina Haddad"
        },
        {
          "src": "/free/images/hero/three-friends-portrait.webp",
          "name": "Sara Malik"
        }
      ]
    },
    "ar": {
      "photo": {
        "src": "/free/images/hero/loft-living-room-dusk.webp",
        "alt": "غرفة جلوس بسقف مرتفع وأريكة كبيرة عند الغسق"
      },
      "people": [
        {
          "src": "/free/images/hero/woman-monochrome-portrait.webp",
          "name": "نادية رحمن"
        },
        {
          "src": "/free/images/hero/woman-hat-portrait.webp",
          "name": "لينا حداد"
        },
        {
          "src": "/free/images/hero/three-friends-portrait.webp",
          "name": "سارة مالك"
        }
      ]
    }
  },
  "split-band-headline": {
    "en": {
      "photo": {
        "src": "/free/images/hero/dark-lounge-sofa.webp",
        "alt": "A leather sofa with rust cushions in a dark lounge with slatted walls"
      },
      "insetPhoto": {
        "src": "/free/images/hero/woman-monochrome-portrait.webp",
        "alt": "A black-and-white portrait of a woman with curly hair"
      }
    },
    "ar": {
      "photo": {
        "src": "/free/images/hero/dark-lounge-sofa.webp",
        "alt": "أريكة جلدية بوسائد بلون الصدأ في صالة داكنة بجدران من الشرائح"
      },
      "insetPhoto": {
        "src": "/free/images/hero/woman-monochrome-portrait.webp",
        "alt": "صورة بالأبيض والأسود لامرأة بشعر مجعّد"
      }
    }
  },
  "framed-studio-card": {
    "en": {
      "photo": {
        "src": "/free/images/hero/laptop-code-desk.webp",
        "alt": "A laptop showing code on a desk beside a phone and sunglasses"
      },
      "authorPhoto": {
        "src": "/free/images/hero/woman-monochrome-portrait.webp",
        "alt": ""
      }
    },
    "ar": {
      "photo": {
        "src": "/free/images/hero/laptop-code-desk.webp",
        "alt": "حاسوب محمول يعرض شيفرة برمجية على مكتب بجانب هاتف ونظارة شمسية"
      },
      "authorPhoto": {
        "src": "/free/images/hero/woman-monochrome-portrait.webp",
        "alt": ""
      }
    }
  },
  "masked-type-reveal": {
    "en": {
      "photo": {
        "src": "/free/images/hero/team-laptops-table.webp",
        "alt": "A team working on laptops around a long wooden table"
      },
      "stillPhoto": {
        "src": "/free/images/hero/office-corridor.webp",
        "alt": "A long office corridor with glass doors, between a lounge and an open kitchen"
      }
    },
    "ar": {
      "photo": {
        "src": "/free/images/hero/team-laptops-table.webp",
        "alt": "فريق يعمل على حواسيب محمولة حول طاولة خشبية طويلة"
      },
      "stillPhoto": {
        "src": "/free/images/hero/office-corridor.webp",
        "alt": "ممر مكتب طويل بأبواب زجاجية، بين ركن للجلوس ومطبخ مفتوح"
      }
    }
  },
  "video-spotlight": {
    "en": {
      "poster": {
        "src": "/free/images/hero/office-corridor.webp",
        "alt": "A long office corridor with glass doors, between a lounge and an open kitchen"
      },
      "video": {
        "src": "https://assets.smicolon.com/fasla/free/hero/office-film.mp4",
        "type": "video/mp4"
      }
    },
    "ar": {
      "poster": {
        "src": "/free/images/hero/office-corridor.webp",
        "alt": "ممر مكتب طويل بأبواب زجاجية، بين ركن للجلوس ومطبخ مفتوح"
      },
      "video": {
        "src": "https://assets.smicolon.com/fasla/free/hero/office-film.mp4",
        "type": "video/mp4"
      }
    }
  },
  "scramble-decode": {
    "en": {},
    "ar": {}
  }
}
