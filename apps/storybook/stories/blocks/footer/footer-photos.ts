/**
 * The demo photos of the free footer Types, as Figma shows them, by the Type's
 * name without its family prefix and by language. The files are in
 * apps/docs/public/free/, which Storybook serves.
 */
export const footerPhotos: Record<string, Record<"en" | "ar", Record<string, unknown>>> = {
  "four-column-directory": {
    "en": {},
    "ar": {}
  },
  "wide-sitemap-mega": {
    "en": {},
    "ar": {}
  },
  "newsletter-split": {
    "en": {},
    "ar": {}
  },
  "contact-first": {
    "en": {
      "offices": [
        {
          "city": "Example City",
          "address": [
            "123 Example Street",
            "12345 Example City"
          ],
          "email": "you@company.com",
          "image": {
            "src": "/free/images/footer/contact-office-open-plan.webp",
            "alt": "A bright open-plan office with a wooden ceiling, desks and a sofa"
          }
        },
        {
          "city": "Sample Town",
          "address": [
            "456 Sample Road",
            "54321 Sample Town"
          ],
          "email": "you@company.com",
          "image": {
            "src": "/free/images/footer/contact-office-lobby.webp",
            "alt": "A calm lobby with a green wall, a curved sofa and glass partitions"
          }
        }
      ]
    },
    "ar": {
      "offices": [
        {
          "city": "مدينة المثال",
          "address": [
            "123 شارع المثال",
            "12345 مدينة المثال"
          ],
          "email": "you@company.com",
          "image": {
            "src": "/free/images/footer/contact-office-open-plan.webp",
            "alt": "مكتب مفتوح مشرق بسقف خشبي ومكاتب وأريكة"
          }
        },
        {
          "city": "بلدة النموذج",
          "address": [
            "456 شارع النموذج",
            "54321 بلدة النموذج"
          ],
          "email": "you@company.com",
          "image": {
            "src": "/free/images/footer/contact-office-lobby.webp",
            "alt": "ردهة هادئة بجدار أخضر وأريكة منحنية وحواجز زجاجية"
          }
        }
      ]
    }
  }
}
