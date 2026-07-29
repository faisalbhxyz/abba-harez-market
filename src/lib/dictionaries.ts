import type { Locale } from "./i18n";
import type { ProductId } from "./contact";

export type Dictionary = {
  meta: {
    title: string;
    description: string;
    keywords: string;
    ogLocale: string;
  };
  nav: {
    home: string;
    about: string;
    products: string;
    blog: string;
    faq: string;
    contact: string;
    call: string;
    callHint: string;
    whatsapp: string;
    topBar: string;
  };
  blogPage: {
    title: string;
    subtitle: string;
    seoTitle: string;
    seoDescription: string;
    keywords: string;
    readMore: string;
    updated: string;
    faqHeading: string;
    relatedPosts: string;
    relatedProduct: string;
    tocHeading: string;
    serviceAreaHeading: string;
    serviceAreaBody: string;
    internalLinksHeading: string;
    contactLink: string;
    productsLink: string;
  };
  blogTeaser: {
    title: string;
    subtitle: string;
    viewAll: string;
  };
  hero: {
    brand: string;
    headline: string;
    sub: string;
    phoneLabel: string;
    ctaCall: string;
    ctaWhatsapp: string;
  };
  about: {
    title: string;
    body: string;
  };
  aboutPage: {
    title: string;
    subtitle: string;
    body: string[];
    seoTitle: string;
    seoDescription: string;
  };
  trust: {
    title: string;
    subtitle: string;
    items: { title: string; body: string }[];
  };
  locations: {
    title: string;
    subtitle: string;
    body: string;
    hubsLabel: string;
    neighborhoodsLabel: string;
  };
  products: {
    title: string;
    subtitle: string;
    cta: string;
    viewDetails: string;
    items: {
      id: ProductId;
      name: string;
      description: string;
      seoTitle: string;
      seoDescription: string;
      longBody: string[];
    }[];
  };
  how: {
    title: string;
    subtitle: string;
    steps: { title: string; body: string }[];
  };
  midCta: {
    title: string;
    body: string;
    ctaCall: string;
    ctaWhatsapp: string;
  };
  faq: {
    title: string;
    subtitle: string;
    viewAll: string;
    items: { q: string; a: string }[];
  };
  faqPage: {
    title: string;
    subtitle: string;
    seoTitle: string;
    seoDescription: string;
  };
  inquiry: {
    title: string;
    subtitle: string;
    name: string;
    namePlaceholder: string;
    interest: string;
    interestPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    note: string;
  };
  contactSection: {
    title: string;
    subtitle: string;
    phone: string;
    email: string;
    whatsapp: string;
    address: string;
    hours: string;
    hoursValue: string;
    mapCta: string;
  };
  footer: {
    tagline: string;
    rights: string;
    quickLinks: string;
  };
  contactPage: {
    title: string;
    subtitle: string;
    formNote: string;
    seoTitle: string;
    seoDescription: string;
  };
  productsPage: {
    title: string;
    subtitle: string;
    seoTitle: string;
    seoDescription: string;
  };
  breadcrumb: {
    home: string;
    products: string;
    blog: string;
  };
  lang: {
    ar: string;
    en: string;
    switchTo: string;
  };
};

