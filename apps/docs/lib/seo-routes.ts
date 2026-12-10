import type { Metadata } from "next"
import { locales, defaultLocale, type Locale } from "@/i18n/routing"
import { registryCounts } from "@/lib/registry"
import { AGENT_GUIDE_PATH, AGENT_GUIDE_PRO_PATH, FIGMA_FILE_PATH, INSTALL_FREE_PAGE_PATH, PRO_INSTALL_PATH } from "@/lib/pro-install-page"
import { FREE_BLOCKS_PATH, freeCount } from "@/lib/free-blocks"
import { FIGMA_FAMILIES, FREE_FAMILY_PAGES, GALLERY_FAMILIES, GALLERY_TEMPLATES, NAVBAR_PATH, familyKey } from "@/lib/pro-gallery"

export const SITE_URL = "https://fasla.smicolon.com"

export type ComponentCategory = "UI Primitives" | "Effects"

type CoreRoute = {
  kind: "core"
  path: "/" | "/docs/" | "/docs/installation/"
  title: string
  description: string
  h1: string
  /** Arabic title and description, for routes whose page body is Arabic on /ar. */
  ar?: { title: string; description: string; h1?: string }
}

/** Arabic counted noun, matching the plural forms of home.eyebrow in ar.json. */
function arabicComponentCount(count: number): string {
  const forms: Record<Intl.LDMLPluralRule, string> = {
    zero: "لا مكوّنات",
    one: "مكوّنًا واحدًا",
    two: "مكوّنين",
    few: `${count} مكوّنات`,
    many: `${count} مكوّنًا`,
    other: `${count} مكوّن`,
  }
  return forms[new Intl.PluralRules("ar").select(count)]
}

type ComponentRoute = {
  kind: "component"
  path: `/docs/components/${string}/`
  title: string
  description: string
  h1: string
  category: ComponentCategory
  /**
   * Arabic name, title and description, for component pages whose body is
   * Arabic on /ar: the Arabic name with the English in parentheses.
   */
  ar?: { title: string; description: string; h1: string }
}

/** A page of the docs' Blocks section. Its body is Arabic on /ar. */
type BlocksRoute = {
  kind: "blocks"
  path: `/docs/blocks/${string}/`
  title: string
  description: string
  h1: string
  ar: { title: string; description: string; h1: string }
}

/** A Fasla Pro template's page. Its body is Arabic on /ar. */
type TemplatesRoute = {
  kind: "templates"
  path: "/docs/templates/" | `/docs/templates/${string}/`
  title: string
  description: string
  h1: string
  ar: { title: string; description: string; h1: string }
}

/** A page of the Docs section after Installation. Its body is Arabic on /ar. */
type DocsRoute = {
  kind: "docs"
  path: typeof INSTALL_FREE_PAGE_PATH | typeof PRO_INSTALL_PATH | typeof FIGMA_FILE_PATH | typeof AGENT_GUIDE_PATH | typeof AGENT_GUIDE_PRO_PATH
  title: string
  description: string
  h1: string
  ar: { title: string; description: string; h1: string }
}

/** The Free blocks page. Its body is Arabic on /ar. */
type FreeRoute = {
  kind: "free"
  path: typeof FREE_BLOCKS_PATH
  title: string
  description: string
  h1: string
  ar: { title: string; description: string; h1: string }
}

/**
 * A block family's page while only the Free blocks switch is on: its free
 * Types only. Not in the sidebar; the home page's family cards link to it.
 */
type FreeFamilyRoute = {
  kind: "freeFamily"
  path: `/docs/blocks/${string}/`
  title: string
  description: string
  h1: string
  ar: { title: string; description: string; h1: string }
}

export type SeoRoute = CoreRoute | ComponentRoute | DocsRoute | BlocksRoute | TemplatesRoute | FreeRoute | FreeFamilyRoute

