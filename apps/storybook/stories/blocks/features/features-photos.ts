/**
 * The demo photos of the free features Types, as Figma shows them, by the Type's
 * name without its family prefix and by language. The files are in
 * apps/docs/public/free/, which Storybook serves.
 */
export const featuresPhotos: Record<string, Record<"en" | "ar", Record<string, unknown>>> = {
  "split-photo-icon-list": {
    "en": {
      "photo": {
        "src": "/free/images/features/coworkers-laptop-design-review.webp",
        "alt": "Four coworkers smiling around a laptop at a table in a design office"
      }
    },
    "ar": {
      "photo": {
        "src": "/free/images/features/coworkers-laptop-design-review.webp",
        "alt": "أربعة زملاء يبتسمون حول حاسوب محمول على طاولة في مكتب تصميم"
      }
    }
  },
  "media-rail": {
    "en": {
      "tiles": [
        {
          "id": "board",
          "title": "Board",
          "description": "Drag work between states and every dependent date recalculates.",
          "image": {
            "src": "/free/images/features/team-around-meeting-table.webp",
            "alt": "People seated around a table in a meeting"
          }
        },
        {
          "id": "chart",
          "title": "Chart",
          "description": "Any view becomes a chart without exporting a single row.",
          "image": {
            "src": "/free/images/features/stock-chart-on-laptop.webp",
            "alt": "A stock market chart on a laptop screen"
          }
        },
        {
          "id": "docs",
          "title": "Docs",
          "description": "Specs live beside the tickets they describe, not in another tool.",
          "image": {
            "src": "/free/images/hero/laptop-code-desk.webp",
            "alt": "An open laptop showing code on a desk, with a phone and sunglasses"
          }
        },
        {
          "id": "spaces",
          "title": "Spaces",
          "description": "Give each team a home that still rolls into the company view.",
          "image": {
            "src": "/free/images/about/statement-band-2.webp",
            "alt": "A bright lounge with white chairs, a floor lamp and a glass partition"
          }
        }
      ]
    },
    "ar": {
      "tiles": [
        {
          "id": "board",
          "title": "اللوحة",
          "description": "اسحب العمل بين الحالات فتُعاد حساب كل تاريخ مرتبط به.",
          "image": {
            "src": "/free/images/features/team-around-meeting-table.webp",
            "alt": "أشخاص جالسون حول طاولة في اجتماع"
          }
        },
        {
          "id": "chart",
          "title": "الرسم البياني",
          "description": "يتحوّل أي عرض إلى رسم بياني دون تصدير صف واحد.",
          "image": {
            "src": "/free/images/features/stock-chart-on-laptop.webp",
            "alt": "رسم بياني لسوق الأسهم على شاشة حاسوب محمول"
          }
        },
        {
          "id": "docs",
          "title": "المستندات",
          "description": "تعيش المواصفات إلى جانب التذاكر التي تصفها، لا في أداة أخرى.",
          "image": {
            "src": "/free/images/hero/laptop-code-desk.webp",
            "alt": "حاسوب محمول مفتوح يعرض شيفرة على مكتب، بجانبه هاتف ونظارة شمسية"
          }
        },
        {
          "id": "spaces",
          "title": "المساحات",
          "description": "امنح كل فريق مساحته الخاصة مع بقائها ضمن عرض الشركة.",
          "image": {
            "src": "/free/images/about/statement-band-2.webp",
            "alt": "صالة مضيئة فيها كراسٍ بيضاء ومصباح أرضي وحاجز زجاجي"
          }
        }
      ]
    }
  }
}
