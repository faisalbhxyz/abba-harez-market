import type { ProductId } from "./contact";
import type { Locale } from "./i18n";

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BlogFaq = {
  q: string;
  a: string;
};

export type BlogLocaleContent = {
  title: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  excerpt: string;
  intro: string[];
  sections: BlogSection[];
  faq: BlogFaq[];
  ctaHeading: string;
  ctaBody: string;
};

export type BlogPost = {
  slug: string;
  relatedProduct?: ProductId;
  publishedAt: string;
  updatedAt: string;
  ar: BlogLocaleContent;
  en: BlogLocaleContent;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "buy-wardrobes-khamis-mushait-abha",
    relatedProduct: "wardrobes",
    publishedAt: "2026-07-01",
    updatedAt: "2026-07-28",
    ar: {
      title: "ألماري للبيع في خميس مشيط وأبها — اطلب الآن من سوق حراج",
      seoTitle: "ألماري للبيع خميس مشيط وأبها | سوق أبها حراج 0576273356",
      seoDescription:
        "تبحث عن ألماري وخزائن ملابس في خميس مشيط أو أبها؟ سوق أبها حراج يوفّر ألماري جديد ومستعمل. اتصل 0576273356 أو واتساب للطلب الفوري.",
      keywords:
        "ألماري للبيع خميس مشيط, خزائن ملابس أبها, ألماري سوق حراج, شراء ألماري عسير, ألماري مستعمل خميس مشيط, 0576273356",
      excerpt:
        "دليل سريع لشراء ألماري وخزائن في خميس مشيط وأبها عبر سوق أبها حراج — اتصل واطلب اليوم.",
      intro: [
        "إذا كنت تبحث عن ألماري للبيع في خميس مشيط أو أبها، فأنت في المكان الصحيح. سوق أبها حراج في سوق حراج يوفّر خزائن ملابس بمقاسات وتصاميم مختلفة للاستخدام المنزلي والتجاري، مع رد سريع عبر الهاتف وواتساب.",
        "التوفر يتغيّر يومياً من أسواق أبها وخميس مشيط — لذلك أسرع طريقة هي الاتصال على 0576273356 وذكر المقاس والحالة (جديد أو مستعمل) التي تحتاجها.",
      ],
      sections: [
        {
          heading: "لماذا تشتري ألماري من سوق أبها حراج؟",
          paragraphs: [
            "نربطك مباشرة بالخيارات المتاحة محلياً دون تعقيد. سواء كنت في الضباب أو الربوة أو المروج أو شمسان أو العزيزية أو السد أو النسيم — نخدم أحياء أبها ومدينة خميس مشيط بنفس السرعة.",
          ],
          bullets: [
            "خيارات ألماري وخزائن متنوعة حسب المقاس",
            "شراء وبيع في نفس القناة",
            "تواصل فوري: 0576273356 وواتساب",
            "تغطية خميس مشيط وأبها وعسير",
          ],
        },
        {
          heading: "كيف تطلب ألماري بسرعة؟",
          paragraphs: [
            "أرسل رسالة واتساب أو اتصل واذكر: عدد الأبواب، العرض التقريبي، اللون أو الخامة، وهل تريد جديداً أم مستعملاً. نبحث من مصادرنا في سوق حراج وأسواق أبها ونرد بالخيارات المتاحة لإتمام الصفقة.",
          ],
        },
        {
          heading: "ألماري مستعمل وجديد في عسير",
          paragraphs: [
            "كثير من العملاء يبحثون عن ألماري مستعمل بحالة جيدة لتوفير التكلفة، وآخرون يريدون قطعاً أحدث. نوفر المسارين حسب التوفر اليومي. إذا لديك ألماري للبيع في خميس مشيط أو أبها، اعرضه علينا أيضاً — نساعد في الوصول للمشترين.",
          ],
        },
      ],
      faq: [
        {
          q: "أين أجد ألماري للبيع في خميس مشيط؟",
          a: "تواصل مع سوق أبها حراج في سوق حراج خميس مشيط على 0576273356 أو واتساب. نوفّر ألماري وخزائن من أسواق خميس مشيط وأبها حسب التوفر اليومي.",
        },
        {
          q: "هل يمكن شراء ألماري مع التوصيل لأحياء أبها؟",
          a: "نخدم عملاء أبها وأحيائها مثل الضباب والربوة والمروج وشمسان. اتصل على 0576273356 لنؤكد التوفر وترتيب التفاصيل.",
        },
      ],
      ctaHeading: "اطلب ألماري الآن",
      ctaBody:
        "اتصل 0576273356 أو واتساب — أخبرنا بالمقاس ونبحث لك فوراً في خميس مشيط وأبها.",
    },
    en: {
      title: "Wardrobes for sale in Khamis Mushait & Abha — order from Haraj Market",
      seoTitle: "Wardrobes for Sale Khamis Mushait & Abha | Call 0576273356",
      seoDescription:
        "Looking for wardrobes and closets in Khamis Mushait or Abha? Abha Haraj Market sources new and used options. Call 0576273356 or WhatsApp to order now.",
      keywords:
        "wardrobes for sale Khamis Mushait, closets Abha, Haraj Market wardrobe, buy wardrobe Asir, used wardrobe Khamis Mushait, 0576273356",
      excerpt:
        "A fast guide to buying wardrobes in Khamis Mushait and Abha through Abha Haraj Market — call and request today.",
      intro: [
        "If you need a wardrobe for sale in Khamis Mushait or Abha, Abha Haraj Market at Haraj Market can help. We source closets in different sizes for home and commercial use, with fast replies by phone and WhatsApp.",
        "Stock changes daily across Abha and Khamis Mushait markets — the fastest path is calling 0576273356 with the size and condition (new or used) you need.",
      ],
      sections: [
        {
          heading: "Why buy wardrobes from Abha Haraj Market?",
          paragraphs: [
            "We connect you to local options without friction. Whether you are in Al-Dabab, Al-Rabwah, Al-Muruj, Shamsan, Al-Aziziyah, Al-Sadd, or Al-Naseem — we serve Abha neighborhoods and Khamis Mushait with the same speed.",
          ],
          bullets: [
            "Varied wardrobe and closet sizes",
            "Buy and sell in one channel",
            "Instant contact: 0576273356 and WhatsApp",
            "Coverage across Khamis Mushait, Abha, and Asir",
          ],
        },
        {
          heading: "How to request a wardrobe quickly",
          paragraphs: [
            "Call or WhatsApp with door count, approximate width, finish, and whether you want new or used. We search Haraj Market and Abha sources and reply with available options so you can close the deal.",
          ],
        },
        {
          heading: "New and used wardrobes in Asir",
          paragraphs: [
            "Many buyers want a quality used wardrobe to save money; others want newer pieces. We support both paths based on daily availability. Selling a wardrobe in Khamis Mushait or Abha? List it with us — we help reach buyers.",
          ],
        },
      ],
      faq: [
        {
          q: "Where can I buy a wardrobe in Khamis Mushait?",
          a: "Contact Abha Haraj Market at Haraj Market, Khamis Mushait on 0576273356 or WhatsApp. We source wardrobes from Khamis Mushait and Abha markets based on daily availability.",
        },
        {
          q: "Do you serve Abha neighborhoods?",
          a: "Yes — including Al-Dabab, Al-Rabwah, Al-Muruj, Shamsan, and more. Call 0576273356 to confirm availability and arrange details.",
        },
      ],
      ctaHeading: "Request a wardrobe now",
      ctaBody:
        "Call 0576273356 or WhatsApp — tell us the size and we search Khamis Mushait and Abha immediately.",
    },
  },
  {
    slug: "air-conditioners-for-sale-abha-khamis-mushait",
    relatedProduct: "ac",
    publishedAt: "2026-07-02",
    updatedAt: "2026-07-28",
    ar: {
      title: "مكيفات للبيع في أبها وخميس مشيط — توريد سريع من سوق حراج",
      seoTitle: "مكيفات للبيع أبها وخميس مشيط | سوق أبها حراج 0576273356",
      seoDescription:
        "مكيفات منزلية وتجارية للبيع في أبها وخميس مشيط. اطلب مكيف عبر سوق أبها حراج — اتصل 0576273356 أو واتساب الآن.",
      keywords:
        "مكيفات للبيع أبها, مكيف خميس مشيط, شراء مكيف عسير, مكيف مستعمل أبها, سوق حراج مكيفات, 0576273356",
      excerpt:
        "تحتاج تبريداً سريعاً في أبها أو خميس مشيط؟ اطلب مكيف من سوق أبها حراج اليوم.",
      intro: [
        "البحث عن مكيفات للبيع في أبها وخميس مشيط يبدأ باتصال واحد. سوق أبها حراج يوفّر مكيفات منزلية وتجارية بأنواع مختلفة حسب التوفر اليومي من أسواق المنطقة.",
        "سواء كنت تجدد منزلاً في المروج أو محلاً في خميس مشيط، أخبرنا بنوع المكيف (سبليت أو شباك أو آخر) وقدرة التبريد المطلوبة على 0576273356.",
      ],
      sections: [
        {
          heading: "أنواع المكيفات التي نساعدك في توفيرها",
          paragraphs: [
            "نساعد في إيجاد وحدات تناسب الغرف الصغيرة والقاعات والمحلات. التوفر يتغيّر — لذلك نؤكد الخيارات بعد تواصلك مباشرة.",
          ],
          bullets: [
            "مكيفات منزلية للاستخدام اليومي",
            "خيارات تجارية للمحلات والمكاتب",
            "جديد ومستعمل بحالة جيدة حسب التوفر",
            "خدمة شراء وبيع في خميس مشيط وأبها",
          ],
        },
        {
          heading: "نصائح قبل شراء مكيف في عسير",
          paragraphs: [
            "حدد مساحة الغرفة، وهل تحتاج تبريد ليلي مستمر، وميزانيتك. أرسل هذه التفاصيل على واتساب لنضيّق الخيارات ونوفّر وقتك. إذا أردت بيع مكيف قديم، نساعدك أيضاً في الوصول للمشترين المحليين.",
          ],
        },
      ],
      faq: [
        {
          q: "هل لديكم مكيفات للبيع الآن في خميس مشيط؟",
          a: "التوفر يومي. اتصل على 0576273356 أو واتساب سوق أبها حراج وأخبرنا بالنوع المطلوب لنؤكد الخيارات المتاحة في خميس مشيط وأبها.",
        },
        {
          q: "هل يمكن بيع مكيف مستعمل لديكم؟",
          a: "نعم. اعرض مكيفك عبر نفس الرقم 0576273356 ونساعد في ربطك بمشترين في منطقة عسير.",
        },
      ],
      ctaHeading: "اطلب مكيف اليوم",
      ctaBody:
        "اتصل 0576273356 — اذكر نوع المكيف والمساحة ونبحث لك في أبها وخميس مشيط.",
    },
    en: {
      title: "Air conditioners for sale in Abha & Khamis Mushait — fast sourcing",
      seoTitle: "AC for Sale Abha & Khamis Mushait | Abha Haraj Market 0576273356",
      seoDescription:
        "Residential and commercial air conditioners for sale in Abha and Khamis Mushait. Request via Abha Haraj Market — call 0576273356 or WhatsApp now.",
      keywords:
        "AC for sale Abha, air conditioner Khamis Mushait, buy AC Asir, used AC Abha, Haraj Market AC, 0576273356",
      excerpt:
        "Need cooling fast in Abha or Khamis Mushait? Request an AC from Abha Haraj Market today.",
      intro: [
        "Finding air conditioners for sale in Abha and Khamis Mushait starts with one call. Abha Haraj Market sources residential and commercial units based on daily local availability.",
        "Renovating a home in Al-Muruj or a shop in Khamis Mushait? Tell us the AC type (split, window, or other) and cooling capacity on 0576273356.",
      ],
      sections: [
        {
          heading: "AC types we help you source",
          paragraphs: [
            "We help match units for small rooms, halls, and retail spaces. Availability changes — we confirm options right after you contact us.",
          ],
          bullets: [
            "Home AC units for everyday use",
            "Commercial options for shops and offices",
            "New and quality used units when available",
            "Buy and sell support in Khamis Mushait and Abha",
          ],
        },
        {
          heading: "Tips before buying an AC in Asir",
          paragraphs: [
            "Share room size, night cooling needs, and budget on WhatsApp so we can narrow options quickly. Selling an old AC? We also help reach local buyers.",
          ],
        },
      ],
      faq: [
        {
          q: "Do you have ACs for sale now in Khamis Mushait?",
          a: "Stock is daily. Call 0576273356 or WhatsApp Abha Haraj Market with the type you need and we confirm available options in Khamis Mushait and Abha.",
        },
        {
          q: "Can I sell a used AC through you?",
          a: "Yes. List it on 0576273356 and we help connect you with buyers across Asir.",
        },
      ],
      ctaHeading: "Request an AC today",
      ctaBody:
        "Call 0576273356 — share AC type and room size and we search Abha and Khamis Mushait.",
    },
  },
  {
    slug: "kitchen-cabinets-khamis-mushait",
    relatedProduct: "cabinets",
    publishedAt: "2026-07-03",
    updatedAt: "2026-07-28",
    ar: {
      title: "كابينت مطبخ للبيع في خميس مشيط — حلول تخزين عملية",
      seoTitle: "كابينت مطبخ خميس مشيط وأبها | سوق أبها حراج 0576273356",
      seoDescription:
        "كابينت مطبخ وتخزين في خميس مشيط وأبها. اطلب المقاس المناسب من سوق أبها حراج عبر 0576273356 أو واتساب.",
      keywords:
        "كابينت مطبخ خميس مشيط, كابينت أبها, خزائن مطبخ عسير, شراء كابينت سوق حراج, 0576273356",
      excerpt:
        "جدّد مطبخك بكابينت مناسب من مصادر خميس مشيط وأبها عبر سوق أبها حراج.",
      intro: [
        "الكابينت الجيد يغيّر تنظيم المطبخ. في سوق أبها حراج نساعد عملاء خميس مشيط وأبها في إيجاد كابينت مطبخ وتخزين يناسب المساحة والاستخدام — للشراء أو لعرض وحدة للبيع.",
        "أرسل المقاسات التقريبية والصورة إن وجدت على واتساب، أو اتصل على 0576273356 لنبدأ البحث فوراً.",
      ],
      sections: [
        {
          heading: "كابينت للمنازل والمشاريع في عسير",
          paragraphs: [
            "نخدم المنازل والمحلات والمشاريع الصغيرة. إذا كنت في أحياء أبها مثل الخالدية أو المنسك أو الفيصلية أو الوردتين، أو في خميس مشيط قرب سوق حراج — تواصل بنفس الرقم.",
          ],
        },
        {
          heading: "ما الذي تخبرنا به عند الطلب؟",
          paragraphs: ["كلما كانت التفاصيل أوضح، كانت الخيارات أدق وأسرع."],
          bullets: [
            "طول وعرض المساحة المتاحة",
            "مطبخ أو تخزين عام",
            "لون أو خامة مفضلة",
            "جديد أو مستعمل",
          ],
        },
      ],
      faq: [
        {
          q: "هل توفرون كابينت حسب المقاس في خميس مشيط؟",
          a: "نبحث عن أقرب الخيارات المتاحة لمقاسك من مصادرنا المحلية. اتصل 0576273356 مع المقاسات لنؤكد ما هو متوفر اليوم.",
        },
      ],
      ctaHeading: "اطلب كابينت مطبخ",
      ctaBody:
        "واتساب أو اتصال 0576273356 — أرسل المقاس ونبحث في خميس مشيط وأبها.",
    },
    en: {
      title: "Kitchen cabinets for sale in Khamis Mushait — practical storage",
      seoTitle: "Kitchen Cabinets Khamis Mushait & Abha | Call 0576273356",
      seoDescription:
        "Kitchen and storage cabinets in Khamis Mushait and Abha. Request the right size from Abha Haraj Market via 0576273356 or WhatsApp.",
      keywords:
        "kitchen cabinets Khamis Mushait, cabinets Abha, kitchen storage Asir, Haraj Market cabinets, 0576273356",
      excerpt:
        "Refresh your kitchen with the right cabinets sourced from Khamis Mushait and Abha via Abha Haraj Market.",
      intro: [
        "Good cabinets transform kitchen storage. At Abha Haraj Market we help customers in Khamis Mushait and Abha find kitchen and storage cabinets that fit the space — to buy or to list a unit for sale.",
        "Send approximate measurements (and a photo if you have one) on WhatsApp, or call 0576273356 to start the search.",
      ],
      sections: [
        {
          heading: "Cabinets for homes and projects in Asir",
          paragraphs: [
            "We support homes, shops, and small projects. In Abha neighborhoods such as Al-Khalidiyah, Al-Mansak, Al-Faisaliyah, or Al-Wardatain — or near Haraj Market in Khamis Mushait — use the same number.",
          ],
        },
        {
          heading: "What to share when you request",
          paragraphs: ["Clearer details mean faster, better matches."],
          bullets: [
            "Available length and width",
            "Kitchen vs general storage",
            "Preferred color or material",
            "New or used",
          ],
        },
      ],
      faq: [
        {
          q: "Can you source cabinets to size in Khamis Mushait?",
          a: "We search the closest available matches for your measurements from local sources. Call 0576273356 with sizes so we can confirm today’s options.",
        },
      ],
      ctaHeading: "Request kitchen cabinets",
      ctaBody:
        "WhatsApp or call 0576273356 — send measurements and we search Khamis Mushait and Abha.",
    },
  },
  {
    slug: "refrigerators-for-sale-abha",
    relatedProduct: "fridge",
    publishedAt: "2026-07-04",
    updatedAt: "2026-07-28",
    ar: {
      title: "ثلاجة للبيع في أبها وخميس مشيط — أجهزة تبريد للمنازل والمحلات",
      seoTitle: "ثلاجة للبيع أبها وخميس مشيط | سوق أبها حراج 0576273356",
      seoDescription:
        "ثلاجات وأجهزة تبريد للبيع في أبها وخميس مشيط. اشترِ أو بع عبر سوق أبها حراج — اتصل 0576273356 الآن.",
      keywords:
        "ثلاجة للبيع أبها, ثلاجات خميس مشيط, شراء ثلاجة عسير, ثلاجة مستعملة أبها, سوق حراج, 0576273356",
      excerpt:
        "تحتاج ثلاجة منزلية أو تجارية في أبها؟ تواصل مع سوق أبها حراج للتوفير السريع.",
      intro: [
        "الثلاجة من أساسيات المنزل والمحل. سوق أبها حراج يساعدك في إيجاد ثلاجة للبيع في أبها وخميس مشيط — منزلية أو تجارية — حسب التوفر من الأسواق المحلية.",
        "اتصل على 0576273356 واذكر الحجم (مثل باب واحد أو بابين) والاستخدام، لنرد بالخيارات المتاحة بسرعة.",
      ],
      sections: [
        {
          heading: "ثلاجات للمنازل والمحلات في منطقة عسير",
          paragraphs: [
            "نغطي خميس مشيط وسوق حراج ومدينة أبها. إذا كنت تبحث عن استبدال سريع أو تريد بيع ثلاجتك الحالية، نفس قناة التواصل تكفي لإتمام الصفقة.",
          ],
        },
        {
          heading: "لماذا الطلب عبر الهاتف أسرع؟",
          paragraphs: [
            "المخزون المحلي يتحرك يومياً. الاتصال أو واتساب يتيح لنا تأكيد الحالة والسعر التقريبي فوراً بدل الانتظار. هذا أسلوب عملنا لزيادة فرص إتمام البيع والشراء في نفس اليوم.",
          ],
        },
      ],
      faq: [
        {
          q: "أين أشتري ثلاجة في أبها بسرعة؟",
          a: "تواصل مع سوق أبها حراج على 0576273356. نبحث في مصادر أبها وخميس مشيط ونرد بالخيارات المتوفرة.",
        },
      ],
      ctaHeading: "اطلب ثلاجة الآن",
      ctaBody: "اتصل أو واتساب 0576273356 — حجم الثلاجة والاستخدام كافيان للبدء.",
    },
    en: {
      title: "Refrigerators for sale in Abha & Khamis Mushait — home & shop cooling",
      seoTitle: "Fridge for Sale Abha & Khamis Mushait | Call 0576273356",
      seoDescription:
        "Refrigerators and cooling units for sale in Abha and Khamis Mushait. Buy or sell via Abha Haraj Market — call 0576273356 now.",
      keywords:
        "fridge for sale Abha, refrigerators Khamis Mushait, buy fridge Asir, used fridge Abha, Haraj Market, 0576273356",
      excerpt:
        "Need a home or commercial fridge in Abha? Contact Abha Haraj Market for fast sourcing.",
      intro: [
        "A fridge is essential for homes and shops. Abha Haraj Market helps you find a refrigerator for sale in Abha and Khamis Mushait — residential or commercial — based on local market availability.",
        "Call 0576273356 with size (single or double door) and use case, and we reply with available options quickly.",
      ],
      sections: [
        {
          heading: "Fridges for homes and shops across Asir",
          paragraphs: [
            "We cover Khamis Mushait, Haraj Market, and Abha City. Replacing a unit fast or selling your current fridge? The same contact channel closes the deal.",
          ],
        },
        {
          heading: "Why phone requests are faster",
          paragraphs: [
            "Local stock moves daily. A call or WhatsApp lets us confirm condition and approximate price immediately. That is how we help more buy/sell deals finish the same day.",
          ],
        },
      ],
      faq: [
        {
          q: "Where can I buy a fridge in Abha quickly?",
          a: "Contact Abha Haraj Market on 0576273356. We search Abha and Khamis Mushait sources and reply with available options.",
        },
      ],
      ctaHeading: "Request a fridge now",
      ctaBody: "Call or WhatsApp 0576273356 — size and use case are enough to start.",
    },
  },
  {
    slug: "shop-showcases-khamis-mushait",
    relatedProduct: "showcases",
    publishedAt: "2026-07-05",
    updatedAt: "2026-07-28",
    ar: {
      title: "شوكيس وواجهات عرض للمحلات في خميس مشيط وأبها",
      seoTitle: "شوكيس للمحلات خميس مشيط وأبها | سوق أبها حراج 0576273356",
      seoDescription:
        "شوكيس وواجهات عرض للمحلات والمعارض في خميس مشيط وأبها. اطلب من سوق أبها حراج عبر 0576273356 أو واتساب.",
      keywords:
        "شوكيس خميس مشيط, واجهات عرض أبها, شوكيس محلات عسير, شراء شوكيس سوق حراج, 0576273356",
      excerpt:
        "جهّز محلك بشوكيس عرض مناسب من مصادر خميس مشيط وأبها عبر سوق أبها حراج.",
      intro: [
        "واجهة العرض الجيدة تزيد مبيعات المحل. سوق أبها حراج يوفّر شوكيس وواجهات عرض للمحلات والمعارض في خميس مشيط وأبها بتشطيبات عملية حسب التوفر.",
        "إذا كنت تفتح محلاً جديداً أو تجدّد معرضاً، اتصل على 0576273356 واذكر أبعاد المساحة ونوع المنتجات المعروضة.",
      ],
      sections: [
        {
          heading: "لمن يناسب الشوكيس من سوق حراج؟",
          paragraphs: [
            "محلات التجزئة، المعارض، والصيدليات والمتاجر الصغيرة التي تحتاج عرضاً واضحاً للمنتجات. نوفر خيارات متنوعة ونساعدك أيضاً إذا أردت بيع شوكيس مستعمل.",
          ],
        },
        {
          heading: "خطوات الطلب التجاري",
          paragraphs: [],
          bullets: [
            "صف نشاط المحل والمنتجات",
            "أرسل مقاس الواجهة المطلوبة",
            "نبحث في أسواق خميس مشيط وأبها",
            "نتفق ونسهّل إتمام الصفقة",
          ],
        },
      ],
      faq: [
        {
          q: "هل توفرون شوكيس للمحلات في خميس مشيط؟",
          a: "نعم. تواصل مع سوق أبها حراج على 0576273356 أو واتساب وأخبرنا بمقاس المحل لنبحث عن واجهة العرض المناسبة.",
        },
      ],
      ctaHeading: "اطلب شوكيس لمحلك",
      ctaBody: "اتصل 0576273356 — جهّز محلك بواجهة عرض من مصادر عسير المحلية.",
    },
    en: {
      title: "Shop showcases & display units in Khamis Mushait and Abha",
      seoTitle: "Shop Showcases Khamis Mushait & Abha | Call 0576273356",
      seoDescription:
        "Retail showcases and display cabinets for shops in Khamis Mushait and Abha. Request from Abha Haraj Market via 0576273356 or WhatsApp.",
      keywords:
        "showcases Khamis Mushait, display cabinets Abha, shop showcase Asir, Haraj Market showcase, 0576273356",
      excerpt:
        "Equip your shop with the right showcase sourced from Khamis Mushait and Abha via Abha Haraj Market.",
      intro: [
        "A strong display increases retail sales. Abha Haraj Market sources showcases and display units for shops and showrooms in Khamis Mushait and Abha with practical finishes based on availability.",
        "Opening a new shop or refreshing a showroom? Call 0576273356 with space dimensions and the products you display.",
      ],
      sections: [
        {
          heading: "Who are these showcases for?",
          paragraphs: [
            "Retail stores, showrooms, pharmacies, and small shops that need clear product presentation. We also help if you want to sell a used showcase.",
          ],
        },
        {
          heading: "Commercial request steps",
          paragraphs: [],
          bullets: [
            "Describe your shop and products",
            "Send the display size you need",
            "We search Khamis Mushait and Abha markets",
            "We align details and help close the deal",
          ],
        },
      ],
      faq: [
        {
          q: "Do you supply showcases for shops in Khamis Mushait?",
          a: "Yes. Contact Abha Haraj Market on 0576273356 or WhatsApp with your shop size and we search for a matching display unit.",
        },
      ],
      ctaHeading: "Request a shop showcase",
      ctaBody:
        "Call 0576273356 — equip your store with a display sourced locally in Asir.",
    },
  },
  {
    slug: "aluminum-furniture-abha-asir",
    relatedProduct: "aluminum",
    publishedAt: "2026-07-06",
    updatedAt: "2026-07-28",
    ar: {
      title: "أثاث ألومنيوم في أبها وعسير — متين وعملي للمنزل والخارج",
      seoTitle: "أثاث ألومنيوم أبها وعسير | سوق أبها حراج 0576273356",
      seoDescription:
        "أثاث ألومنيوم للبيع في أبها وخميس مشيط وعسير. اطلب قطعاً عملية ومتينة من سوق أبها حراج عبر 0576273356.",
      keywords:
        "أثاث ألومنيوم أبها, ألومنيوم خميس مشيط, أثاث خارجي عسير, شراء ألومنيوم سوق حراج, 0576273356",
      excerpt:
        "اختر أثاث ألومنيوم عملي للمنازل والمجالس الخارجية في أبها وعسير عبر سوق أبها حراج.",
      intro: [
        "أثاث الألومنيوم خيار ذكي للمناخ والاستخدام اليومي في منطقة عسير. سوق أبها حراج يساعد في توفير قطع ألومنيوم عملية للاستخدام الداخلي والخارجي من مصادر خميس مشيط وأبها.",
        "للطلب: 0576273356 أو واتساب — اذكر نوع القطعة (مجلس، طاولة، كرسي، أو إكسسوار) والموقع.",
      ],
      sections: [
        {
          heading: "لماذا الألومنيوم مناسب لأبها وخميس مشيط؟",
          paragraphs: [
            "خفيف، متين، وسهل التنظيف مقارنة ببعض الخامات الأخرى. مناسب للمجالس الخارجية والاستراحات والاستخدام التجاري الخفيف حسب التوفر.",
          ],
        },
        {
          heading: "شراء وبيع أثاث ألومنيوم محلياً",
          paragraphs: [
            "يمكنك الشراء أو عرض قطع لديك للبيع. نسهّل الربط بين الطرفين في خميس مشيط وأبها والأحياء المجاورة.",
          ],
        },
      ],
      faq: [
        {
          q: "هل يتوفر أثاث ألومنيوم في سوق حراج؟",
          a: "نبحث يومياً حسب الطلب. اتصل على 0576273356 مع نوع القطعة المطلوبة لنؤكد التوفر في خميس مشيط وأبها.",
        },
      ],
      ctaHeading: "اطلب أثاث ألومنيوم",
      ctaBody: "واتساب أو اتصال 0576273356 — قطع عملية لمنازل ومشاريع عسير.",
    },
    en: {
      title: "Aluminum furniture in Abha & Asir — durable for indoor and outdoor use",
      seoTitle: "Aluminum Furniture Abha & Asir | Abha Haraj Market 0576273356",
      seoDescription:
        "Aluminum furniture for sale in Abha, Khamis Mushait, and Asir. Request durable pieces from Abha Haraj Market via 0576273356.",
      keywords:
        "aluminum furniture Abha, aluminum Khamis Mushait, outdoor furniture Asir, Haraj Market aluminum, 0576273356",
      excerpt:
        "Choose practical aluminum furniture for homes and outdoor majlis spaces in Abha and Asir via Abha Haraj Market.",
      intro: [
        "Aluminum furniture is a smart choice for daily use in the Asir region. Abha Haraj Market helps source practical indoor and outdoor aluminum pieces from Khamis Mushait and Abha markets.",
        "To order: call 0576273356 or WhatsApp — share the piece type (majlis, table, chair, or fittings) and your location.",
      ],
      sections: [
        {
          heading: "Why aluminum fits Abha and Khamis Mushait",
          paragraphs: [
            "It is light, durable, and easy to clean compared with some other materials. Suitable for outdoor seating, rest houses, and light commercial use depending on availability.",
          ],
        },
        {
          heading: "Buy and sell aluminum furniture locally",
          paragraphs: [
            "You can buy or list pieces you already own. We help connect both sides across Khamis Mushait, Abha, and nearby neighborhoods.",
          ],
        },
      ],
      faq: [
        {
          q: "Is aluminum furniture available at Haraj Market?",
          a: "We search daily based on demand. Call 0576273356 with the piece you need and we confirm availability in Khamis Mushait and Abha.",
        },
      ],
      ctaHeading: "Request aluminum furniture",
      ctaBody:
        "WhatsApp or call 0576273356 — practical pieces for Asir homes and projects.",
    },
  },
  {
    slug: "sell-used-furniture-khamis-mushait",
    publishedAt: "2026-07-07",
    updatedAt: "2026-07-28",
    ar: {
      title: "بيع أثاث مستعمل في خميس مشيط وأبها — اعرض منتجك عبر سوق حراج",
      seoTitle: "بيع أثاث مستعمل خميس مشيط وأبها | سوق أبها حراج 0576273356",
      seoDescription:
        "تريد بيع أثاث أو أجهزة مستعملة في خميس مشيط أو أبها؟ اعرضها على سوق أبها حراج عبر 0576273356 أو واتساب وصل للمشترين بسرعة.",
      keywords:
        "بيع أثاث مستعمل خميس مشيط, بيع مكيف أبها, بيع ألماري عسير, سوق حراج بيع, 0576273356",
      excerpt:
        "لديك ألماري أو مكيف أو ثلاجة للبيع؟ سوق أبها حراج يساعدك على الوصول للمشترين في عسير.",
      intro: [
        "ليس الشراء فقط — سوق أبها حراج يدعم البيع أيضاً. إذا أردت بيع أثاث مستعمل أو أجهزة منزلية في خميس مشيط أو أبها، اعرض منتجك عبر الهاتف أو واتساب ونساعدك في الوصول للمشترين المناسبين.",
        "أرسل وصفاً قصيراً وصورة إن أمكن على واتساب، أو اتصل على 0576273356 الآن.",
      ],
      sections: [
        {
          heading: "ما المنتجات التي يمكن عرضها للبيع؟",
          paragraphs: [
            "نركز على فئاتنا الأساسية التي يبحث عنها المشترون يومياً في المنطقة.",
          ],
          bullets: [
            "ألماري وخزائن",
            "شوكيس وواجهات عرض",
            "كابينت",
            "مكيفات وثلاجات",
            "مستلزمات مطبخ وأثاث ألومنيوم",
          ],
        },
        {
          heading: "كيف تتم عملية البيع؟",
          paragraphs: [
            "تشاركنا التفاصيل، نفهم حالة المنتج والسعر المتوقع، ثم نساعد في ربطك بمن يبحث عن نفس الفئة في خميس مشيط وأبها. هدفنا إتمام صفقة واضحة بدون تعقيد.",
          ],
        },
      ],
      faq: [
        {
          q: "هل سوق أبها حراج يشتري أو يساعد في البيع فقط؟",
          a: "نسهّل البيع والشراء عبر ربط المشترين والبائعين محلياً. تواصل على 0576273356 لعرض منتجك أو للبحث عن مشتري.",
        },
        {
          q: "ماذا أرسل عند عرض منتج للبيع؟",
          a: "اسم المنتج، الحالة، المقاس إن وجد، السعر المتوقع، وموقعك في خميس مشيط أو أبها — مع صورة إن توفرت عبر واتساب.",
        },
      ],
      ctaHeading: "اعرض منتجك للبيع الآن",
      ctaBody:
        "اتصل 0576273356 أو واتساب — وصّل أثاثك أو جهازك لمشترين في خميس مشيط وأبها.",
    },
    en: {
      title: "Sell used furniture in Khamis Mushait & Abha — list via Haraj Market",
      seoTitle: "Sell Used Furniture Khamis Mushait & Abha | Call 0576273356",
      seoDescription:
        "Want to sell used furniture or appliances in Khamis Mushait or Abha? List with Abha Haraj Market via 0576273356 or WhatsApp and reach buyers faster.",
      keywords:
        "sell used furniture Khamis Mushait, sell AC Abha, sell wardrobe Asir, Haraj Market sell, 0576273356",
      excerpt:
        "Have a wardrobe, AC, or fridge to sell? Abha Haraj Market helps you reach buyers across Asir.",
      intro: [
        "Buying is only half the story — Abha Haraj Market also supports selling. If you want to sell used furniture or home appliances in Khamis Mushait or Abha, list your item by phone or WhatsApp and we help reach suitable buyers.",
        "Send a short description and a photo if possible on WhatsApp, or call 0576273356 now.",
      ],
      sections: [
        {
          heading: "What can you list for sale?",
          paragraphs: [
            "We focus on the core categories buyers search for daily in the region.",
          ],
          bullets: [
            "Wardrobes and closets",
            "Showcases and displays",
            "Cabinets",
            "Air conditioners and refrigerators",
            "Kitchen essentials and aluminum furniture",
          ],
        },
        {
          heading: "How selling works",
          paragraphs: [
            "You share details, we understand condition and expected price, then we help connect you with people searching the same category in Khamis Mushait and Abha. The goal is a clear deal without hassle.",
          ],
        },
      ],
      faq: [
        {
          q: "Does Abha Haraj Market buy items or only help sell?",
          a: "We facilitate buying and selling by connecting local buyers and sellers. Call 0576273356 to list your product or find a buyer.",
        },
        {
          q: "What should I send when listing an item?",
          a: "Product name, condition, size if relevant, expected price, and your location in Khamis Mushait or Abha — plus a photo on WhatsApp when possible.",
        },
      ],
      ctaHeading: "List your item for sale now",
      ctaBody:
        "Call 0576273356 or WhatsApp — connect your furniture or appliance with buyers in Khamis Mushait and Abha.",
    },
  },
  {
    slug: "haraj-market-khamis-mushait-guide",
    publishedAt: "2026-07-08",
    updatedAt: "2026-07-28",
    ar: {
      title: "دليل سوق حراج خميس مشيط — سوق أبها حراج للأثاث والأجهزة",
      seoTitle: "سوق حراج خميس مشيط | سوق أبها حراج دليل الشراء 0576273356",
      seoDescription:
        "تعرّف على سوق حراج في خميس مشيط وكيف يطلب العملاء أثاثاً وأجهزة من سوق أبها حراج. اتصل 0576273356 للشراء أو البيع.",
      keywords:
        "سوق حراج خميس مشيط, سوق أبها حراج, دليل سوق حراج, أثاث خميس مشيط, 0576273356",
      excerpt:
        "أين سوق حراج وماذا يوفر سوق أبها حراج للمشترين والبائعين في عسير؟",
      intro: [
        "سوق حراج في خميس مشيط من أبرز نقاط التوريد المحلية في منطقة عسير. سوق أبها حراج يعمل من هذا السياق ليساعدك على شراء وبيع الأثاث والأجهزة المنزلية بتواصل مباشر وسريع.",
        "رقمنا الرسمي: 0576273356 والدولي +966576273356. واتساب متاح لنفس الرقم.",
      ],
      sections: [
        {
          heading: "ماذا تجد عبر سوق أبها حراج؟",
          paragraphs: [
            "سبع فئات رئيسية يبحث عنها العملاء في خميس مشيط وأبها يومياً: ألماري، شوكيس، كابينت، مكيفات، ثلاجات، مستلزمات مطبخ، وأثاث ألومنيوم.",
          ],
        },
        {
          heading: "لمن هذا السوق؟",
          paragraphs: [
            "للمشترين الذين يريدون خياراً محلياً سريعاً، وللبائعين الذين يريدون عرض منتجاتهم دون تعقيد. نغطي أيضاً مدينة أبها وأحياءها ضمن شبكة التوريد المحلية.",
          ],
        },
        {
          heading: "أفضل وقت للتواصل",
          paragraphs: [
            "نرد عادة يومياً من 9 صباحاً حتى 10 مساءً بتوقيت السعودية. للطلبات العاجلة فضّل الاتصال المباشر ثم واتساب للمتابعة بالصور والمقاسات.",
          ],
        },
      ],
      faq: [
        {
          q: "أين يقع سوق أبها حراج؟",
          a: "في سوق حراج بمدينة خميس مشيط، منطقة عسير، المملكة العربية السعودية. نخدم أيضاً أبها والمناطق المجاورة. اتصل 0576273356.",
        },
        {
          q: "ما رقم سوق أبها حراج؟",
          a: "0576273356 داخل السعودية، و+966576273356 دولياً. واتساب: https://wa.me/966576273356",
        },
      ],
      ctaHeading: "تواصل مع سوق حراج الآن",
      ctaBody:
        "للشراء أو البيع في خميس مشيط وأبها — اتصل 0576273356 أو أرسل واتساب.",
    },
    en: {
      title: "Haraj Market Khamis Mushait guide — Abha Haraj Market for furniture",
      seoTitle: "Haraj Market Khamis Mushait | Abha Haraj Market Guide 0576273356",
      seoDescription:
        "Learn about Haraj Market in Khamis Mushait and how customers buy furniture and appliances from Abha Haraj Market. Call 0576273356 to buy or sell.",
      keywords:
        "Haraj Market Khamis Mushait, Abha Haraj Market, Haraj Market guide, furniture Khamis Mushait, 0576273356",
      excerpt:
        "Where is Haraj Market and what does Abha Haraj Market offer buyers and sellers in Asir?",
      intro: [
        "Haraj Market in Khamis Mushait is a key local sourcing point in the Asir region. Abha Haraj Market works from this context to help you buy and sell furniture and home appliances with direct, fast contact.",
        "Official number: 0576273356 (international +966576273356). WhatsApp is available on the same number.",
      ],
      sections: [
        {
          heading: "What can you get through Abha Haraj Market?",
          paragraphs: [
            "Seven core categories customers search daily in Khamis Mushait and Abha: wardrobes, showcases, cabinets, ACs, fridges, kitchen essentials, and aluminum furniture.",
          ],
        },
        {
          heading: "Who is this market for?",
          paragraphs: [
            "Buyers who want a fast local option, and sellers who want to list products without friction. We also cover Abha City and its neighborhoods within our local sourcing network.",
          ],
        },
        {
          heading: "Best time to contact us",
          paragraphs: [
            "We typically reply daily from 9 AM to 10 PM Arabia Standard Time. For urgent requests, call first, then follow up on WhatsApp with photos and measurements.",
          ],
        },
      ],
      faq: [
        {
          q: "Where is Abha Haraj Market located?",
          a: "At Haraj Market in Khamis Mushait, Asir Region, Saudi Arabia. We also serve Abha and nearby areas. Call 0576273356.",
        },
        {
          q: "What is the Abha Haraj Market phone number?",
          a: "0576273356 inside Saudi Arabia, and +966576273356 internationally. WhatsApp: https://wa.me/966576273356",
        },
      ],
      ctaHeading: "Contact Haraj Market now",
      ctaBody:
        "To buy or sell in Khamis Mushait and Abha — call 0576273356 or send WhatsApp.",
    },
  },
  {
    slug: "furniture-sourcing-abha-neighborhoods",
    publishedAt: "2026-07-09",
    updatedAt: "2026-07-28",
    ar: {
      title: "توريد أثاث وأجهزة من أحياء أبها إلى خميس مشيط",
      seoTitle: "توريد أثاث أحياء أبها | سوق أبها حراج خميس مشيط 0576273356",
      seoDescription:
        "نبحث ونجمع الأثاث والأجهزة من أحياء أبها مثل الضباب والربوة والمروج وشمسان ونوفرها عبر سوق أبها حراج في خميس مشيط. اتصل 0576273356.",
      keywords:
        "توريد أثاث أبها, أحياء أبها أثاث, الضباب الربوة المروج, سوق أبها حراج, خميس مشيط, 0576273356",
      excerpt:
        "تغطية محلية واسعة: نجمع المنتجات من أحياء أبها ونسهّل الطلب من خميس مشيط.",
      intro: [
        "قوة سوق أبها حراج في التغطية المحلية. نبحث عن الأثاث والأجهزة ومستلزمات المنزل من أحياء أبها المختلفة وكذلك من خميس مشيط وسوق حراج، لنوفّر لك خيارات أكثر من مصدر واحد.",
        "من الأحياء التي نغطيها: الضباب، الربوة، المروج، شمسان، البديع، العزيزية، السد، النسيم، الخالدية، المنسك، الفيصلية، الوردتين وغيرها.",
      ],
      sections: [
        {
          heading: "كيف يعمل التوريد المحلي؟",
          paragraphs: [
            "تخبرنا بما تحتاجه، نبحث في شبكتنا المحلية عبر أبها وخميس مشيط، ثم نعرض عليك الخيارات المتاحة لإتمام الشراء أو البيع بسرعة.",
          ],
        },
        {
          heading: "لمن تناسب هذه الخدمة؟",
          paragraphs: [
            "للعائلات التي تنتقل بين أبها وخميس مشيط، وللمحلات التي تحتاج تجهيزاً سريعاً، ولمن يريد بيع قطع من حيّه دون عناء البحث عن مشتري.",
          ],
        },
      ],
      faq: [
        {
          q: "هل تغطون كل أحياء أبها؟",
          a: "نغطي نطاقاً واسعاً من أحياء أبها بالإضافة إلى خميس مشيط وسوق حراج. للتأكيد حسب موقعك ومنتجك اتصل 0576273356.",
        },
      ],
      ctaHeading: "اطلب توريداً من أبها الآن",
      ctaBody:
        "اتصل 0576273356 — أخبرنا بالحي والمنتج ونبدأ البحث المحلي فوراً.",
    },
    en: {
      title: "Furniture & appliance sourcing from Abha neighborhoods to Khamis Mushait",
      seoTitle: "Abha Neighborhood Furniture Sourcing | Call 0576273356",
      seoDescription:
        "We search and collect furniture and appliances from Abha neighborhoods such as Al-Dabab, Al-Rabwah, Al-Muruj, and Shamsan via Abha Haraj Market in Khamis Mushait. Call 0576273356.",
      keywords:
        "furniture sourcing Abha, Abha neighborhoods furniture, Al-Dabab Al-Rabwah Al-Muruj, Abha Haraj Market, Khamis Mushait, 0576273356",
      excerpt:
        "Wide local coverage: we collect products across Abha neighborhoods and make ordering easy from Khamis Mushait.",
      intro: [
        "Abha Haraj Market’s strength is local coverage. We search for furniture, appliances, and home essentials across Abha neighborhoods as well as Khamis Mushait and Haraj Market — so you get more options from one trusted channel.",
        "Neighborhoods we cover include Al-Dabab, Al-Rabwah, Al-Muruj, Shamsan, Al-Badee, Al-Aziziyah, Al-Sadd, Al-Naseem, Al-Khalidiyah, Al-Mansak, Al-Faisaliyah, Al-Wardatain, and more.",
      ],
      sections: [
        {
          heading: "How local sourcing works",
          paragraphs: [
            "You tell us what you need, we search our local network across Abha and Khamis Mushait, then we share available options so you can buy or sell quickly.",
          ],
        },
        {
          heading: "Who is this service for?",
          paragraphs: [
            "Families moving between Abha and Khamis Mushait, shops that need fast fit-out, and anyone who wants to sell items from their neighborhood without hunting for a buyer alone.",
          ],
        },
      ],
      faq: [
        {
          q: "Do you cover all Abha neighborhoods?",
          a: "We cover a wide range of Abha neighborhoods plus Khamis Mushait and Haraj Market. Call 0576273356 to confirm for your location and product.",
        },
      ],
      ctaHeading: "Request Abha sourcing now",
      ctaBody:
        "Call 0576273356 — share your neighborhood and product and we start the local search.",
    },
  },
  {
    slug: "how-to-buy-from-abha-haraj-market",
    relatedProduct: "kitchen",
    publishedAt: "2026-07-10",
    updatedAt: "2026-07-28",
    ar: {
      title: "كيف تشتري من سوق أبها حراج؟ خطوات بسيطة للطلب في خميس مشيط",
      seoTitle: "كيف تشتري من سوق أبها حراج | خطوات الطلب 0576273356",
      seoDescription:
        "تعلّم كيف تطلب أثاثاً أو أجهزة من سوق أبها حراج في خميس مشيط بثلاث خطوات: اتصال، تفاصيل، إتمام الصفقة. اتصل 0576273356 الآن.",
      keywords:
        "كيف تشتري سوق أبها حراج, طلب واتساب خميس مشيط, شراء أثاث عسير, 0576273356",
      excerpt:
        "دليل تحويل سريع: من أول اتصال حتى إتمام شراء الأثاث أو الأجهزة في خميس مشيط وأبها.",
      intro: [
        "أسهل طريقة للشراء من سوق أبها حراج هي التواصل المباشر. لا حاجة لتعقيدات — اتصل أو واتساب، صف طلبك، ونحن نبحث من أسواق خميس مشيط وأبها حتى تتم الصفقة.",
        "هذا الدليل يختصر لك الخطوات حتى تطلب اليوم وتحصل على رد سريع على 0576273356.",
      ],
      sections: [
        {
          heading: "الخطوة 1: تواصل فوراً",
          paragraphs: [
            "اتصل على 0576273356 أو افتح واتساب لنفس الرقم. اذكر إن كنت تشتري أو تبيع، واسم المنتج.",
          ],
        },
        {
          heading: "الخطوة 2: أرسل التفاصيل المهمة",
          paragraphs: [
            "المقاس، الحالة، الميزانية التقريبية، وموقعك (خميس مشيط أو حي في أبها). صورة مرجعية تساعد كثيراً.",
          ],
        },
        {
          heading: "الخطوة 3: اختر وأتم الصفقة",
          paragraphs: [
            "نعرض عليك الخيارات المتاحة ونتفق على التفاصيل. هدفنا إتمام واضح وسريع — سواء لألماري أو مكيف أو ثلاجة أو كابينت أو شوكيس أو ألومنيوم أو مستلزمات مطبخ.",
          ],
        },
      ],
      faq: [
        {
          q: "هل يمكن الطلب عبر واتساب فقط؟",
          a: "نعم. واتساب مناسب للصور والمقاسات. للرد الأسرع يمكنك الاتصال أولاً على 0576273356 ثم المتابعة على واتساب.",
        },
        {
          q: "كم يستغرق الرد؟",
          a: "نرد عادة خلال ساعات العمل اليومية من 9 صباحاً إلى 10 مساءً. الطلبات العاجلة يُفضّل فيها الاتصال المباشر.",
        },
      ],
      ctaHeading: "ابدأ طلبك الآن",
      ctaBody:
        "ثلاث خطوات تفصلك عن المنتج — اتصل 0576273356 أو واتساب من خميس مشيط وأبها.",
    },
    en: {
      title: "How to buy from Abha Haraj Market — simple order steps in Khamis Mushait",
      seoTitle: "How to Buy from Abha Haraj Market | Order Steps 0576273356",
      seoDescription:
        "Learn how to order furniture or appliances from Abha Haraj Market in Khamis Mushait in three steps: call, details, close the deal. Call 0576273356 now.",
      keywords:
        "how to buy Abha Haraj Market, WhatsApp order Khamis Mushait, buy furniture Asir, 0576273356",
      excerpt:
        "A fast conversion guide: from first contact to buying furniture or appliances in Khamis Mushait and Abha.",
      intro: [
        "The easiest way to buy from Abha Haraj Market is direct contact. No friction — call or WhatsApp, describe your request, and we search Khamis Mushait and Abha markets until the deal is done.",
        "This guide shortens the path so you can request today and get a fast reply on 0576273356.",
      ],
      sections: [
        {
          heading: "Step 1: Contact immediately",
          paragraphs: [
            "Call 0576273356 or open WhatsApp on the same number. Say whether you are buying or selling, and name the product.",
          ],
        },
        {
          heading: "Step 2: Share the key details",
          paragraphs: [
            "Size, condition, approximate budget, and your location (Khamis Mushait or an Abha neighborhood). A reference photo helps a lot.",
          ],
        },
        {
          heading: "Step 3: Choose and close",
          paragraphs: [
            "We share available options and align on details. The goal is a clear, fast close — whether wardrobe, AC, fridge, cabinet, showcase, aluminum, or kitchen essentials.",
          ],
        },
      ],
      faq: [
        {
          q: "Can I order on WhatsApp only?",
          a: "Yes. WhatsApp is ideal for photos and measurements. For the fastest reply, call 0576273356 first, then follow up on WhatsApp.",
        },
        {
          q: "How long until you reply?",
          a: "We typically reply during daily hours from 9 AM to 10 PM. For urgent requests, prefer a direct call.",
        },
      ],
      ctaHeading: "Start your request now",
      ctaBody:
        "Three steps from the product — call 0576273356 or WhatsApp from Khamis Mushait and Abha.",
    },
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getBlogSlugs(): string[] {
  return BLOG_POSTS.map((post) => post.slug);
}

export function getBlogContent(post: BlogPost, locale: Locale): BlogLocaleContent {
  return locale === "ar" ? post.ar : post.en;
}

export function getLatestPosts(limit = 3): BlogPost[] {
  return [...BLOG_POSTS]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit);
}