/** Every route the site can have; `routes` below is the ones this build publishes. */
const catalogue = [
  {
    kind: "core",
    path: "/",
    title: "Fasla — Arabic‑first blocks, components & templates",
    description: `${registryCounts.total} accessible React components — primitives and motion effects for Tailwind CSS. The CLI copies the source into your project. MIT-licensed core.`,
    h1: "Arabic‑first blocks, components & templates",
    ar: {
      title: "كتل ومكوّنات وقوالب، بالعربية أولًا | فاصلة",
      description: `مكتبة تضمّ ${arabicComponentCount(registryCounts.total)} تراعي الوصولية: مكوّنات أساسية وتأثيرات حركية مبنيّة على Tailwind CSS. تنسخ أداة الأوامر الشيفرة المصدرية إلى مشروعك. النواة برخصة MIT.`,
    },
  },
  {
    kind: "core",
    path: "/docs/",
    title: "Fasla Documentation: React Components and Effects",
    description:
      "Explore Fasla documentation for reusable React primitives, animated effects, and copy-paste implementation guidance.",
    h1: "Introduction",
    ar: {
      title: "توثيق فاصلة: مكوّنات React والتأثيرات",
      description:
        "استكشف توثيق فاصلة: مكوّنات أساسية قابلة لإعادة الاستخدام، وتأثيرات حركية، وإرشادات تطبيق جاهزة للنسخ واللصق.",
    },
  },
  {
    kind: "core",
    path: "/docs/installation/",
    title: "Install Fasla for React and Tailwind CSS",
    description:
      "Install Fasla with the CLI or manually, then configure React, TypeScript, Tailwind CSS, and the shared component utilities.",
    h1: "Install free components",
    ar: {
      title: "ثبّت فاصلة في مشروع React مع Tailwind CSS",
      description:
        "ثبّت فاصلة بأداة الأوامر (CLI) أو يدويًا، ثم اضبط إعدادات Tailwind CSS والدالة المساعدة cn في مشروعك.",
      h1: "تثبيت المكوّنات المجانية",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/button/",
    title: "Button React Component | Fasla",
    description:
      "Add an accessible React button in five types and three tones, four sizes and two radii, with a loading state and a link that is always underlined.",
    h1: "Button",
    ar: {
      title: "زر (Button) لتطبيقات React | فاصلة",
      description:
        "أضف مكوّن زر بخمسة أنماط وثلاثة ألوان دلالية وأربعة أحجام وشكلين للزوايا، مع حالة تحميل ورابط تحته خط دائمًا.",
      h1: "زر (Button)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/icon-button/",
    title: "Icon Button React Component | Fasla",
    description:
      "Add an accessible square React icon button in four types and three tones, four sizes and two radii, with a warning when it has no accessible name.",
    h1: "Icon Button",
    ar: {
      title: "زر الأيقونة (Icon Button) لتطبيقات React | فاصلة",
      description:
        "أضف زر أيقونة مربّعًا بأربعة أنماط وثلاثة ألوان دلالية وأربعة أحجام وشكلين للزوايا، مع تحذير إذا لم يكن له اسم يقرؤه قارئ الشاشة.",
      h1: "زر الأيقونة (Icon Button)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/input/",
    title: "Input React Component | Fasla",
    description:
      "Use a typed React text input with validation states, icon support, accessible focus styles, and Tailwind customization.",
    h1: "Input",
    ar: {
      title: "حقل الإدخال (Input) لتطبيقات React | فاصلة",
      description:
        "استخدم مكوّن حقل الإدخال (Input) لإدخال النص، مع حالات التحقق والأيقونات وحلقة تركيز واضحة، وتخصيص سهل عبر Tailwind.",
      h1: "حقل الإدخال (Input)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/input-number/",
    title: "Input Number React Component | Fasla",
    description:
      "Add a React number field with step buttons in five layouts, min and max limits, keyboard stepping, Western digits and RTL.",
    h1: "Input Number",
    ar: {
      title: "حقل الإدخال الرقمي (Input Number) لتطبيقات React | فاصلة",
      description:
        "أضف مكوّن حقل الإدخال الرقمي (Input Number) لإدخال الأعداد، مع أزرار زيادة وإنقاص بخمسة تخطيطات، وحدّين أدنى وأعلى، وأرقام لاتينية في اللغتين.",
      h1: "حقل الإدخال الرقمي (Input Number)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/input-otp/",
    title: "OTP Input React Component | Fasla",
    description:
      "Add a React one-time code field with a slot per digit, SMS autofill, paste and four layouts, built on input-otp and mirrored for RTL.",
    h1: "OTP Input",
    ar: {
      title: "حقل الرمز (OTP Input) لتطبيقات React | فاصلة",
      description:
        "أضف حقل الرمز (OTP Input) لإدخال رموز التحقق، بخانة لكل رقم مع الملء التلقائي من الرسائل النصية واللصق وأربعة تخطيطات، ويمتلئ من اليمين في الصفحات العربية.",
      h1: "حقل الرمز (OTP Input)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/card/",
    title: "Card React Component | Fasla",
    description:
      "Compose React card layouts from accessible header, title, description, content, and footer building blocks.",
    h1: "Card",
    ar: {
      title: "بطاقة (Card) لتطبيقات React | فاصلة",
      description:
        "ركّب مكوّن بطاقة (Card) من أجزاء جاهزة تراعي إتاحة الوصول (accessibility): الرأس والعنوان والوصف والمحتوى والتذييل.",
      h1: "بطاقة (Card)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/badge/",
    title: "Badge React Component | Fasla",
    description:
      "Display compact React status indicators and labels with reusable badge variants and semantic Tailwind styling.",
    h1: "Badge",
    ar: {
      title: "شارة (Badge) لتطبيقات React | فاصلة",
      description:
        "اعرض حالات وتسميات قصيرة بمكوّن شارة (Badge)، بأنماط (variant) قابلة لإعادة الاستخدام وألوان دلالية من Tailwind.",
      h1: "شارة (Badge)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/skeleton/",
    title: "Skeleton Loading Components for React | Fasla",
    description:
      "Create accessible React loading placeholders for text, avatars, cards, and custom content layouts with Fasla skeletons.",
    h1: "Skeleton",
    ar: {
      title: "هيكل التحميل (Skeleton) لتطبيقات React | فاصلة",
      description:
        "اعرض عناصر نائبة أثناء التحميل بمكوّن هيكل التحميل (Skeleton)، للنصوص والصور الرمزية والبطاقات وأي تخطيط آخر.",
      h1: "هيكل التحميل (Skeleton)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/avatar/",
    title: "Avatar React Component | Fasla",
    description:
      "Represent people with a React avatar: photo, initials or icon fallback, three sizes, an optional border and a presence dot.",
    h1: "Avatar",
    ar: {
      title: "صورة رمزية (Avatar) لتطبيقات React | فاصلة",
      description:
        "مثّل الأشخاص بمكوّن صورة رمزية (Avatar): صورة شخصية أو أحرف أولى أو أيقونة بديلة، بثلاثة أحجام، مع إطار ونقطة حالة اختياريين.",
      h1: "صورة رمزية (Avatar)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/status-indicator/",
    title: "Status Indicator React Component | Fasla",
    description:
      "Show online, away, busy or offline presence with a React status dot whose accessible name follows the page language.",
    h1: "Status Indicator",
    ar: {
      title: "مؤشر الحالة (Status Indicator) لتطبيقات React | فاصلة",
      description:
        "اعرض حالة الاتصال بمكوّن مؤشر الحالة (Status Indicator): متصل أو غائب أو مشغول أو غير متصل، باسم يتبع لغة الصفحة.",
      h1: "مؤشر الحالة (Status Indicator)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/checkbox/",
    title: "Checkbox React Component | Fasla",
    description:
      "Add an accessible React checkbox for binary selections with controlled state, labels, and keyboard interaction.",
    h1: "Checkbox",
    ar: {
      title: "خانة الاختيار (Checkbox) لتطبيقات React | فاصلة",
      description:
        "أضف مكوّن خانة الاختيار (Checkbox) للاختيارات الثنائية، مع التحكم بالحالة وتسمية واضحة ودعم لوحة المفاتيح.",
      h1: "خانة الاختيار (Checkbox)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/radio/",
    title: "Radio React Component | Fasla",
    description:
      "Add an accessible React radio for choosing one option from a set, with a plain control, a bordered card layout, and full RTL support.",
    h1: "Radio",
    ar: {
      title: "زر الاختيار (Radio) لتطبيقات React | فاصلة",
      description:
        "أضف مكوّن زر الاختيار (Radio) ليحدّد المستخدم خيارًا واحدًا من مجموعة خيارات. يأتي بنمطين (variant): بسيط، وبطاقة بإطار، ويدعم الكتابة العربية واتجاهها بالكامل.",
      h1: "زر الاختيار (Radio)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/switch/",
    title: "Switch React Component | Fasla",
    description:
      "Use an accessible React switch for on-off settings with controlled state, keyboard support, and clear visual feedback.",
    h1: "Switch",
    ar: {
      title: "مفتاح التبديل (Switch) لتطبيقات React | فاصلة",
      description:
        "استخدم مكوّن مفتاح التبديل (Switch) لإعدادات التشغيل والإيقاف، مع التحكم بالحالة ودعم لوحة المفاتيح ومؤشر مرئي واضح.",
      h1: "مفتاح التبديل (Switch)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/select/",
    title: "Select React Component | Fasla",
    description:
      "Build a React select field for choosing one option or several, with badges, labels, keyboard support and RTL.",
    h1: "Select",
    ar: {
      title: "حقل الاختيار (Select) لتطبيقات React | فاصلة",
      description:
        "أنشئ مكوّن حقل الاختيار (Select) لاختيار خيار واحد أو عدة خيارات، مع شارات وتسميات ودعم لوحة المفاتيح والاتجاه من اليمين إلى اليسار.",
      h1: "حقل الاختيار (Select)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/calendar/",
    title: "Calendar React Component | Fasla",
    description:
      "Add an accessible React calendar for choosing a day or a range across up to three months, with month and year menus and a mirrored RTL layout.",
    h1: "Calendar",
    ar: {
      title: "تقويم (Calendar) لتطبيقات React | فاصلة",
      description:
        "أضف مكوّن تقويم لاختيار يوم أو مدة على ما يصل إلى ثلاثة أشهر، مع قائمتين للشهر والسنة، وأسماء الأشهر بالعربية، وأسبوع يبدأ يوم السبت في الصفحات العربية.",
      h1: "تقويم (Calendar)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/date-picker/",
    title: "Date Picker React Component | Fasla",
    description:
      "Build a React date field that opens a calendar for one day or a range, with labels, helper text, four sizes, keyboard support and RTL.",
    h1: "Date Picker",
    ar: {
      title: "منتقي التاريخ (Date Picker) لتطبيقات React | فاصلة",
      description:
        "أنشئ حقلًا للتاريخ يفتح تقويمًا لاختيار يوم أو مدة، مع تسمية ونص مساعد وأربعة أحجام ودعم لوحة المفاتيح والاتجاه من اليمين إلى اليسار.",
      h1: "منتقي التاريخ (Date Picker)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/dropdown-menu/",
    title: "Dropdown Menu React Component | Fasla",
    description:
      "Add accessible React dropdown menus with icons, shortcuts, checkbox and radio items, switches and submenus, mirrored for RTL.",
    h1: "Dropdown Menu",
    ar: {
      title: "قائمة منسدلة (Dropdown Menu) لتطبيقات React | فاصلة",
      description:
        "أضف مكوّن قائمة منسدلة للإجراءات، مع أيقونات واختصارات وصفوف اختيار ومفاتيح تبديل وقوائم فرعية، وينعكس تلقائيًا في الصفحات العربية.",
      h1: "قائمة منسدلة (Dropdown Menu)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/textarea/",
    title: "Textarea React Component | Fasla",
    description:
      "Add a multi-line React text field that grows with its text, with a label, helper text, a character counter, and validation states.",
    h1: "Textarea",
    ar: {
      title: "منطقة النص (Textarea) لتطبيقات React | فاصلة",
      description:
        "أضف مكوّن منطقة النص (Textarea) لكتابة نص من عدة أسطر يزداد ارتفاعه مع النص، مع تسمية ونص مساعد وعدّاد للأحرف وحالات التحقق.",
      h1: "منطقة النص (Textarea)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/tabs/",
    title: "Tabs React Component | Fasla",
    description:
      "Organize related React content into accessible tab lists, triggers, and keyboard-navigable panels.",
    h1: "Tabs",
    ar: {
      title: "علامات التبويب (Tabs) لتطبيقات React | فاصلة",
      description:
        "نظّم المحتوى المترابط بمكوّن علامات التبويب (Tabs)، مع قوائم وأزرار ولوحات تتنقّل بينها بلوحة المفاتيح.",
      h1: "علامات التبويب (Tabs)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/tooltip/",
    title: "Tooltip React Component | Fasla",
    description:
      "Add accessible React tooltips in six styles, with an arrow, description, icon or avatar, placed on any side and mirrored for RTL.",
    h1: "Tooltip",
    ar: {
      title: "تلميح (Tooltip) لتطبيقات React | فاصلة",
      description:
        "أضف مكوّن تلميح بستة أنماط، مع سهم ووصف وأيقونة أو صورة رمزية، في أي جهة من العنصر، وينعكس تلقائيًا في الصفحات العربية.",
      h1: "تلميح (Tooltip)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/alert/",
    title: "Alert React Component | Fasla",
    description:
      "Show accessible React alerts for news, guidance, success, warnings and errors: three types, an action and a close button, mirrored for RTL.",
    h1: "Alert",
    ar: {
      title: "تنبيه (Alert) لتطبيقات React | فاصلة",
      description:
        "اعرض رسائل الأخبار والإرشاد والنجاح والتحذير والأخطاء بمكوّن تنبيه بثلاثة أنواع، مع زر إجراء وزر إغلاق، وينعكس تلقائيًا في الصفحات العربية.",
      h1: "تنبيه (Alert)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/pagination/",
    title: "Pagination React Component | Fasla",
    description:
      "Page through long lists with accessible React pagination built on Button: three variants, four sizes, an ellipsis, mirrored for RTL.",
    h1: "Pagination",
    ar: {
      title: "التنقّل بين الصفحات (Pagination) لتطبيقات React | فاصلة",
      description:
        "تنقّل بين صفحات القوائم الطويلة بمكوّن مبني على الزر، بثلاثة أنماط وأربعة أحجام ونقاط ثلاث للصفحات المحذوفة، وينعكس تلقائيًا في الصفحات العربية.",
      h1: "التنقّل بين الصفحات (Pagination)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/progress/",
    title: "Progress React Component | Fasla",
    description:
      "Show task completion with an accessible React progress bar in three sizes, with an optional percentage label, mirrored for RTL.",
    h1: "Progress",
    ar: {
      title: "شريط التقدم (Progress) لتطبيقات React | فاصلة",
      description:
        "اعرض نسبة إنجاز المهام بمكوّن شريط التقدم، بثلاثة أحجام مع تسمية اختيارية للنسبة المئوية، ويمتلئ من بداية السطر في الصفحات العربية.",
      h1: "شريط التقدم (Progress)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/steps/",
    title: "Steps React Component | Fasla",
    description:
      "Show progress through a multi-step flow with an accessible React stepper: done, current and upcoming steps, in a row or a column, mirrored for RTL.",
    h1: "Steps",
    ar: {
      title: "مؤشر الخطوات (Steps) لتطبيقات React | فاصلة",
      description:
        "اعرض تقدّم المستخدم في عملية من عدة خطوات بمكوّن مؤشر الخطوات، بخطوات مكتملة وحالية وقادمة، في صف أو عمود، وينعكس في الصفحات العربية.",
      h1: "مؤشر الخطوات (Steps)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/accordion/",
    title: "Accordion React Component | Fasla",
    description:
      "Add accessible React accordions in four styles, with a chevron or plus indicator, one or several items open, and mirrored for RTL.",
    h1: "Accordion",
    ar: {
      title: "الأكورديون (Accordion) لتطبيقات React | فاصلة",
      description:
        "أضف مكوّن أكورديون بأربعة أنماط، مع سهم أو علامة زائد، وعنصر مفتوح واحد أو أكثر، وينعكس تلقائيًا في الصفحات العربية.",
      h1: "الأكورديون (Accordion)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/alert-dialog/",
    title: "Alert Dialog React Component | Fasla",
    description:
      "Ask users to confirm or cancel an action in an accessible React alert dialog, with a destructive style, an icon, extra content and RTL.",
    h1: "Alert Dialog",
    ar: {
      title: "حوار التنبيه (Alert Dialog) لتطبيقات React | فاصلة",
      description:
        "اطلب من المستخدم تأكيد إجراء أو إلغاءه بمكوّن حوار التنبيه، مع نمط للإجراءات الخطرة وأيقونة ومحتوى إضافي، وينعكس تلقائيًا في الصفحات العربية.",
      h1: "حوار التنبيه (Alert Dialog)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/dialog/",
    title: "Dialog React Component | Fasla",
    description:
      "Collect input without leaving the page in an accessible React dialog: three widths, a back and close button, scrolling content and RTL.",
    h1: "Dialog",
    ar: {
      title: "نافذة منبثقة (Dialog) لتطبيقات React | فاصلة",
      description:
        "اجمع مدخلات المستخدم دون مغادرة الصفحة بمكوّن النافذة المنبثقة، بثلاثة أحجام وزرّي رجوع وإغلاق ومحتوى يتمرّر، وينعكس تلقائيًا في الصفحات العربية.",
      h1: "نافذة منبثقة (Dialog)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/breadcrumb/",
    title: "Breadcrumb React Component | Fasla",
    description:
      "Show where a page sits with an accessible React breadcrumb: chevron or slash separators, optional icons, a collapsed trail, mirrored for RTL.",
    h1: "Breadcrumb",
    ar: {
      title: "مسار التنقّل (Breadcrumb) لتطبيقات React | فاصلة",
      description:
        "اعرض موقع الصفحة بمكوّن مسار التنقّل، بفاصل سهم أو شرطة مائلة وأيقونات اختيارية ومسار مختصر، وينعكس تلقائيًا في الصفحات العربية.",
      h1: "مسار التنقّل (Breadcrumb)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/sheet/",
    title: "Sheet React Component | Fasla",
    description:
      "Slide a panel in from any edge with an accessible React sheet: top, bottom, or start and end that follow the reading direction, mirrored for RTL.",
    h1: "Sheet",
    ar: {
      title: "لوحة منزلقة (Sheet) لتطبيقات React | فاصلة",
      description:
        "أضف لوحة تنزلق من أي حافة للشاشة: من الأعلى أو الأسفل، أو من البداية والنهاية اللتين تتبعان اتجاه القراءة، وتنعكس تلقائيًا في الصفحات العربية.",
      h1: "لوحة منزلقة (Sheet)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/slider/",
    title: "Slider React Component | Fasla",
    description:
      "Pick a value or a range by dragging a thumb with an accessible React slider in three sizes, with keyboard support, mirrored for RTL.",
    h1: "Slider",
    ar: {
      title: "شريط تحديد القيمة (Slider) لتطبيقات React | فاصلة",
      description:
        "اختر قيمة أو نطاقًا من القيم بسحب مقبض على مسار، بثلاثة أحجام مع دعم كامل للوحة المفاتيح، ويمتلئ المسار من بداية السطر في الصفحات العربية.",
      h1: "شريط تحديد القيمة (Slider)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/sidebar/",
    title: "Sidebar React Component | Fasla",
    description:
      "Add a React app sidebar that collapses to icons, with grouped links, sub-items, tooltips and right-to-left support.",
    h1: "Sidebar",
    ar: {
      title: "شريط جانبي (Sidebar) لتطبيقات React | فاصلة",
      description:
        "أضف إلى تطبيقك شريطًا جانبيًا للتنقّل ينطوي إلى أيقونات، مع مجموعات من الروابط وعناصر فرعية وتلميحات ودعم كامل للعربية.",
      h1: "شريط جانبي (Sidebar)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/combobox/",
    title: "Combobox React Component | Fasla",
    description:
      "Create a searchable React combobox with single or multiple selection, accessible controls, and typed options.",
    h1: "Combobox",
    ar: {
      title: "حقل الاختيار بالبحث (Combobox) لتطبيقات React | فاصلة",
      description:
        "أنشئ مكوّن حقل الاختيار بالبحث (Combobox) لاختيار خيار واحد أو عدة خيارات، مع عناصر تحكم تراعي إتاحة الوصول (accessibility).",
      h1: "حقل الاختيار بالبحث (Combobox)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/carousel/",
    title: "Carousel React Component | Fasla",
    description:
      "Build an accessible React carousel on CSS scroll snapping, with a dot stepper, controlled state, and RTL support with no extra code.",
    h1: "Carousel",
    ar: {
      title: "عارض الشرائح (Carousel) لتطبيقات React | فاصلة",
      description:
        "ابنِ مكوّن عارض الشرائح (Carousel) على خاصية CSS scroll-snap، مع مؤشرات الشرائح وتحكم بالحالة ودعم كامل للعربية دون أي شيفرة إضافية.",
      h1: "عارض الشرائح (Carousel)",
    },
  },
  {
    kind: "component",
    category: "UI Primitives",
    path: "/docs/components/content-carousel/",
    title: "Content Carousel React Component | Fasla",
    description:
      "Show cards in a React content carousel with previous and next arrows, one to three slots per view, and accessible keyboard control.",
    h1: "Content Carousel",
    ar: {
      title: "عارض المحتوى (Content Carousel) لتطبيقات React | فاصلة",
      description:
        "اعرض البطاقات في مكوّن عارض المحتوى (Content Carousel) بسهمي تنقّل، ومن بطاقة إلى ثلاث بطاقات في العرض الواحد، مع تحكم كامل من لوحة المفاتيح.",
      h1: "عارض المحتوى (Content Carousel)",
    },
  },
  {
    kind: "component",
    category: "Effects",
    path: "/docs/components/shimmer-button/",
    title: "Shimmer Button React Effect | Fasla",
    description:
      "Draw attention to React calls to action with a polished shimmer animation that respects reduced-motion preferences.",
    h1: "Shimmer Button",
    ar: {
      title: "زر اللمعان (Shimmer Button) لتطبيقات React | فاصلة",
      description:
        "اجذب الانتباه إلى أزرار الإجراء الرئيسية بتأثير زر اللمعان (Shimmer Button)، بحركة لمعان تحترم إعداد تقليل الحركة.",
      h1: "زر اللمعان (Shimmer Button)",
    },
  },
  {
    kind: "component",
    category: "Effects",
    path: "/docs/components/animated-gradient/",
    title: "Animated Gradient React Effect | Fasla",
    description:
      "Add a configurable animated gradient background to React hero sections and cards with smooth motion behavior.",
    h1: "Animated Gradient",
    ar: {
      title: "تدرّج متحرك (Animated Gradient) لتطبيقات React | فاصلة",
      description:
        "أضف خلفية بتأثير تدرّج متحرك (Animated Gradient) إلى الأقسام الرئيسية والبطاقات، بحركة سلسة قابلة للضبط.",
      h1: "تدرّج متحرك (Animated Gradient)",
    },
  },
  {
    kind: "component",
    category: "Effects",
    path: "/docs/components/text-reveal/",
    title: "Text Reveal React Effect | Fasla",
    description:
      "Reveal React text character by character with reusable animation controls and reduced-motion support.",
    h1: "Text Reveal",
    ar: {
      title: "ظهور النص (Text Reveal) لتطبيقات React | فاصلة",
      description:
        "أظهر النص حرفًا حرفًا بتأثير ظهور النص (Text Reveal)، مع عناصر تحكم بالحركة ودعم تقليل الحركة.",
      h1: "ظهور النص (Text Reveal)",
    },
  },
  {
    kind: "component",
    category: "Effects",
    path: "/docs/components/border-beam/",
    title: "Border Beam React Effect | Fasla",
    description:
      "Highlight React cards and containers with a configurable animated beam that travels around the border.",
    h1: "Border Beam",
    ar: {
      title: "شعاع الإطار (Border Beam) لتطبيقات React | فاصلة",
      description:
        "أبرز البطاقات والحاويات بتأثير شعاع الإطار (Border Beam)، وهو شعاع متحرك قابل للضبط يدور حول الإطار.",
      h1: "شعاع الإطار (Border Beam)",
    },
  },
  {
    kind: "component",
    category: "Effects",
    path: "/docs/components/spotlight/",
    title: "Spotlight React Effect | Fasla",
    description:
      "Create cursor-responsive spotlight backgrounds for React interfaces with controlled glow and positioning.",
    h1: "Spotlight",
    ar: {
      title: "بقعة الضوء (Spotlight) لتطبيقات React | فاصلة",
      description:
        "أنشئ خلفيات تتبع المؤشر في واجهاتك بتأثير بقعة الضوء (Spotlight)، مع التحكم بالتوهج وموضعه.",
      h1: "بقعة الضوء (Spotlight)",
    },
  },
  {
    kind: "component",
    category: "Effects",
    path: "/docs/components/typewriter-text/",
    title: "Typewriter Text React Effect | Fasla",
    description:
      "Animate React copy with a configurable typewriter sequence for product messages, headings, and demonstrations.",
    h1: "Typewriter Text",
    ar: {
      title: "نص الآلة الكاتبة (Typewriter Text) لتطبيقات React | فاصلة",
      description:
        "حرّك النصوص بتأثير نص الآلة الكاتبة (Typewriter Text)، لرسائل المنتج والعناوين والعروض التوضيحية.",
      h1: "نص الآلة الكاتبة (Typewriter Text)",
    },
  },
  {
    kind: "component",
    category: "Effects",
    path: "/docs/components/glow-card/",
    title: "Glow Card React Effect | Fasla",
    description:
      "Build interactive React cards with pointer-following glow effects, layered content, and adaptable surface styling.",
    h1: "Glow Card",
    ar: {
      title: "بطاقة متوهجة (Glow Card) لتطبيقات React | فاصلة",
      description:
        "ابنِ بطاقات تفاعلية بتأثير بطاقة متوهجة (Glow Card)، مع توهج يتبع المؤشر ومحتوى متعدد الطبقات.",
      h1: "بطاقة متوهجة (Glow Card)",
    },
  },
] as const satisfies readonly SeoRoute[]

/**
 * The Docs section's own pages after Installation (kind "docs"): Install free
 * blocks (Free blocks switch), Install Pro blocks (Pro switch), Agent guide
 * (Free, always built), Agent guide (Pro, Pro switch) and, last, Get the
 * Figma file (always built). The sidebar takes
 * their names from here, so a page behind a switch has no name in the browser
 * while its switch is off. The page's heading is its sidebar name.
 */
const installFreeBlocksRoute = {
  kind: "docs",
  path: INSTALL_FREE_PAGE_PATH,
  title: "Install free Fasla blocks in your project | Fasla",
  description: "Set Fasla up once, then add any free block to your React and Tailwind CSS project with one command.",
  h1: "Install free blocks",
  ar: {
    title: "ثبّت كتل فاصلة المجانية في مشروعك | فاصلة",
    description: "جهّز فاصلة مرة واحدة، ثم أضف أي كتلة مجانية إلى مشروع React وTailwind CSS بأمر واحد.",
    h1: "تثبيت الكتل المجانية",
  },
} as const satisfies DocsRoute

const proInstallRoute = {
  // The page is behind the launch-day switch (lib/pro-install-page.ts).
  kind: "docs",
  path: PRO_INSTALL_PATH,
  title: "Install Fasla Pro blocks in your shadcn/ui project | Fasla",
  description:
    "Install Fasla Pro blocks and templates into a new or existing shadcn/ui project with one command, using your registry token.",
  h1: "Install Pro blocks",
  ar: {
    title: "ثبّت كتل فاصلة Pro في مشروع shadcn/ui | فاصلة",
    description:
      "ثبّت كتل فاصلة Pro وقوالبها في مشروع shadcn/ui جديد أو قائم بأمر واحد، باستخدام رمز السجل الخاص بك.",
    h1: "تثبيت كتل Pro",
  },
} as const satisfies DocsRoute

const figmaFileRoute = {
  kind: "docs",
  path: FIGMA_FILE_PATH,
  title: "Get the Fasla Figma file | Fasla",
  description: "Sign in, open the Purchases page and duplicate the Fasla Figma file to your Figma drafts.",
  h1: "Get the Figma file",
  ar: {
    title: "احصل على ملف Figma الخاص بفاصلة | فاصلة",
    description: "سجّل الدخول وافتح صفحة المشتريات، ثم انسخ ملف Figma الخاص بفاصلة إلى مسوداتك في Figma.",
    h1: "الحصول على ملف Figma",
  },
} as const satisfies DocsRoute

const agentGuideRoute = {
  kind: "docs",
  path: AGENT_GUIDE_PATH,
  title: "Fasla agent guide for coding agents (free) | Fasla",
  description: "Install the free Fasla agent guide so your coding agent knows how to place and fill Fasla blocks and components.",
  h1: "Agent guide (Free)",
  ar: {
    title: "دليل الوكيل البرمجي من فاصلة (مجاني) | فاصلة",
    description: "ثبّت دليل فاصلة المجاني ليعرف وكيل البرمجة لديك كيف يضع كتل فاصلة ومكوّناتها ويملؤها.",
    h1: "دليل الوكيل (المجاني)",
  },
} as const satisfies DocsRoute

const agentGuideProRoute = {
  kind: "docs",
  path: AGENT_GUIDE_PRO_PATH,
  title: "Fasla Pro agent guide for coding agents | Fasla",
  description: "Install the Fasla Pro agent guide with your registry token, so your coding agent can work with Fasla Pro blocks.",
  h1: "Agent guide (Pro)",
  ar: {
    title: "دليل الوكيل البرمجي من فاصلة Pro | فاصلة",
    description: "ثبّت دليل فاصلة Pro برمز السجل الخاص بك، ليتمكن وكيل البرمجة لديك من العمل مع كتل فاصلة Pro.",
    h1: "دليل الوكيل (Pro)",
  },
} as const satisfies DocsRoute

/**
 * The Pro block gallery's family pages (lib/pro-gallery.ts), after Install
 * blocks and behind the same switch, with the approved Arabic names.
 */
const galleryRoutes = GALLERY_FAMILIES.map(
  (family) =>
    ({
      kind: "blocks",
      path: family.path,
      title: `${family.name} blocks for React and Tailwind CSS | Fasla Pro`,
      // A family with free Types says so; Video Call, with none, is all Pro.
      description: `${family.name} sections for React and Tailwind CSS, live in English and Arabic, light and dark, at desktop, tablet and phone width. ${freeCount(familyKey(family.path)) > 0 ? "Some are free; the others are part of Fasla Pro." : "Part of Fasla Pro."}`,
      h1: family.name,
      ar: {
        title: `كتل ${family.ar} لمشاريع React وTailwind CSS | فاصلة Pro`,
        description: `كتل ${family.ar} لمشاريع React وTailwind CSS، تعمل مباشرةً بالعربية والإنجليزية، في الوضع الفاتح والداكن، على سطح المكتب والجهاز اللوحي والهاتف. ${freeCount(familyKey(family.path)) > 0 ? "بعضها مجاني، والباقي جزء من فاصلة Pro." : "جزء من فاصلة Pro."}`,
        h1: family.ar,
      },
    }) satisfies BlocksRoute
)

/** The families that exist only in Figma: one Coming soon page each, after the families with code. */
const figmaRoutes = FIGMA_FAMILIES.map(
  (family) =>
    ({
      kind: "blocks",
      path: family.path,
      title: `${family.name} blocks for React and Tailwind CSS: coming soon | Fasla Pro`,
      description: `${family.name} sections for React and Tailwind CSS are designed and on their way to Fasla Pro, in English and Arabic.`,
      h1: family.name,
      ar: {
        title: `كتل ${family.ar} لمشاريع React وTailwind CSS: قريبًا | فاصلة Pro`,
        description: `كتل ${family.ar} لمشاريع React وTailwind CSS مصمَّمة وفي طريقها إلى فاصلة Pro، بالعربية والإنجليزية.`,
        h1: family.ar,
      },
    }) satisfies BlocksRoute
)

/** The Pro templates' pages, after the Blocks section and behind the same switch. */
const templateRoutes = GALLERY_TEMPLATES.filter((template) => !template.free).map(
  (template) =>
    ({
      kind: "templates",
      path: template.path,
      title: `${template.name}, a bilingual template for React and Tailwind CSS | Fasla Pro`,
      description: `${template.name}: a complete English and Arabic site template for React and Tailwind CSS. Part of Fasla Pro.`,
      h1: template.name,
      ar: {
        title: `${template.ar}، قالب ثنائي اللغة لمشاريع React وTailwind CSS | فاصلة Pro`,
        description: `${template.ar}: قالب موقع كامل بالعربية والإنجليزية لمشاريع React وTailwind CSS. جزء من فاصلة Pro.`,
        h1: template.ar,
      },
    }) satisfies TemplatesRoute
)

/** The Free blocks page, first in the sidebar, behind the Free blocks switch (lib/free-blocks.ts). */
const freeRoute = {
  kind: "free",
  path: FREE_BLOCKS_PATH,
  title: "Free blocks for React and Tailwind CSS, in English and Arabic | Fasla",
  description:
    "Free, open-source blocks for React and Tailwind CSS: live in English and Arabic, light and dark, with their code and a one-line install.",
  h1: "Free blocks",
  ar: {
    title: "كتل مجانية لمشاريع React وTailwind CSS بالعربية والإنجليزية | فاصلة",
    description:
      "كتل مجانية مفتوحة المصدر لمشاريع React وTailwind CSS: تعمل مباشرةً بالعربية والإنجليزية، في الوضع الفاتح والداكن، مع شيفرتها وأمر تثبيت من سطر واحد.",
    h1: "الكتل المجانية",
  },
} as const satisfies FreeRoute

/**
 * The family pages the Free blocks switch builds (FREE_FAMILY_PAGES): Navbar
 * (all its Types, with or without the Pro switch), and with the Free blocks
 * switch alone the families with free Types, each with those only.
 */
const freeFamilyRoutes = FREE_FAMILY_PAGES.map(
  (family) =>
    ({
      kind: "freeFamily",
      path: family.path,
      title: `Free ${family.name} blocks for React and Tailwind CSS | Fasla`,
      description: `Free ${family.name} sections for React and Tailwind CSS, live in English and Arabic, light and dark, with their code and a one-line install.`,
      h1: family.name,
      ar: {
        title: `كتل ${family.ar} مجانية لمشاريع React وTailwind CSS | فاصلة`,
        description: `كتل ${family.ar} مجانية لمشاريع React وTailwind CSS، تعمل مباشرةً بالعربية والإنجليزية، في الوضع الفاتح والداكن، مع شيفرتها وأمر تثبيت من سطر واحد.`,
        h1: family.ar,
      },
    }) satisfies FreeFamilyRoute
)

/** The templates page (every template, Mahaam first), behind the Free blocks switch. Not in the sidebar. */
const templatesIndexRoute = {
  kind: "templates",
  path: "/docs/templates/",
  title: "Templates for React and Tailwind CSS, in English and Arabic | Fasla",
  description: "Complete English and Arabic site templates built from Fasla blocks, for React and Tailwind CSS. Mahaam is free; the others are on their way.",
  h1: "Templates",
  ar: {
    title: "قوالب لمشاريع React وTailwind CSS بالعربية والإنجليزية | فاصلة",
    description: "قوالب مواقع كاملة بالعربية والإنجليزية مبنية من كتل فاصلة، لمشاريع React وTailwind CSS. قالب مهام مجاني، والباقي في الطريق.",
    h1: "القوالب",
  },
} as const satisfies TemplatesRoute

/** The free template's page (Mahaam), behind the Free blocks switch. */
const freeTemplateRoutes = GALLERY_TEMPLATES.filter((template) => template.free).map(
  (template) =>
    ({
      kind: "templates",
      path: template.path,
      title: `${template.name}, a free bilingual template for React and Tailwind CSS | Fasla`,
      description: `${template.name}: a complete English and Arabic site template for React and Tailwind CSS, free and open source.`,
      h1: template.name,
      ar: {
        title: `${template.ar}، قالب مجاني ثنائي اللغة لمشاريع React وTailwind CSS | فاصلة`,
        description: `${template.ar}: قالب موقع كامل بالعربية والإنجليزية لمشاريع React وTailwind CSS، مجاني ومفتوح المصدر.`,
        h1: template.ar,
      },
    }) satisfies TemplatesRoute
)

type CatalogueRoute =
  | (typeof catalogue)[number]
  | typeof installFreeBlocksRoute
  | typeof proInstallRoute
  | typeof figmaFileRoute
  | typeof agentGuideRoute
  | typeof agentGuideProRoute
  | typeof freeRoute
  | (typeof freeFamilyRoutes)[number]
  | typeof templatesIndexRoute
  | (typeof freeTemplateRoutes)[number]
  | (typeof galleryRoutes)[number]
  | (typeof figmaRoutes)[number]
  | (typeof templateRoutes)[number]

/**
 * The routes this build publishes: the sitemap, the metadata and the sidebar
 * read these. The Blocks section is left out while its switch is off; the
 * switch is a build-time constant, so the route is not in the bundle either.
 */
// The variable is written out here, not read through lib/pro-install-page.ts:
// the bundler only drops the dead branch when it can see the constant.
// The Free blocks switch, likewise: the Free blocks page and Mahaam's.
export const routes: readonly CatalogueRoute[] = [
  ...catalogue,
  // The Docs section's pages, in the sidebar's order after Installation.
  ...(process.env.NEXT_PUBLIC_FREE_BLOCKS === "1" ? [installFreeBlocksRoute] : []),
  ...(process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? [proInstallRoute] : []),
  agentGuideRoute,
  ...(process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" ? [agentGuideProRoute] : []),
  figmaFileRoute,
  ...(process.env.NEXT_PUBLIC_FREE_BLOCKS === "1" ? [freeRoute] : []),
  ...(process.env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1"
    ? [
        ...galleryRoutes,
        ...figmaRoutes,
        ...templateRoutes,
        ...(process.env.NEXT_PUBLIC_FREE_BLOCKS === "1" ? freeFamilyRoutes.filter((route) => route.path === NAVBAR_PATH) : []),
      ]
    : process.env.NEXT_PUBLIC_FREE_BLOCKS === "1"
      ? freeFamilyRoutes
      : []),
  ...(process.env.NEXT_PUBLIC_FREE_BLOCKS === "1" ? [templatesIndexRoute, ...freeTemplateRoutes] : []),
]

export type RoutePath = CatalogueRoute["path"]

export const componentRoutes = routes.filter(
  (route): route is Extract<CatalogueRoute, { kind: "component" }> =>
    route.kind === "component"
)

/** The Docs section's pages after Installation: Install free blocks, Install Pro blocks, the two Agent guides (those behind a switch are absent while it is off). */
export const docsPageRoutes = routes.filter(
  (route): route is Extract<CatalogueRoute, { kind: "docs" }> => route.kind === "docs"
)

/** The Blocks section's pages, empty while its switch is off. */
export const blocksRoutes = routes.filter(
  (route): route is Extract<CatalogueRoute, { kind: "blocks" }> => route.kind === "blocks"
)

/** The family pages the Free blocks switch builds (Navbar; with the Pro switch off, every family with free Types). */
export const freeFamilyPageRoutes = routes.filter(
  (route): route is Extract<CatalogueRoute, { kind: "freeFamily" }> => route.kind === "freeFamily"
)

/** The Free blocks page, absent while its switch is off. */
export const freeRoutes = routes.filter(
  (route): route is Extract<CatalogueRoute, { kind: "free" }> => route.kind === "free"
)

/** The Templates section's pages: Mahaam with the Free blocks switch, the others with the Pro switch. */
export const templatesRoutes = routes.filter(
  (route): route is Extract<CatalogueRoute, { kind: "templates" }> => route.kind === "templates"
)

/** The catalogue by category, for the docs landing and sidebar. */
export const componentRouteGroups = (["UI Primitives", "Effects"] as const).map((category) => ({
  category,
  routes: componentRoutes.filter((route) => route.category === category),
}))

/**
 * The name and description a component route shows in the sidebar and on the
 * /docs/ landing: Arabic on /ar when the route has an `ar` block, else English.
 */
export function routeText(
  route: { h1: string; description: string; ar?: { h1: string; description: string } },
  locale: Locale
): { h1: string; description: string } {
  return locale === "ar" && route.ar ? route.ar : route
}

/** Every route exists once per locale, so the canonical carries the prefix. */
export function localisedPath(path: RoutePath, locale: Locale): string {
  return `/${locale}${path === "/" ? "/" : path}`.replace(/\/{2,}/g, "/")
}

export function metadataForRoute(path: RoutePath, locale: Locale = defaultLocale): Metadata {
  const route = routes.find((candidate) => candidate.path === path)

  if (!route) {
    throw new Error(`Unknown canonical route: ${path}`)
  }

  const canonical = new URL(localisedPath(path, locale), SITE_URL).toString()
  // A page without an `ar` block is still English on /ar, so its metadata
  // stays English there too, matching the page it describes.
  const { title, description } =
    locale === "ar" && "ar" in route && route.ar ? route.ar : route

  // hreflang tells a crawler these are the same page in another language, and
  // x-default names the one to serve when no language matches.
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [l, new URL(localisedPath(path, l), SITE_URL).toString()]),
  )
  languages["x-default"] = new URL(localisedPath(path, defaultLocale), SITE_URL).toString()
  // The RTL lockup is its own drawing, not a mirrored copy, so each direction
  // shares its own card.
  const image = new URL(
    locale === "ar" ? "/brand/fasla-og-rtl.png" : "/brand/fasla-og.png",
    SITE_URL,
  ).toString()

  return {
    title,
    description,
    alternates: { canonical, languages },
    icons: {
      icon: [
        { url: "/brand/fasla-favicon.svg", type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "48x48" },
      ],
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: locale === "ar" ? "ar_AR" : "en_US",
      url: canonical,
      siteName: "Fasla",
      images: [{ url: image, alt: locale === "ar" ? "فاصلة من Smicolon" : "Fasla by Smicolon" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  }
}