const ar: Dictionary = {
  meta: {
    title: "سوق أبها حراج خميس مشيط | اتصل 0576273356 | أثاث وأجهزة منزلية",
    description:
      "سوق أبها حراج في خميس مشيط وأبها — اتصل الآن 0576273356 أو +966576273356. توريد وبيع الألماري والشوكيس والكابينت والمكيفات والثلاجات والمطبخ وأثاث الألومنيوم. رد سريع يومياً.",
    keywords:
      "Abha Haraj Market, سوق أبها حراج, 0576273356, +966576273356, رقم سوق أبها حراج, اتصل سوق حراج, سوق أبها حراج, سوق حراج, Abha Harej Market, سوق أبها حارج, خميس مشيط, أبها, أحياء أبها, الضباب, الربوة, المروج, شمسان, العزيزية, السد, النسيم, توريد منتجات أبها, أثاث أبها, ألماري للبيع, مكيفات للبيع, كابينت مطبخ, ثلاجة أبها, شوكيس محلات, ألماري, شوكيس, كابينت, مكيفات, ثلاجات, مطبخ, أثاث ألومنيوم, عسير, السعودية, مدونة سوق حراج",
    ogLocale: "ar_SA",
  },
  nav: {
    home: "الرئيسية",
    about: "من نحن",
    products: "المنتجات",
    blog: "المدونة",
    faq: "الأسئلة",
    contact: "تواصل معنا",
    call: "اتصل الآن",
    callHint: "اتصل مباشرة",
    whatsapp: "واتساب",
    topBar: "للطلب أو البيع اتصل الآن:",
  },
  blogPage: {
    title: "مدونة سوق أبها حراج — أدلة شراء وبيع في خميس مشيط وأبها",
    subtitle:
      "مقالات عالية النية للشراء والبيع: ألماري، مكيفات، كابينت، ثلاجات، شوكيس، وأثاث من أسواق عسير. اقرأ ثم اتصل للطلب.",
    seoTitle: "مدونة SEO | سوق أبها حراج خميس مشيط وأبها 0576273356",
    seoDescription:
      "أدلة شراء وبيع أثاث وأجهزة في خميس مشيط وأبها وعسير — ألماري، مكيفات، كابينت، ثلاجات، شوكيس، ألومنيوم. اتصل 0576273356.",
    keywords:
      "مدونة سوق أبها حراج, ألماري خميس مشيط, مكيفات أبها, كابينت عسير, سوق حراج, 0576273356",
    readMore: "اقرأ المقال",
    updated: "آخر تحديث",
    faqHeading: "أسئلة شائعة حول هذا الموضوع",
    relatedPosts: "مقالات ذات صلة",
    relatedProduct: "فئة المنتج ذات الصلة",
    tocHeading: "محتويات المقال",
    serviceAreaHeading: "مناطق الخدمة في عسير",
    serviceAreaBody:
      "نخدم خميس مشيط وسوق حراج ومدينة أبها وأحياءها مثل الضباب والربوة والمروج وشمسان والعزيزية والسد والنسيم والخالدية والمنسك — بالإضافة إلى منطقة عسير. للطلب أو البيع اتصل 0576273356.",
    internalLinksHeading: "روابط مفيدة",
    contactLink: "تواصل وطلب فوري",
    productsLink: "تصفح كل المنتجات",
  },
  blogTeaser: {
    title: "أدلة شراء وبيع محلية",
    subtitle:
      "مقالات SEO عالية النية لخميس مشيط وأبها — اقرأ ثم اتصل لإتمام الصفقة.",
    viewAll: "كل مقالات المدونة",
  },
  hero: {
    brand: "سوق أبها حراج",
    headline: "أثاث وأجهزة منزلية من خميس مشيط وأبها",
    sub: "نوفر الألماري والشوكيس والكابينت والمكيفات والثلاجات ومستلزمات المطبخ وأثاث الألومنيوم — تواصل مباشرة للشراء أو البيع من قلب أسواق عسير.",
    phoneLabel: "رقم التواصل المباشر",
    ctaCall: "اتصل بنا الآن",
    ctaWhatsapp: "اطلب عبر واتساب",
  },
  about: {
    title: "من نحن",
    body: "سوق أبها حراج يعمل في توريد وبيع المنتجات من أسواق مدينة أبها وخميس مشيط: خزائن وألماري، واجهات عرض، كابينت، مكيفات، ثلاجات، أدوات المطبخ، وأثاث الألومنيوم. نسهّل التواصل بين المشتري والبائع باتصال مباشر وسريع.",
  },
  aboutPage: {
    title: "عن سوق أبها حراج",
    subtitle: "شريكك الموثوق لتوريد وشراء الأثاث والأجهزة في خميس مشيط وأبها",
    body: [
      "نعمل يومياً على ربط المشترين والبائعين بمنتجات حقيقية من أسواق أبها وحراج. سواء كنت تبحث عن ألماري، شوكيس، كابينت، مكيف، ثلاجة، أو أثاث ألومنيوم — نساعدك في إيجاد الخيار المناسب بسرعة.",
      "نهجنا بسيط: تواصل معنا، أخبرنا بما تحتاجه أو ما تريد بيعه، ونبحث لك من مصادرنا المحلية ونسهّل إتمام الصفقة بدون تعقيد.",
      "نخدم العملاء في خميس مشيط، أبها، والمناطق المجاورة برد سريع عبر الهاتف وواتساب.",
    ],
    seoTitle: "من نحن | سوق أبها حراج خميس مشيط",
    seoDescription:
      "تعرف على سوق أبها حراج — توريد وبيع أثاث وأجهزة منزلية من أسواق أبها وخميس مشيط. تواصل معنا للشراء أو البيع.",
  },
  trust: {
    title: "لماذا تختارنا",
    subtitle: "نسهل عليك الشراء والبيع بخطوات واضحة ورد سريع",
    items: [
      {
        title: "تغطية محلية واسعة",
        body: "نجمع المنتجات من مواقع وأسواق أبها وخميس مشيط لنوفر لك خيارات أكثر.",
      },
      {
        title: "تواصل مباشر بدون وسيط معقد",
        body: "اتصال أو واتساب — نرد بسرعة ونفهم طلبك من أول رسالة.",
      },
      {
        title: "شراء وبيع في مكان واحد",
        body: "سواء تريد التوريد أو عرض منتجك للبيع، نساعدك على إتمام الصفقة.",
      },
      {
        title: "فئات متنوعة يومياً",
        body: "ألماري، شوكيس، كابينت، مكيفات، ثلاجات، مطبخ، وأثاث ألومنيوم.",
      },
    ],
  },
  locations: {
    title: "توريد منتجات من أحياء أبها",
    subtitle: "نجمع المنتجات من كل مواقع مدينة أبها وخميس مشيط ونوفرها لكم",
    body: "في سوق أبها حراج نبحث ونجمع الأثاث والأجهزة ومستلزمات المنزل من أسواق وأحياء أبها المختلفة — بما في ذلك الضباب والربوة والمروج وشمسان والعزيزية والسد والنسيم وغيرها — وكذلك من خميس مشيط وسوق حراج ومنطقة عسير، لنوصل لكم ما تحتاجونه من مصدر واحد موثوق.",
    hubsLabel: "مناطق التوريد الرئيسية",
    neighborhoodsLabel: "أحياء أبها التي نغطيها",
  },
  products: {
    title: "ما نوفره",
    subtitle: "فئات رئيسية نساعدك في توفيرها وبيعها في خميس مشيط وأبها",
    cta: "اطلب عبر واتساب",
    viewDetails: "تفاصيل أكثر",
    items: [
      {
        id: "wardrobes",
        name: "ألماري وخزائن",
        description: "خزائن ملابس وألماري بمقاسات وتصاميم متنوعة.",
        seoTitle: "ألماري وخزائن للبيع | سوق أبها حراج خميس مشيط",
        seoDescription:
          "ألماري وخزائن ملابس في خميس مشيط وأبها. اطلب أو اعرض للبيع عبر واتساب مع سوق أبها حراج.",
        longBody: [
          "نوفر ألماري وخزائن ملابس بأحجام وتصاميم مختلفة للاستخدام المنزلي والتجاري في خميس مشيط وأبها.",
          "إذا كنت تبحث عن خزانة مناسبة أو تريد بيع ألماري مستعمل أو جديد، تواصل معنا وسنساعدك في إيجاد المشتري أو الخيار المناسب بسرعة.",
        ],
      },
      {
        id: "showcases",
        name: "شوكيس وواجهات عرض",
        description: "واجهات عرض للمحلات والمعارض بتشطيبات احترافية.",
        seoTitle: "شوكيس وواجهات عرض | سوق أبها حراج خميس مشيط",
        seoDescription:
          "شوكيس وواجهات عرض للمحلات في خميس مشيط وأبها. توريد وبيع عبر سوق أبها حراج.",
        longBody: [
          "واجهات العرض والشوكيس ضرورية للمحلات والمعارض. نوفر خيارات عملية بتشطيبات مناسبة لعرض المنتجات بشكل احترافي.",
          "اطلب شوكيس حسب احتياج محلك أو اعرض وحدتك الحالية للبيع — نحن في خميس مشيط جاهزون للمساعدة.",
        ],
      },
      {
        id: "cabinets",
        name: "كابينت",
        description: "كابينت للمطابخ والمساحات التخزينية حسب الطلب.",
        seoTitle: "كابينت مطبخ وتخزين | سوق أبها حراج خميس مشيط",
        seoDescription:
          "كابينت للمطابخ والتخزين في خميس مشيط وأبها. تواصل مع سوق أبها حراج للطلب أو البيع.",
        longBody: [
          "نساعد في توفير كابينت للمطابخ والمساحات التخزينية بما يناسب منزلك أو مشروعك في منطقة أبها وخميس مشيط.",
          "أخبرنا بالمقاس والاستخدام المطلوب، ونبحث لك عن الخيارات المتاحة للشراء أو نساعدك في بيع كابينتك.",
        ],
      },
      {
        id: "ac",
        name: "مكيفات",
        description: "مكيفات منزلية وتجارية بأنواع مختلفة.",
        seoTitle: "مكيفات للبيع | سوق أبها حراج خميس مشيط",
        seoDescription:
          "مكيفات منزلية وتجارية في خميس مشيط وأبها. اشترِ أو بع عبر سوق أبها حراج.",
        longBody: [
          "نوفر مكيفات بأنواع مختلفة للاستخدام المنزلي والتجاري. إذا كنت تبحث عن تبريد مناسب أو تريد بيع مكيف، تواصل معنا مباشرة.",
          "خدمة سريعة عبر الهاتف وواتساب لعملاء خميس مشيط وأبها والمناطق المجاورة.",
        ],
      },
      {
        id: "fridge",
        name: "ثلاجات",
        description: "ثلاجات وأجهزة تبريد للاستخدام المنزلي والتجاري.",
        seoTitle: "ثلاجات وأجهزة تبريد | سوق أبها حراج خميس مشيط",
        seoDescription:
          "ثلاجات منزلية وتجارية في خميس مشيط وأبها. توريد وبيع مع سوق أبها حراج.",
        longBody: [
          "ثلاجات وأجهزة تبريد للمنازل والمحلات. نساعدك في إيجاد الجهاز المناسب أو بيع جهازك الحالي بسرعة.",
          "تواصل الآن مع سوق أبها حراج في خميس مشيط لطلب أو عرض ثلاجة.",
        ],
      },
      {
        id: "kitchen",
        name: "مستلزمات المطبخ",
        description: "أدوات ومعدات مطبخ متنوعة للاستخدام اليومي.",
        seoTitle: "مستلزمات المطبخ | سوق أبها حراج خميس مشيط",
        seoDescription:
          "أدوات ومعدات مطبخ في خميس مشيط وأبها. اطلب من سوق أبها حراج عبر واتساب.",
        longBody: [
          "من الأدوات اليومية إلى معدات المطبخ العملية — نوفر مستلزمات متنوعة تناسب الاستخدام المنزلي.",
          "أرسل لنا قائمة ما تحتاجه وسنساعدك في التوفير من مصادرنا المحلية في أبها وخميس مشيط.",
        ],
      },
      {
        id: "aluminum",
        name: "أثاث ألومنيوم",
        description: "أثاث وإكسسوارات ألومنيوم متينة وعملية.",
        seoTitle: "أثاث ألومنيوم | سوق أبها حراج خميس مشيط",
        seoDescription:
          "أثاث ألومنيوم متين في خميس مشيط وأبها. شراء وبيع مع سوق أبها حراج.",
        longBody: [
          "أثاث الألومنيوم خيار عملي ومتين للاستخدام الداخلي والخارجي. نوفر خيارات متنوعة حسب الطلب.",
          "لطلب أثاث ألومنيوم أو عرض قطعة للبيع في خميس مشيط وأبها، راسلنا على واتساب الآن.",
        ],
      },
    ],
  },
  how: {
    title: "كيف تعمل معنا",
    subtitle: "ثلاث خطوات بسيطة للتوريد أو الشراء",
    steps: [
      {
        title: "تواصل معنا",
        body: "اتصل أو راسلنا على واتساب وأخبرنا بما تحتاجه أو تريد بيعه.",
      },
      {
        title: "نبحث ونوفر",
        body: "نبحث عن المنتج المناسب من أسواق أبها وخميس مشيط ونعرض عليك الخيارات.",
      },
      {
        title: "إتمام الصفقة",
        body: "نتفق على التفاصيل ونسهّل إتمام البيع أو التوريد بسرعة.",
      },
    ],
  },
  midCta: {
    title: "هل تبحث عن منتج الآن؟",
    body: "اتصل على 057 627 3356 أو أرسل واتساب — نرد بسرعة ونساعدك في إيجاد ما تحتاجه في خميس مشيط وأبها.",
    ctaCall: "اتصل 0576273356",
    ctaWhatsapp: "واتساب فوري",
  },
  faq: {
    title: "الأسئلة الشائعة",
    subtitle: "إجابات واضحة للشراء والبيع والتوريد في خميس مشيط وأبها",
    viewAll: "عرض كل الأسئلة",
    items: [
      {
        q: "ما هو سوق أبها حراج؟",
        a: "سوق أبها حراج (Abha Haraj Market) هو سوق محلي لتوريد وبيع الأثاث والأجهزة المنزلية من أسواق خميس مشيط وأبها في منطقة عسير. نربط المشترين والبائعين مباشرة عبر الهاتف وواتساب للمنتجات مثل الألماري والشوكيس والكابينت والمكيفات والثلاجات ومستلزمات المطبخ وأثاث الألومنيوم.",
      },
      {
        q: "أين يقع سوق أبها حراج؟",
        a: "يقع سوق أبها حراج في سوق حراج بمدينة خميس مشيط، منطقة عسير، المملكة العربية السعودية. نخدم أيضاً مدينة أبها وأحياءها والمناطق المجاورة. للتواصل: 0576273356 أو +966576273356.",
      },
      {
        q: "ما المنتجات التي توفرونها؟",
        a: "نوفر سبعة أنواع رئيسية: ألماري وخزائن، شوكيس وواجهات عرض، كابينت، مكيفات، ثلاجات، مستلزمات مطبخ، وأثاث ألومنيوم — من أسواق أبها وخميس مشيط. التوفر يختلف يومياً؛ اطلب عبر 0576273356.",
      },
      {
        q: "هل يمكنني البيع لديكم وليس الشراء فقط؟",
        a: "نعم. سوق أبها حراج يقبل البيع والشراء. اعرض منتجك عبر الاتصال على 0576273356 أو واتساب، ونساعدك في الوصول للمشترين المناسبين في خميس مشيط وأبها.",
      },
      {
        q: "ما رقم هاتف سوق أبها حراج؟",
        a: "الرقم الرسمي لسوق أبها حراج هو 0576273356، والدولي +966576273356. واتساب: https://wa.me/966576273356. استخدم هذا الرقم للشراء أو البيع في خميس مشيط وأبها.",
      },
      {
        q: "كيف أطلب منتجاً بسرعة؟",
        a: "اتصل على 0576273356 أو راسل واتساب، واذكر اسم المنتج والمواصفات (مثل الحجم أو النوع). نبحث في أسواق أبها وخميس مشيط ونرد بالخيارات المتاحة لإتمام الصفقة بسرعة.",
      },
      {
        q: "هل تغطون أبها وخميس مشيط فقط؟",
        a: "نركز على خميس مشيط ومدينة أبها وأسواق أبها (بما فيها أحياء مثل الضباب والربوة والمروج وشمسان والعزيزية والسد والنسيم). نساعد أيضاً العملاء من المناطق القريبة حسب التوفر. تواصل: 0576273356.",
      },
      {
        q: "ما أوقات الرد عليكم؟",
        a: "نرد يومياً عبر الهاتف 0576273356 وواتساب، عادة من الساعة 9 صباحاً حتى 10 مساءً بتوقيت السعودية.",
      },
    ],
  },
  faqPage: {
    title: "الأسئلة الشائعة عن سوق أبها حراج",
    subtitle:
      "إجابات مباشرة عن الموقع، المنتجات، رقم الهاتف، الشراء والبيع في خميس مشيط وأبها",
    seoTitle: "أسئلة شائعة | سوق أبها حراج خميس مشيط 0576273356",
    seoDescription:
      "إجابات عن سوق أبها حراج: الموقع في سوق حراج خميس مشيط، المنتجات، رقم 0576273356، الشراء والبيع، التغطية في أبها وعسير، وأوقات الرد.",
  },
  inquiry: {
    title: "أرسل طلبك",
    subtitle: "املأ التفاصيل وسنفتح واتساب برسالتك جاهزة للإرسال",
    name: "الاسم",
    namePlaceholder: "اسمك",
    interest: "المنتج المطلوب",
    interestPlaceholder: "مثال: ألماري غرفتين",
    message: "تفاصيل إضافية",
    messagePlaceholder: "المقاس، الحالة، شراء أو بيع...",
    submit: "إرسال عبر واتساب",
    note: "لا نحتفظ ببياناتك على الموقع — الرسالة تُرسل مباشرة إلى واتسابنا.",
  },
  contactSection: {
    title: "تواصل معنا الآن",
    subtitle: "لطلب منتج أو عرض بيع — اتصل على 0576273356 ونحن جاهزون للرد في خميس مشيط",
    phone: "رقم الهاتف — اتصل الآن",
    email: "البريد الإلكتروني",
    whatsapp: "واتساب",
    address: "العنوان",
    hours: "أوقات التواصل",
    hoursValue: "يومياً ٩ صباحاً – ١٠ مساءً — رد سريع عبر 0576273356 وواتساب",
    mapCta: "افتح الموقع على الخريطة",
  },
  footer: {
    tagline:
      "توريد وبيع الأثاث والأجهزة ومستلزمات المنزل في خميس مشيط وأبها — اتصل 0576273356",
    rights: "جميع الحقوق محفوظة",
    quickLinks: "روابط سريعة",
  },
  contactPage: {
    title: "تواصل معنا",
    subtitle:
      "هل تريد شراء منتج أو بيعه في خميس مشيط أو أبها؟ اتصل على 0576273356 أو واتساب أو النموذج.",
    formNote: "للحصول على رد أسرع، اتصل على 0576273356 أو واتساب.",
    seoTitle: "اتصل 0576273356 | تواصل مع سوق أبها حراج خميس مشيط",
    seoDescription:
      "اتصل الآن 0576273356 أو واتساب سوق أبها حراج في خميس مشيط لشراء أو بيع أثاث وأجهزة منزلية. رقمنا +966576273356.",
  },
  productsPage: {
    title: "المنتجات والفئات",
    subtitle:
      "تصفح فئات الأثاث والأجهزة في خميس مشيط وأبها. اختر الفئة وتواصل معنا للطلب أو العرض.",
    seoTitle: "منتجات وأثاث وأجهزة | سوق أبها حراج خميس مشيط",
    seoDescription:
      "ألماري، شوكيس، كابينت، مكيفات، ثلاجات، مطبخ وأثاث ألومنيوم في خميس مشيط وأبها — سوق أبها حراج.",
  },
  breadcrumb: {
    home: "الرئيسية",
    products: "المنتجات",
    blog: "المدونة",
  },
  lang: {
    ar: "العربية",
    en: "English",
    switchTo: "English",
  },
};

