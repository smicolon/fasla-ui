/**
 * The demo photos of the free blog-cards Types, as Figma shows them, by the Type's
 * name without its family prefix and by language. The files are in
 * apps/docs/public/free/, which Storybook serves.
 */
export const blogCardsPhotos: Record<string, Record<"en" | "ar", Record<string, unknown>>> = {
  "classic-3-up-grid": {
    "en": {
      "posts": [
        {
          "category": "Design Systems",
          "readTime": "9 min read",
          "title": "Why we rebuilt every token as a variable",
          "summary": "Six months of drift taught us that a hex code in a style is a promise you cannot keep. Here is the migration, and what it cost.",
          "author": "Karim Nasser",
          "date": "Aug 18, 2026",
          "href": "#",
          "image": {
            "src": "/free/images/blog-cards/photo-02.webp",
            "alt": "A bright room with a white desk, shelves and a pink chair"
          }
        },
        {
          "category": "RTL & Arabic",
          "readTime": "12 min read",
          "title": "Arabic type on the web: what breaks & why",
          "summary": "Line height, kashida, and the quiet assumptions baked into most UI kits — a field guide from building Fasla's RTL layer.",
          "author": "Noor Al-Amin",
          "date": "Aug 11, 2026",
          "href": "#",
          "image": {
            "src": "/free/images/blog-cards/photo-10.webp",
            "alt": "An open book seen from its spine"
          }
        },
        {
          "category": "Foundations",
          "readTime": "6 min read",
          "title": "The 8-point grid is not a religion",
          "summary": "Where a strict spacing scale helps, where it fights the content, and how we decide which rule wins.",
          "author": "Lina Haddad",
          "date": "Aug 4, 2026",
          "href": "#",
          "image": {
            "src": "/free/images/blog-cards/photo-13.webp",
            "alt": "A misty lake between mountains at dawn"
          }
        }
      ]
    },
    "ar": {
      "posts": [
        {
          "category": "أنظمة التصميم",
          "readTime": "قراءة 9 دقائق",
          "title": "لماذا أعدنا بناء كل رمز تصميمي كمتغيّر",
          "summary": "ستة أشهر من الانحراف علّمتنا أن كود اللون داخل نمطٍ ما وعدٌ لا يمكن الوفاء به. إليكم قصة الترحيل وما كلّفنا.",
          "author": "كريم ناصر",
          "date": "18 أغسطس 2026",
          "href": "#",
          "image": {
            "src": "/free/images/blog-cards/photo-02.webp",
            "alt": "غرفة مضيئة فيها مكتب أبيض ورفوف وكرسي وردي"
          }
        },
        {
          "category": "العربية وRTL",
          "readTime": "قراءة 12 دقيقة",
          "title": "الخط العربي على الويب: ما الذي ينكسر ولماذا",
          "summary": "ارتفاع السطر، والكشيدة، والافتراضات الصامتة المخبوءة في معظم أطقم الواجهات، وهو دليل ميداني من بناء طبقة RTL في فاصلة.",
          "author": "نور الأمين",
          "date": "11 أغسطس 2026",
          "href": "#",
          "image": {
            "src": "/free/images/blog-cards/photo-10.webp",
            "alt": "كتاب مفتوح يظهر من جهة كعبه"
          }
        },
        {
          "category": "الأساسيات",
          "readTime": "قراءة 6 دقائق",
          "title": "شبكة الثماني نقاط ليست عقيدة",
          "summary": "أين يفيد مقياس التباعد الصارم، وأين يصطدم بالمحتوى، وكيف نقرر أي قاعدة تنتصر.",
          "author": "لينا حدّاد",
          "date": "4 أغسطس 2026",
          "href": "#",
          "image": {
            "src": "/free/images/blog-cards/photo-13.webp",
            "alt": "بحيرة ضبابية بين الجبال عند الفجر"
          }
        }
      ]
    }
  },
  "featured-two-up": {
    "en": {
      "posts": [
        {
          "category": "Engineering",
          "readTime": "8 min read",
          "title": "Shipping dark mode without a second design file",
          "summary": "One component tree, two modes, zero duplicated frames. The variable structure that made it possible.",
          "author": "Tomas Berg",
          "date": "Jul 28, 2026",
          "href": "#",
          "image": {
            "src": "/free/images/blog-cards/photo-16.webp",
            "alt": "Bare trees reflected in a misty lake"
          }
        },
        {
          "category": "Design Systems",
          "readTime": "7 min read",
          "title": "Naming things: a spacing scale that survives handoff",
          "author": "Karim Nasser",
          "date": "Jul 21, 2026",
          "href": "#",
          "image": {
            "src": "/free/images/blog-cards/photo-15.webp",
            "alt": "A small pine on a frosty islet in the mist"
          }
        },
        {
          "category": "RTL & Arabic",
          "readTime": "10 min read",
          "title": "Mirroring is not flipping",
          "author": "Noor Al-Amin",
          "date": "Jul 14, 2026",
          "href": "#",
          "image": {
            "src": "/free/images/blog-cards/photo-14.webp",
            "alt": "A still lake with mist and dark trees"
          }
        }
      ]
    },
    "ar": {
      "posts": [
        {
          "category": "الهندسة",
          "readTime": "قراءة 8 دقائق",
          "title": "إطلاق الوضع الداكن دون ملف تصميم ثانٍ",
          "summary": "شجرة مكوّنات واحدة، ووضعان، وصفر إطارات مكررة. بنية المتغيرات التي جعلت ذلك ممكنًا.",
          "author": "توماس بيرغ",
          "date": "28 يوليو 2026",
          "href": "#",
          "image": {
            "src": "/free/images/blog-cards/photo-16.webp",
            "alt": "أشجار عارية تنعكس على بحيرة ضبابية"
          }
        },
        {
          "category": "أنظمة التصميم",
          "readTime": "قراءة 7 دقائق",
          "title": "تسمية الأشياء: مقياس تباعد يصمد بعد التسليم",
          "author": "كريم ناصر",
          "date": "21 يوليو 2026",
          "href": "#",
          "image": {
            "src": "/free/images/blog-cards/photo-15.webp",
            "alt": "شجرة صنوبر صغيرة على جزيرة صقيعية وسط الضباب"
          }
        },
        {
          "category": "العربية وRTL",
          "readTime": "قراءة 10 دقائق",
          "title": "الانعكاس ليس مجرد قلب",
          "author": "نور الأمين",
          "date": "14 يوليو 2026",
          "href": "#",
          "image": {
            "src": "/free/images/blog-cards/photo-14.webp",
            "alt": "بحيرة ساكنة يلفها الضباب وأشجار داكنة"
          }
        }
      ]
    }
  },
  "overlay-photo-trio": {
    "en": {
      "posts": [
        {
          "category": "RTL & Arabic",
          "readTime": "10 min",
          "title": "Mirroring is not flipping",
          "summary": "The layout rules that actually change in RTL — and the ones designers keep mirroring by mistake.",
          "href": "#",
          "image": {
            "src": "/free/images/blog-cards/photo-05.webp",
            "alt": "A garden of slender trees seen through a large window"
          }
        },
        {
          "category": "Foundations",
          "readTime": "5 min",
          "title": "Motion, with restraint",
          "summary": "Three durations and two curves cover almost everything. Everything else is a special case that needs a reason.",
          "href": "#",
          "image": {
            "src": "/free/images/blog-cards/photo-06.webp",
            "alt": "A row of ceramic vases on a shelf against a white wall"
          }
        },
        {
          "category": "Typography",
          "readTime": "7 min",
          "title": "Specimens are for arguing",
          "summary": "A specimen that only flatters the typeface is useless. Build the one that shows where it fails.",
          "href": "#",
          "image": {
            "src": "/free/images/blog-cards/photo-03.webp",
            "alt": "A long corridor with a slatted wooden floor and glass cases"
          }
        }
      ]
    },
    "ar": {
      "posts": [
        {
          "category": "العربية وRTL",
          "readTime": "10 دقائق",
          "title": "الانعكاس ليس مجرد قلب",
          "summary": "قواعد التخطيط التي تتغير فعلًا في RTL، وتلك التي يعكسها المصممون بالخطأ.",
          "href": "#",
          "image": {
            "src": "/free/images/blog-cards/photo-05.webp",
            "alt": "حديقة بأشجار نحيلة تظهر عبر نافذة كبيرة"
          }
        },
        {
          "category": "الأساسيات",
          "readTime": "5 دقائق",
          "title": "رموز الحركة وضبط النفس",
          "summary": "ثلاث مدد ومنحنيان يغطيان كل شيء تقريبًا. وما عدا ذلك حالة خاصة تحتاج مبررًا.",
          "href": "#",
          "image": {
            "src": "/free/images/blog-cards/photo-06.webp",
            "alt": "صف من المزهريات الخزفية على رف أمام جدار أبيض"
          }
        },
        {
          "category": "التايبوغرافيا",
          "readTime": "7 دقائق",
          "title": "عيّنات الخطوط وُجدت لنجادلها",
          "summary": "العينة التي تجامل الخط بلا فائدة. ابنِ العينة التي تكشف مواضع فشله.",
          "href": "#",
          "image": {
            "src": "/free/images/blog-cards/photo-03.webp",
            "alt": "ممر طويل بأرضية خشبية مشقوقة وواجهات زجاجية"
          }
        }
      ]
    }
  }
}
