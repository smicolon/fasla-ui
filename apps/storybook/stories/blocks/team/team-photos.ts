/**
 * The demo photos of the free team Types, as Figma shows them, by the Type's
 * name without its family prefix and by language. The files are in
 * apps/docs/public/free/, which Storybook serves.
 */
export const teamPhotos: Record<string, Record<"en" | "ar", Record<string, unknown>>> = {
  "leadership-grid": {
    "en": {
      "people": [
        {
          "id": "layla-mansour",
          "name": "Layla Mansour",
          "role": "Co-founder & Chief Executive",
          "bio": "Layla started Fasla after a decade of watching good design systems die in handoff. She sets the product direction and still reviews every release note.",
          "photo": {
            "src": "/free/blocks/team/portrait-layla-mansour.webp",
            "alt": "A smiling woman with short curly hair in a striped jacket",
            "position": "50% 34%"
          }
        },
        {
          "id": "karim-haddad",
          "name": "Karim Haddad",
          "role": "Co-founder & Chief Technology",
          "bio": "Karim owns the platform that turns tokens into shipped code. Previously he led front-end infrastructure for a design tooling company.",
          "photo": {
            "src": "/free/blocks/team/portrait-karim-haddad.webp",
            "alt": "A man with dark hair and a calm expression in a grey knit sweater",
            "position": "50% 10%"
          }
        },
        {
          "id": "sofia-marchetti",
          "name": "Sofia Marchetti",
          "role": "Brand Designer",
          "bio": "Sofia shapes how Fasla looks and sounds. She drew the first version of the component library's visual language and keeps its rules honest.",
          "photo": {
            "src": "/free/blocks/team/portrait-sofia-marchetti.webp",
            "alt": "A smiling woman with long straight hair in a grey blazer"
          }
        }
      ]
    },
    "ar": {
      "people": [
        {
          "id": "layla-mansour",
          "name": "ليلى منصور",
          "role": "شريكة مؤسِّسة والرئيسة التنفيذية",
          "bio": "أنشأت ليلى فاصلة بعد عشر سنوات من مشاهدة أنظمة تصميم جيدة تموت عند التسليم. تحدّد اتجاه المنتج ولا تزال تراجع كل ملاحظات الإصدار.",
          "photo": {
            "src": "/free/blocks/team/portrait-layla-mansour.webp",
            "alt": "امرأة مبتسمة بشعر قصير مجعّد في سترة مخططة",
            "position": "50% 34%"
          }
        },
        {
          "id": "karim-haddad",
          "name": "كريم حداد",
          "role": "شريك مؤسِّس ورئيس التقنية",
          "bio": "يدير كريم المنصة التي تحوّل الرموز التصميمية إلى كود منشور. قاد سابقًا بنية الواجهات الأمامية في شركة أدوات تصميم.",
          "photo": {
            "src": "/free/blocks/team/portrait-karim-haddad.webp",
            "alt": "رجل بشعر داكن وتعبير هادئ في سترة محبوكة رمادية",
            "position": "50% 10%"
          }
        },
        {
          "id": "sofia-marchetti",
          "name": "صوفيا ماركيتي",
          "role": "مصمِّمة هوية",
          "bio": "تصوغ صوفيا هوية فاصلة البصرية. رسمت اللغة البصرية لأول نسخة من مكتبة المكوّنات وتحافظ على صدق قواعدها.",
          "photo": {
            "src": "/free/blocks/team/portrait-sofia-marchetti.webp",
            "alt": "امرأة مبتسمة بشعر طويل مسترسل في سترة رمادية"
          }
        }
      ]
    }
  },
  "portrait-wall": {
    "en": {
      "people": [
        {
          "name": "Layla Mansour",
          "role": "Chief Executive",
          "photo": {
            "src": "/free/blocks/team/portrait-layla-mansour.webp",
            "alt": "A smiling woman with short curly hair in a striped jacket",
            "position": "50% 34%"
          }
        },
        {
          "name": "Karim Haddad",
          "role": "Chief Technology",
          "photo": {
            "src": "/free/blocks/team/portrait-karim-haddad.webp",
            "alt": "A man with dark hair and a calm expression in a grey knit sweater",
            "position": "50% 10%"
          }
        },
        {
          "name": "Clara Weiss",
          "role": "Accessibility Lead",
          "photo": {
            "src": "/free/blocks/team/portrait-clara-weiss.webp",
            "alt": "A black-and-white portrait of a woman with short curly hair",
            "position": "50% 50%"
          }
        },
        {
          "name": "Tomas Vidal",
          "role": "VP of Engineering",
          "photo": {
            "src": "/free/blocks/team/portrait-tomas-vidal.webp",
            "alt": "A smiling man with short dark hair in a white V-neck shirt",
            "position": "50% 26%"
          }
        },
        {
          "name": "Omar Nasser",
          "role": "Head of Product",
          "photo": {
            "src": "/free/blocks/team/portrait-omar-nasser.webp",
            "alt": "A man in a dark suit and burgundy tie with his arms crossed"
          }
        },
        {
          "name": "Lukas Berg",
          "role": "Design Systems Lead",
          "photo": {
            "src": "/free/blocks/team/portrait-lukas-berg.webp",
            "alt": "A bearded man in a chunky dark knit sweater"
          }
        },
        {
          "name": "Grace Okafor",
          "role": "Principal Engineer",
          "photo": {
            "src": "/free/blocks/team/portrait-grace-okafor.webp",
            "alt": "A smiling woman with long braids beside a window"
          }
        },
        {
          "name": "Elena Novak",
          "role": "Staff Product Designer",
          "photo": {
            "src": "/free/blocks/team/portrait-elena-novak.webp",
            "alt": "A smiling woman with long red hair in a dark top",
            "position": "50% 30%"
          }
        },
        {
          "name": "Marcus Boateng",
          "role": "Head of Marketing",
          "photo": {
            "src": "/free/blocks/team/portrait-marcus-boateng.webp",
            "alt": "A smiling man in glasses and a black sweater against a white wall",
            "position": "50% 1%"
          }
        },
        {
          "name": "Yara Khalil",
          "role": "Product Manager",
          "photo": {
            "src": "/free/blocks/team/portrait-yara-khalil.webp",
            "alt": "A woman with long dark hair in a checked shirt, looking at the camera",
            "position": "50% 36%"
          }
        },
        {
          "name": "Rami Aziz",
          "role": "Solutions Architect",
          "photo": {
            "src": "/free/blocks/team/portrait-rami-aziz.webp",
            "alt": "A smiling bearded man in a navy zip sweater with his arms crossed",
            "position": "50% 41%"
          }
        },
        {
          "name": "Sofia Marchetti",
          "role": "Brand Designer",
          "photo": {
            "src": "/free/blocks/team/portrait-sofia-marchetti.webp",
            "alt": "A smiling woman with long straight hair in a grey blazer"
          }
        }
      ]
    },
    "ar": {
      "people": [
        {
          "name": "ليلى منصور",
          "role": "الرئيسة التنفيذية",
          "photo": {
            "src": "/free/blocks/team/portrait-layla-mansour.webp",
            "alt": "امرأة مبتسمة بشعر قصير مجعّد في سترة مخططة",
            "position": "50% 34%"
          }
        },
        {
          "name": "كريم حداد",
          "role": "رئيس التقنية",
          "photo": {
            "src": "/free/blocks/team/portrait-karim-haddad.webp",
            "alt": "رجل بشعر داكن وتعبير هادئ في سترة محبوكة رمادية",
            "position": "50% 10%"
          }
        },
        {
          "name": "كلارا فايس",
          "role": "قائدة إمكانية الوصول",
          "photo": {
            "src": "/free/blocks/team/portrait-clara-weiss.webp",
            "alt": "صورة بالأبيض والأسود لامرأة بشعر قصير مجعّد",
            "position": "50% 50%"
          }
        },
        {
          "name": "توماس فيدال",
          "role": "نائب رئيس الهندسة",
          "photo": {
            "src": "/free/blocks/team/portrait-tomas-vidal.webp",
            "alt": "رجل مبتسم بشعر قصير داكن في قميص أبيض بياقة على شكل حرف V",
            "position": "50% 26%"
          }
        },
        {
          "name": "عمر ناصر",
          "role": "رئيس المنتج",
          "photo": {
            "src": "/free/blocks/team/portrait-omar-nasser.webp",
            "alt": "رجل في بدلة داكنة وربطة عنق عنابية يعقد ذراعيه"
          }
        },
        {
          "name": "لوكاس بيرغ",
          "role": "قائد أنظمة التصميم",
          "photo": {
            "src": "/free/blocks/team/portrait-lukas-berg.webp",
            "alt": "رجل ملتحٍ في سترة محبوكة سميكة داكنة"
          }
        },
        {
          "name": "غرايس أوكافور",
          "role": "مهندسة رئيسية",
          "photo": {
            "src": "/free/blocks/team/portrait-grace-okafor.webp",
            "alt": "امرأة مبتسمة بضفائر طويلة بجانب نافذة"
          }
        },
        {
          "name": "إيلينا نوفاك",
          "role": "مصمِّمة منتجات أولى",
          "photo": {
            "src": "/free/blocks/team/portrait-elena-novak.webp",
            "alt": "امرأة مبتسمة بشعر أحمر طويل في قميص داكن",
            "position": "50% 30%"
          }
        },
        {
          "name": "ماركوس بواتينغ",
          "role": "رئيس التسويق",
          "photo": {
            "src": "/free/blocks/team/portrait-marcus-boateng.webp",
            "alt": "رجل مبتسم بنظارة وسترة سوداء أمام جدار أبيض",
            "position": "50% 1%"
          }
        },
        {
          "name": "يارا خليل",
          "role": "مديرة المنتج",
          "photo": {
            "src": "/free/blocks/team/portrait-yara-khalil.webp",
            "alt": "امرأة بشعر داكن طويل في قميص مربعات تنظر إلى الكاميرا",
            "position": "50% 36%"
          }
        },
        {
          "name": "رامي عزيز",
          "role": "مهندس حلول",
          "photo": {
            "src": "/free/blocks/team/portrait-rami-aziz.webp",
            "alt": "رجل ملتحٍ مبتسم في سترة كحلية بسحّاب يعقد ذراعيه",
            "position": "50% 41%"
          }
        },
        {
          "name": "صوفيا ماركيتي",
          "role": "مصمِّمة هوية",
          "photo": {
            "src": "/free/blocks/team/portrait-sofia-marchetti.webp",
            "alt": "امرأة مبتسمة بشعر طويل مسترسل في سترة رمادية"
          }
        }
      ]
    }
  }
}
