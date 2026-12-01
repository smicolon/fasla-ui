/**
 * The Free blocks switch: NEXT_PUBLIC_FREE_BLOCKS, on in `next dev` and in a
 * build only when it is "1" (next.config.mjs). With it on the docs have the
 * Free blocks page, first in the sidebar, and the Mahaam template's page; with
 * it off neither is built. It is tested where it gates code, written out, so the
 * bundler drops the dead branch (as for the Pro switch, lib/pro-install-page.ts).
 */

/**
 * The free blocks (MIT), for the Free blocks page and the "Free" badges in the
 * Pro family pages: every free Type by family, with its number in the family (the
 * preview host's address, `hero/6`), its registry name and its English and
 * Arabic names, and each family's desktop canvas (the smallest width at which all
 * its Types show their desktop layout). packages/fasla-ui/free-blocks.json lists
 * the same registry names; tests/free-blocks.test.mjs checks the two agree.
 */
export type FreeType = { slug: string; n: number; name: { en: string; ar: string } }
export type FreeFamily = { key: string; name: string; ar: string; desktop: number; types: FreeType[] }

export const FREE_FAMILIES: FreeFamily[] = [
  {
    key: "navbar",
    name: "Navbar",
    ar: "شريط التنقل",
    desktop: 1024,
    types: [
      { slug: "navbar-default", n: 1, name: { en: "Default", ar: "الافتراضي" } },
      { slug: "navbar-with-dropdown", n: 2, name: { en: "With Dropdown", ar: "مع قائمة منسدلة" } },
      { slug: "navbar-with-icon-indicator-avatar", n: 3, name: { en: "With Icon Indicator & Avatar", ar: "مع مؤشر الإشعارات والصورة الرمزية" } },
      { slug: "navbar-with-centered-logo", n: 4, name: { en: "With Centered Logo", ar: "مع شعار في الوسط" } },
      { slug: "navbar-with-cta-button", n: 5, name: { en: "With CTA Button", ar: "مع زر إجراء" } },
      { slug: "navbar-with-submenu", n: 6, name: { en: "With Submenu", ar: "مع قائمة فرعية" } },
      { slug: "navbar-rounded", n: 7, name: { en: "Rounded", ar: "مستدير" } },
      { slug: "navbar-with-search-input", n: 8, name: { en: "With Search Input", ar: "مع حقل بحث" } },
      { slug: "navbar-multiple-icon", n: 9, name: { en: "Multiple Icon", ar: "أيقونات متعددة" } },
      { slug: "navbar-multiple-action", n: 10, name: { en: "Multiple Action", ar: "إجراءات متعددة" } },
      { slug: "navbar-extended-at-top", n: 11, name: { en: "Extended at Top", ar: "مع شريط علوي" } },
      { slug: "navbar-small", n: 12, name: { en: "Small", ar: "صغير" } },
      { slug: "navbar-rounded-small", n: 13, name: { en: "Rounded Small", ar: "صغير مستدير" } },
      { slug: "navbar-centered-floating", n: 14, name: { en: "Centered Floating", ar: "عائم في الوسط" } },
      { slug: "navbar-active-action-with-border", n: 15, name: { en: "Active Action with Border", ar: "رابط نشط بخط" } },
      { slug: "navbar-active-action-with-round", n: 16, name: { en: "Active Action with Round", ar: "رابط نشط بنقطة" } },
      { slug: "navbar-e-commerce", n: 17, name: { en: "E-commerce", ar: "متجر إلكتروني" } },
    ],
  },
  {
    key: "hero",
    name: "Hero",
    ar: "القسم الرئيسي",
    desktop: 1440,
    types: [
      { slug: "hero-framed-full-bleed", n: 6, name: { en: "Framed Full-Bleed", ar: "صورة كاملة في إطار" } },
      { slug: "hero-split-band-headline", n: 11, name: { en: "Split Band Headline", ar: "شريط منقسم" } },
      { slug: "hero-framed-studio-card", n: 15, name: { en: "Framed Studio Card", ar: "بطاقة استوديو مؤطرة" } },
      { slug: "hero-masked-type-reveal", n: 22, name: { en: "Masked Type Reveal", ar: "كشف عبر الحروف" } },
      { slug: "hero-video-spotlight", n: 25, name: { en: "Video Spotlight", ar: "فيلم في الواجهة" } },
      { slug: "hero-scramble-decode", n: 27, name: { en: "Scramble Decode", ar: "فك التشفير" } },
    ],
  },
  {
    key: "pricing",
    name: "Pricing",
    ar: "الأسعار",
    desktop: 1184,
    types: [
      { slug: "pricing-tiers", n: 1, name: { en: "Pricing Tiers", ar: "فئات الأسعار" } },
    ],
  },
  {
    key: "footer",
    name: "Footer",
    ar: "التذييل",
    desktop: 1184,
    types: [
      { slug: "footer-four-column-directory", n: 1, name: { en: "Four-Column Directory", ar: "دليل بأربعة أعمدة" } },
      { slug: "footer-wide-sitemap-mega", n: 2, name: { en: "Wide Sitemap Mega", ar: "خريطة موقع واسعة" } },
      { slug: "footer-newsletter-split", n: 14, name: { en: "Newsletter Split", ar: "نشرة بريدية مع روابط" } },
      { slug: "footer-contact-first", n: 21, name: { en: "Contact-First", ar: "التواصل أولًا" } },
    ],
  },
  {
    key: "authentications",
    name: "Authentications",
    ar: "تسجيل الدخول",
    desktop: 1024,
    types: [
      { slug: "auth-centered-card-sign-in", n: 1, name: { en: "Centered Card Sign In", ar: "بطاقة دخول في الوسط" } },
      { slug: "auth-social-first-sign-in", n: 2, name: { en: "Social-First Sign In", ar: "الدخول بالحسابات أولًا" } },
      { slug: "auth-minimal-centered-sign-in", n: 5, name: { en: "Minimal Centered Sign In", ar: "دخول بسيط في الوسط" } },
      { slug: "auth-tabbed-sign-in-sign-up", n: 8, name: { en: "Tabbed Sign In / Sign Up", ar: "دخول وتسجيل بتبويبين" } },
      { slug: "auth-forgot-password", n: 14, name: { en: "Forgot Password", ar: "نسيت كلمة المرور" } },
      { slug: "auth-photo-background-sign-in", n: 19, name: { en: "Photo Background Sign In", ar: "دخول على خلفية صورة" } },
      { slug: "auth-waitlist-early-access", n: 26, name: { en: "Waitlist Early Access", ar: "قائمة انتظار الوصول المبكر" } },
    ],
  },
  {
    key: "blog-cards",
    name: "Blog Cards",
    ar: "بطاقات المدونة",
    desktop: 1216,
    types: [
      { slug: "blog-cards-classic-3-up-grid", n: 1, name: { en: "Classic 3-Up Grid", ar: "شبكة كلاسيكية بثلاث بطاقات" } },
      { slug: "blog-cards-featured-two-up", n: 2, name: { en: "Featured + Two-Up", ar: "شبكة مقال مميز ومقالين" } },
      { slug: "blog-cards-overlay-photo-trio", n: 7, name: { en: "Overlay Photo Trio", ar: "شبكة ثلاث صور بنص فوقها" } },
    ],
  },
  {
    key: "careers",
    name: "Careers",
    ar: "الوظائف",
    desktop: 1216,
    types: [
      { slug: "careers-open-roles-hairline-list", n: 1, name: { en: "Open Roles — Hairline List", ar: "قائمة وظائف بخط رفيع" } },
      { slug: "careers-featured-role-spotlight", n: 7, name: { en: "Featured Role Spotlight", ar: "الوظيفة المميزة" } },
      { slug: "careers-perks-benefits", n: 8, name: { en: "Perks & Benefits", ar: "المزايا" } },
    ],
  },
  {
    key: "contact-us",
    name: "Contact Us",
    ar: "تواصل معنا",
    desktop: 1216,
    types: [
      { slug: "contact-us-classic-centered", n: 1, name: { en: "Classic Centered", ar: "Classic Centered" } },
      { slug: "contact-us-ruled-split-form", n: 5, name: { en: "Ruled Split Form", ar: "Ruled Split Form" } },
      { slug: "contact-us-map-split", n: 12, name: { en: "Map Split", ar: "Map Split" } },
      { slug: "contact-us-named-owners", n: 17, name: { en: "Named Owners", ar: "Named Owners" } },
    ],
  },
  {
    key: "features",
    name: "Features",
    ar: "المميزات",
    desktop: 1152,
    types: [
      { slug: "features-icon-card-grid", n: 1, name: { en: "Icon Card Grid", ar: "شبكة بطاقات الأيقونات" } },
      { slug: "features-split-photo-icon-list", n: 7, name: { en: "Split Photo + Icon List", ar: "صورة وقائمة أيقونات" } },
      { slug: "features-media-rail", n: 11, name: { en: "Media Rail", ar: "شريط صور أفقي" } },
    ],
  },
  {
    key: "how-it-works",
    name: "How it Works",
    ar: "كيف يعمل",
    desktop: 1440,
    types: [
      { slug: "how-it-works-center-spine-timeline", n: 1, name: { en: "Center Spine Timeline", ar: "Center Spine Timeline" } },
      { slug: "how-it-works-numbered-photo-steps", n: 6, name: { en: "Numbered Photo Steps", ar: "Numbered Photo Steps" } },
      { slug: "how-it-works-overlay-numeral-cards", n: 9, name: { en: "Overlay Numeral Cards", ar: "Overlay Numeral Cards" } },
      { slug: "how-it-works-photo-rail-progress", n: 14, name: { en: "Photo Rail + Progress", ar: "Photo Rail + Progress" } },
    ],
  },
  {
    key: "social-proof",
    name: "Social Proof",
    ar: "آراء العملاء",
    desktop: 1248,
    types: [
      { slug: "social-proof-classic-trio-grid", n: 1, name: { en: "Classic Trio Grid", ar: "شبكة ثلاثية كلاسيكية" } },
      { slug: "social-proof-vertical-column-wall", n: 5, name: { en: "Vertical Column Wall", ar: "جدار من الأعمدة" } },
      { slug: "social-proof-app-review-row", n: 7, name: { en: "App Review Row", ar: "صف تقييمات التطبيقات" } },
      { slug: "social-proof-dark-editorial-split", n: 9, name: { en: "Dark Editorial Split", ar: "تقسيم تحريري داكن" } },
      { slug: "social-proof-spotlight-carousel", n: 15, name: { en: "Spotlight Carousel", ar: "عارض الاقتباسات البارزة" } },
      { slug: "social-proof-progress-carousel", n: 17, name: { en: "Progress Carousel", ar: "عارض بشريط تقدّم" } },
    ],
  },
  {
    key: "team",
    name: "Team",
    ar: "الفريق",
    desktop: 1440,
    types: [
      { slug: "team-leadership-grid", n: 1, name: { en: "Leadership Grid", ar: "شبكة القيادة" } },
      { slug: "team-portrait-wall", n: 2, name: { en: "Portrait Wall", ar: "جدار الصور" } },
    ],
  },
  {
    key: "faq",
    name: "FAQ",
    ar: "الأسئلة الشائعة",
    desktop: 1024,
    types: [
      { slug: "faq-classic-centered", n: 1, name: { en: "Classic Centered", ar: "كلاسيكي في الوسط" } },
      { slug: "faq-split-sticky", n: 2, name: { en: "Split Sticky", ar: "مقسوم بعنوان ثابت" } },
      { slug: "faq-grouped-sections", n: 13, name: { en: "Grouped Sections", ar: "أقسام مجمّعة" } },
      { slug: "faq-newsletter-close", n: 23, name: { en: "Newsletter Close", ar: "خاتمة بالنشرة البريدية" } },
      { slug: "faq-media-split", n: 25, name: { en: "Media Split", ar: "مقسوم مع صورة" } },
    ],
  },
  {
    key: "error-state",
    name: "Error State",
    ar: "صفحات الأخطاء",
    desktop: 1024,
    types: [
      { slug: "error-state-centered-minimal", n: 1, name: { en: "Centered Minimal", ar: "بسيط في الوسط" } },
      { slug: "error-state-search-recovery", n: 2, name: { en: "Search Recovery", ar: "العودة بالبحث" } },
      { slug: "error-state-light-editorial", n: 13, name: { en: "Light Editorial", ar: "تحريري خفيف" } },
      { slug: "error-state-layered-badge-centered", n: 14, name: { en: "Layered Badge Centered", ar: "شارة بطبقات في الوسط" } },
    ],
  },
  {
    key: "gallery",
    name: "Gallery",
    ar: "معرض الصور",
    desktop: 1216,
    types: [
      { slug: "gallery-culture-photo-grid", n: 1, name: { en: "Culture Photo Grid", ar: "شبكة صور الفريق" } },
      { slug: "gallery-filter-tabs-grid", n: 6, name: { en: "Filter Tabs + Grid", ar: "شبكة بتبويبات للتصفية" } },
      { slug: "gallery-social-feed-strip", n: 12, name: { en: "Social Feed Strip", ar: "شريط منشورات التواصل" } },
    ],
  },
  {
    key: "logo-cloud",
    name: "Logo Cloud",
    ar: "شعارات الشركاء",
    desktop: 1280,
    types: [
      { slug: "logo-cloud-centered-caption-row", n: 1, name: { en: "Centered Caption Row", ar: "صف بتعليق في الوسط" } },
      { slug: "logo-cloud-heading-grid", n: 2, name: { en: "Heading Grid", ar: "شبكة بعنوان" } },
    ],
  },
  {
    key: "about",
    name: "About",
    ar: "من نحن",
    desktop: 1216,
    types: [
      { slug: "about-mission-statement-hero", n: 1, name: { en: "Mission Statement Hero", ar: "واجهة بيان المهمة" } },
      { slug: "about-values-spotlight", n: 4, name: { en: "Values Spotlight", ar: "القيم تحت الضوء" } },
      { slug: "about-approach-stack-cards", n: 6, name: { en: "Approach Stack Cards", ar: "بطاقات المنهج المكدّسة" } },
      { slug: "about-bento", n: 8, name: { en: "Bento", ar: "بنتو" } },
    ],
  },
]