const en: Dictionary = {
  meta: {
    title: "Abha Haraj Market Khamis Mushait | Call 0576273356 | Furniture",
    description:
      "Abha Haraj Market in Khamis Mushait & Abha — call now 0576273356 or +966576273356. Source and sell wardrobes, showcases, cabinets, ACs, fridges, kitchen items & aluminum furniture. Fast daily replies.",
    keywords:
      "Abha Haraj Market, سوق أبها حراج, Haraj Market, 0576273356, +966576273356, Abha Haraj Market phone, Haraj Market number, Abha Harej Market, Harej Market, Khamis Mushait, Abha, Abha neighborhoods, Al-Dabab, Al-Rabwah, Al-Muruj, Shamsan, Al-Aziziyah, Al-Sadd, Al-Naseem, furniture Abha, wardrobes for sale, AC for sale Abha, kitchen cabinets, fridge Abha, shop showcases, wardrobes, showcases, cabinets, product sourcing Asir, Saudi Arabia, Haraj Market blog",
    ogLocale: "en_US",
  },
  nav: {
    home: "Home",
    about: "About",
    products: "Products",
    blog: "Blog",
    faq: "FAQ",
    contact: "Contact",
    call: "Call now",
    callHint: "Tap to call",
    whatsapp: "WhatsApp",
    topBar: "Buy or sell — call now:",
  },
  blogPage: {
    title: "Abha Haraj Market blog — buy & sell guides for Khamis Mushait & Abha",
    subtitle:
      "High-intent articles for buying and selling: wardrobes, ACs, cabinets, fridges, showcases, and furniture across Asir. Read, then call to order.",
    seoTitle: "SEO Blog | Abha Haraj Market Khamis Mushait & Abha 0576273356",
    seoDescription:
      "Buy and sell guides for furniture and appliances in Khamis Mushait, Abha, and Asir — wardrobes, ACs, cabinets, fridges, showcases, aluminum. Call 0576273356.",
    keywords:
      "Abha Haraj Market blog, wardrobes Khamis Mushait, AC Abha, cabinets Asir, Haraj Market, 0576273356",
    readMore: "Read article",
    updated: "Updated",
    faqHeading: "FAQ on this topic",
    relatedPosts: "Related articles",
    relatedProduct: "Related product category",
    tocHeading: "In this article",
    serviceAreaHeading: "Service areas in Asir",
    serviceAreaBody:
      "We serve Khamis Mushait, Haraj Market, Abha City, and neighborhoods such as Al-Dabab, Al-Rabwah, Al-Muruj, Shamsan, Al-Aziziyah, Al-Sadd, Al-Naseem, Al-Khalidiyah, and Al-Mansak — plus the wider Asir region. To buy or sell, call 0576273356.",
    internalLinksHeading: "Helpful links",
    contactLink: "Contact & order now",
    productsLink: "Browse all products",
  },
  blogTeaser: {
    title: "Local buy & sell guides",
    subtitle:
      "High-intent SEO articles for Khamis Mushait and Abha — read, then call to close the deal.",
    viewAll: "All blog articles",
  },
  hero: {
    brand: "Abha Haraj Market",
    headline: "Furniture & home appliances from Khamis Mushait & Abha",
    sub: "We source wardrobes, showcases, cabinets, ACs, fridges, kitchen essentials, and aluminum furniture — reach us directly to buy or sell across Asir markets.",
    phoneLabel: "Direct phone number",
    ctaCall: "Call us now",
    ctaWhatsapp: "Request on WhatsApp",
  },
  about: {
    title: "About us",
    body: "Abha Haraj Market sources and sells products from Abha City markets and Khamis Mushait: wardrobes, showcases, cabinets, air conditioners, refrigerators, kitchen items, and aluminum furniture. We make it easy for buyers and sellers to connect with a quick call or WhatsApp.",
  },
  aboutPage: {
    title: "About Abha Haraj Market",
    subtitle:
      "Your trusted partner for sourcing and buying furniture & appliances in Khamis Mushait and Abha",
    body: [
      "Every day we connect buyers and sellers with real products from Abha and Haraj markets. Whether you need a wardrobe, showcase, cabinet, AC, fridge, or aluminum furniture — we help you find the right option fast.",
      "Our approach is simple: contact us, tell us what you need or want to sell, and we search our local network and help close the deal without hassle.",
      "We serve customers across Khamis Mushait, Abha, and nearby areas with fast replies by phone and WhatsApp.",
    ],
    seoTitle: "About Us | Abha Haraj Market Khamis Mushait",
    seoDescription:
      "Learn about Abha Haraj Market — sourcing and selling furniture and home appliances from Abha and Khamis Mushait markets.",
  },
  trust: {
    title: "Why choose us",
    subtitle: "Buy and sell with clear steps and fast replies",
    items: [
      {
        title: "Wide local coverage",
        body: "We gather products across Abha and Khamis Mushait markets so you get more options.",
      },
      {
        title: "Direct contact, no friction",
        body: "Call or WhatsApp — we reply quickly and understand your request from the first message.",
      },
      {
        title: "Buy and sell in one place",
        body: "Whether you need supply or want to list a product, we help you complete the deal.",
      },
      {
        title: "Daily category variety",
        body: "Wardrobes, showcases, cabinets, ACs, fridges, kitchen items, and aluminum furniture.",
      },
    ],
  },
  locations: {
    title: "Product sourcing across Abha neighborhoods",
    subtitle:
      "We collect products from locations across Abha City and Khamis Mushait",
    body: "At Abha Haraj Market we search and collect furniture, appliances, and home essentials from markets and neighborhoods across Abha — including Al-Dabab, Al-Rabwah, Al-Muruj, Shamsan, Al-Aziziyah, Al-Sadd, Al-Naseem, and more — as well as Khamis Mushait, Haraj Market, and the wider Asir region, so you get what you need from one trusted source.",
    hubsLabel: "Main sourcing areas",
    neighborhoodsLabel: "Abha neighborhoods we cover",
  },
  products: {
    title: "What we offer",
    subtitle: "Core categories we help you source and sell in Khamis Mushait & Abha",
    cta: "Request on WhatsApp",
    viewDetails: "View details",
    items: [
      {
        id: "wardrobes",
        name: "Wardrobes & closets",
        description: "Wardrobes and storage closets in varied sizes and styles.",
        seoTitle: "Wardrobes & Closets for Sale | Abha Haraj Market",
        seoDescription:
          "Wardrobes and closets in Khamis Mushait & Abha. Buy or sell via WhatsApp with Abha Haraj Market.",
        longBody: [
          "We source wardrobes and clothing closets in different sizes and styles for home and commercial use in Khamis Mushait and Abha.",
          "Looking for the right closet — or want to sell a new or used wardrobe? Contact us and we will help match you quickly.",
        ],
      },
      {
        id: "showcases",
        name: "Showcases & displays",
        description: "Display units for shops and showrooms with clean finishes.",
        seoTitle: "Showcases & Display Units | Abha Haraj Market",
        seoDescription:
          "Retail showcases and display cabinets in Khamis Mushait & Abha. Source or sell with Abha Haraj Market.",
        longBody: [
          "Showcases are essential for shops and showrooms. We provide practical display options with clean finishes for professional product presentation.",
          "Request a showcase for your store or list your current unit for sale — we are ready to help in Khamis Mushait.",
        ],
      },
      {
        id: "cabinets",
        name: "Cabinets",
        description: "Kitchen and storage cabinets tailored to your needs.",
        seoTitle: "Kitchen & Storage Cabinets | Abha Haraj Market",
        seoDescription:
          "Kitchen and storage cabinets in Khamis Mushait & Abha. Contact Abha Haraj Market to buy or sell.",
        longBody: [
          "We help source kitchen and storage cabinets that fit your home or project in the Abha region and Khamis Mushait.",
          "Share the size and use case you need — we find available options to buy, or help you sell your cabinets.",
        ],
      },
      {
        id: "ac",
        name: "Air conditioners",
        description: "Residential and commercial AC units of different types.",
        seoTitle: "Air Conditioners for Sale | Abha Haraj Market",
        seoDescription:
          "Residential and commercial ACs in Khamis Mushait & Abha. Buy or sell with Abha Haraj Market.",
        longBody: [
          "We source air conditioners of different types for home and commercial use. Need cooling — or want to sell an AC? Reach us directly.",
          "Fast phone and WhatsApp support for customers in Khamis Mushait, Abha, and nearby areas.",
        ],
      },
      {
        id: "fridge",
        name: "Refrigerators",
        description: "Fridges and cooling units for home and business use.",
        seoTitle: "Refrigerators & Cooling Units | Abha Haraj Market",
        seoDescription:
          "Home and commercial refrigerators in Khamis Mushait & Abha. Source or sell with Abha Haraj Market.",
        longBody: [
          "Fridges and cooling units for homes and shops. We help you find the right unit or sell your current one quickly.",
          "Contact Abha Haraj Market in Khamis Mushait now to request or offer a refrigerator.",
        ],
      },
      {
        id: "kitchen",
        name: "Kitchen essentials",
        description: "Kitchen tools and equipment for everyday use.",
        seoTitle: "Kitchen Essentials | Abha Haraj Market Khamis Mushait",
        seoDescription:
          "Kitchen tools and equipment in Khamis Mushait & Abha. Request from Abha Haraj Market on WhatsApp.",
        longBody: [
          "From everyday tools to practical kitchen equipment — we source essentials for home use.",
          "Send us your list and we will help supply from our local Abha and Khamis Mushait network.",
        ],
      },
      {
        id: "aluminum",
        name: "Aluminum furniture",
        description: "Durable aluminum furniture and related fittings.",
        seoTitle: "Aluminum Furniture | Abha Haraj Market Khamis Mushait",
        seoDescription:
          "Durable aluminum furniture in Khamis Mushait & Abha. Buy or sell with Abha Haraj Market.",
        longBody: [
          "Aluminum furniture is a practical, durable choice for indoor and outdoor use. We source varied options on request.",
          "To buy aluminum furniture or list a piece for sale in Khamis Mushait and Abha, WhatsApp us now.",
        ],
      },
    ],
  },
  how: {
    title: "How it works",
    subtitle: "Three simple steps to source or sell",
    steps: [
      {
        title: "Reach out",
        body: "Call or WhatsApp us and tell us what you need — or want to sell.",
      },
      {
        title: "We source",
        body: "We find matching options from Abha and Khamis Mushait markets and share them with you.",
      },
      {
        title: "Close the deal",
        body: "We align on details and help you complete the sale or supply quickly.",
      },
    ],
  },
  midCta: {
    title: "Looking for a product now?",
    body: "Call 057 627 3356 or WhatsApp us — we reply fast and help you find what you need in Khamis Mushait and Abha.",
    ctaCall: "Call 0576273356",
    ctaWhatsapp: "WhatsApp now",
  },
  faq: {
    title: "Frequently asked questions",
    subtitle: "Clear answers about buying, selling, and sourcing in Khamis Mushait & Abha",
    viewAll: "View all FAQs",
    items: [
      {
        q: "What is Abha Haraj Market?",
        a: "Abha Haraj Market (سوق أبها حراج) is a local furniture and home-appliance sourcing market based in Haraj Market, Khamis Mushait, Asir, Saudi Arabia. It connects buyers and sellers by phone and WhatsApp for wardrobes, showcases, cabinets, ACs, refrigerators, kitchen items, and aluminum furniture from Abha and Khamis Mushait markets.",
      },
      {
        q: "Where is Abha Haraj Market located?",
        a: "Abha Haraj Market is located at Haraj Market in Khamis Mushait, Asir Region, Saudi Arabia. It also serves Abha City, nearby neighborhoods, and surrounding areas. Call 0576273356 or +966576273356.",
      },
      {
        q: "What products do you offer?",
        a: "We offer seven main categories: wardrobes, showcases, cabinets, air conditioners, refrigerators, kitchen essentials, and aluminum furniture — sourced from Abha and Khamis Mushait markets. Stock changes daily; request via 0576273356.",
      },
      {
        q: "Can I sell products, not only buy?",
        a: "Yes. Abha Haraj Market supports both buying and selling. List your product by calling 0576273356 or WhatsApp, and we help connect you with suitable buyers in Khamis Mushait and Abha.",
      },
      {
        q: "What is Abha Haraj Market phone number?",
        a: "The official Abha Haraj Market phone number is 0576273356 (international: +966576273356). WhatsApp: https://wa.me/966576273356. Use this number to buy or sell in Khamis Mushait and Abha.",
      },
      {
        q: "How do I request a product quickly?",
        a: "Call 0576273356 or WhatsApp us with the product name and specs (size, type, etc.). We search Abha and Khamis Mushait markets and reply with available options so you can close the deal quickly.",
      },
      {
        q: "Do you only cover Abha and Khamis Mushait?",
        a: "We focus on Khamis Mushait, Abha City, and Abha markets (including neighborhoods such as Al-Dabab, Al-Rabwah, Al-Muruj, Shamsan, Al-Aziziyah, Al-Sadd, and Al-Naseem). We also help nearby customers depending on availability. Call 0576273356.",
      },
      {
        q: "What are your response hours?",
        a: "We reply daily by phone at 0576273356 and WhatsApp, typically from 9 AM to 10 PM Arabia Standard Time.",
      },
    ],
  },
  faqPage: {
    title: "Frequently asked questions about Abha Haraj Market",
    subtitle:
      "Direct answers on location, products, phone number, buying and selling in Khamis Mushait and Abha",
    seoTitle: "FAQ | Abha Haraj Market Khamis Mushait 0576273356",
    seoDescription:
      "Answers about Abha Haraj Market: Haraj Market location in Khamis Mushait, products, phone 0576273356, buy/sell, Abha & Asir coverage, and response hours.",
  },
  inquiry: {
    title: "Send your request",
    subtitle: "Fill in the details and we will open WhatsApp with your message ready",
    name: "Name",
    namePlaceholder: "Your name",
    interest: "Product needed",
    interestPlaceholder: "e.g. 2-door wardrobe",
    message: "Extra details",
    messagePlaceholder: "Size, condition, buy or sell...",
    submit: "Send via WhatsApp",
    note: "We do not store your data on the site — the message goes straight to our WhatsApp.",
  },
  contactSection: {
    title: "Contact us now",
    subtitle: "Buying or selling — call 0576273356, we are ready in Khamis Mushait",
    phone: "Phone — call now",
    email: "Email",
    whatsapp: "WhatsApp",
    address: "Address",
    hours: "Availability",
    hoursValue: "Daily 9 AM – 10 PM — fast reply at 0576273356 & WhatsApp",
    mapCta: "Open location on maps",
  },
  footer: {
    tagline:
      "Sourcing and selling furniture, appliances, and home essentials in Khamis Mushait & Abha — call 0576273356",
    rights: "All rights reserved",
    quickLinks: "Quick links",
  },
  contactPage: {
    title: "Contact",
    subtitle:
      "Want to buy or sell in Khamis Mushait or Abha? Call 0576273356, WhatsApp, or use the request form.",
    formNote: "For the fastest reply, call 0576273356 or WhatsApp.",
    seoTitle: "Call 0576273356 | Contact Abha Haraj Market Khamis Mushait",
    seoDescription:
      "Call now 0576273356 or WhatsApp Abha Haraj Market in Khamis Mushait to buy or sell furniture and appliances. Number: +966576273356.",
  },
  productsPage: {
    title: "Products & categories",
    subtitle:
      "Browse furniture and appliance categories in Khamis Mushait & Abha. Pick a category and contact us to request or offer.",
    seoTitle: "Products, Furniture & Appliances | Abha Haraj Market",
    seoDescription:
      "Wardrobes, showcases, cabinets, ACs, fridges, kitchen & aluminum furniture in Khamis Mushait & Abha — Abha Haraj Market.",
  },
  breadcrumb: {
    home: "Home",
    products: "Products",
    blog: "Blog",
  },
  lang: {
    ar: "العربية",
    en: "English",
    switchTo: "العربية",
  },
};

const dictionaries: Record<Locale, Dictionary> = { ar, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function getProductItem(locale: Locale, id: ProductId) {
  return getDictionary(locale).products.items.find((item) => item.id === id);
}