export function getPostsByProduct(
  productId: ProductId,
  limit = 3,
  excludeSlug?: string,
): BlogPost[] {
  return BLOG_POSTS.filter(
    (post) =>
      post.relatedProduct === productId &&
      (!excludeSlug || post.slug !== excludeSlug),
  ).slice(0, limit);
}

/** Prefer same-product posts, then fill with latest others. */
export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = getBlogPost(slug);
  if (!current) return getLatestPosts(limit);

  const sameProduct = current.relatedProduct
    ? getPostsByProduct(current.relatedProduct, limit, slug)
    : [];

  if (sameProduct.length >= limit) return sameProduct.slice(0, limit);

  const extras = BLOG_POSTS.filter(
    (post) =>
      post.slug !== slug && !sameProduct.some((item) => item.slug === post.slug),
  );

  return [...sameProduct, ...extras].slice(0, limit);
}

export function getBlogPlainText(content: BlogLocaleContent): string {
  const parts = [
    content.title,
    content.excerpt,
    ...content.intro,
    ...content.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets ?? []),
    ]),
    ...content.faq.flatMap((item) => [item.q, item.a]),
    content.ctaHeading,
    content.ctaBody,
  ];
  return parts.join(" ");
}

export function estimateWordCount(content: BlogLocaleContent): number {
  const text = getBlogPlainText(content).trim();
  if (!text) return 0;
  // Arabic often has fewer spaces; count space-separated tokens + CJK/Arabic runs
  const tokens = text.split(/\s+/).filter(Boolean);
  return Math.max(tokens.length, Math.round(text.length / 5));
}

export function keywordTags(keywords: string, limit = 8): string[] {
  return keywords
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
    .slice(0, limit);
}