/** The free template: Mahaam, its registry name and its desktop canvas. */
export const FREE_TEMPLATE = { slug: "mahaam", key: "mahaam", name: "Mahaam", ar: "مهام", desktop: 1440 } as const

/** Every free Type, in family order. */
export const FREE_TYPES = FREE_FAMILIES.flatMap((family) => family.types.map((type) => ({ ...type, family: family.key })))

/** The free Type at a family's number, or undefined: a Pro Type. */
export const freeType = (family: string, n: number) => FREE_TYPES.find((type) => type.family === family && type.n === n)

/** How many of a family's Types are free. */
export const freeCount = (family: string) => FREE_TYPES.filter((type) => type.family === family).length

/** The Free blocks page's route, locale-agnostic like every catalogue path. */
export const FREE_BLOCKS_PATH = "/docs/free-blocks/" as const

/** The free template's page. */
export const FREE_TEMPLATE_PATH = "/docs/templates/mahaam/" as const

/** The command that installs a free block: the Fasla CLI, no token. */
export const freeInstallCommand = (slug: string) => `npx @smicolon/fasla-ui@latest add ${slug}`

/**
 * The Free blocks page's tabs, its "On this page" list and the address hash
 * stay on one family. `shown` is the tab the reader chose ("all" or a family
 * key); `inView` is, while "all" is shown, the family whose heading has
 * scrolled up past the header (null above the first one).
 */

