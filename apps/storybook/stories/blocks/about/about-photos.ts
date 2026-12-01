/**
 * The demo photos of the free about Types, as Figma shows them, by the Type's
 * name without its family prefix and by language. The files are in
 * apps/docs/public/free/, which Storybook serves.
 */
export const aboutPhotos: Record<string, Record<"en" | "ar", Record<string, unknown>>> = {
  "mission-statement-hero": {
    "en": {
      "photos": [
        {
          "src": "/free/images/gallery/horizontal-scroll-rail-2.webp",
          "alt": "An open notebook, a pencil and glasses on a white desk"
        },
        {
          "src": "/free/images/gallery/mosaic-statement-tile-2.webp",
          "alt": "A long wooden table under a pendant lamp"
        },
        {
          "src": "/free/images/gallery/full-bleed-slider-1.webp",
          "alt": "A grey sea and a headland seen through a window"
        }
      ]
    },
    "ar": {
      "photos": [
        {
          "src": "/free/images/gallery/horizontal-scroll-rail-2.webp",
          "alt": "دفتر مفتوح وقلم رصاص ونظارة على مكتب أبيض"
        },
        {
          "src": "/free/images/gallery/mosaic-statement-tile-2.webp",
          "alt": "طاولة خشبية طويلة تحت مصباح معلّق"
        },
        {
          "src": "/free/images/gallery/full-bleed-slider-1.webp",
          "alt": "بحر رمادي ورأس بحري يظهران من نافذة"
        }
      ]
    }
  },
  "values-spotlight": {
    "en": {
      "photos": [
        {
          "src": "/free/images/gallery/contact-sheet-wall-3.webp",
          "alt": "A calm sea at dusk under a gold horizon"
        }
      ]
    },
    "ar": {
      "photos": [
        {
          "src": "/free/images/gallery/contact-sheet-wall-3.webp",
          "alt": "بحر هادئ عند الغسق تحت أفق ذهبي"
        }
      ]
    }
  },
  "approach-stack-cards": {
    "en": {
      "photos": [
        {
          "src": "/free/images/gallery/album-cards-2.webp",
          "alt": "A trestle table and a stool in a sunlit studio"
        }
      ]
    },
    "ar": {
      "photos": [
        {
          "src": "/free/images/gallery/album-cards-2.webp",
          "alt": "طاولة على حاملين ومقعد في استوديو مشمس"
        }
      ]
    }
  },
  "bento": {
    "en": {
      "photos": [
        {
          "src": "/free/images/gallery/social-feed-strip-6.webp",
          "alt": "Two steaming mugs on a wooden table"
        }
      ]
    },
    "ar": {
      "photos": [
        {
          "src": "/free/images/gallery/social-feed-strip-6.webp",
          "alt": "كوبان يتصاعد منهما البخار على طاولة خشبية"
        }
      ]
    }
  }
}