/** The family a hash names (`#footer`), or "all" for none or an unknown one. */
export function familyFromHash(hash: string, keys: readonly string[]): string {
  const key = decodeURIComponent(hash.replace(/^#/, ""))
  return keys.includes(key) ? key : "all"
}

/** The hash a choice writes: `#footer`, or none for "all". */
export const hashFor = (shown: string) => (shown === "all" ? "" : `#${shown}`)

/**
 * The family in view: the last whose heading's top is at or above `offset`;
 * at the bottom of the page, the last family; null above the first heading.
 */
export function familyInView(tops: { key: string; top: number }[], offset: number, atBottom: boolean): string | null {
  if (tops.length === 0) return null
  if (atBottom) return tops[tops.length - 1]!.key
  let current: string | null = null
  for (const { key, top } of tops) {
    if (top <= offset) current = key
    else break
  }
  return current
}

/** The tab underlined: the chosen family, or with "all" the family in view (else "all"). */
export const underlinedTab = (shown: string, inView: string | null) => (shown === "all" ? (inView ?? "all") : shown)

/** The "On this page" item highlighted: the chosen family, or with "all" the family in view (else the first). */
export const highlightedFamily = (shown: string, inView: string | null, first: string) => (shown === "all" ? (inView ?? first) : shown)
