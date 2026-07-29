/** Abha (أبها) city neighborhoods + nearby service hubs for local SEO. */
export type LocationPlace = {
  ar: string;
  en: string;
};

/** Primary cities / markets we source from */
export const SERVICE_HUBS: LocationPlace[] = [
  { ar: "أبها", en: "Abha" },
  { ar: "خميس مشيط", en: "Khamis Mushait" },
  { ar: "سوق حراج", en: "Haraj Market" },
  { ar: "عسير", en: "Asir" },
];

/** Well-known Abha city neighborhoods (أحياء أبها) */
export const ABHA_NEIGHBORHOODS: LocationPlace[] = [
  { ar: "الضباب", en: "Al-Dabab" },
  { ar: "الربوة", en: "Al-Rabwah" },
  { ar: "المروج", en: "Al-Muruj" },
  { ar: "شمسان", en: "Shamsan" },
  { ar: "البديع", en: "Al-Badee" },
  { ar: "القريقر", en: "Al-Quraiqir" },
  { ar: "العرين", en: "Al-Areen" },
  { ar: "الخالدية", en: "Al-Khalidiyah" },
  { ar: "العزيزية", en: "Al-Aziziyah" },
  { ar: "الهضبة", en: "Al-Hadabah" },
  { ar: "الوردتين", en: "Al-Wardatain" },
  { ar: "القابل", en: "Al-Qabil" },
  { ar: "الخشع", en: "Al-Khasha" },
  { ar: "السروات", en: "Al-Sarawat" },
  { ar: "المنسك", en: "Al-Mansak" },
  { ar: "النسيم", en: "Al-Naseem" },
  { ar: "الموظفين", en: "Al-Muwazzafin" },
  { ar: "المطار", en: "Al-Matar" },
  { ar: "الأمير سلطان", en: "Prince Sultan" },
  { ar: "السد", en: "Al-Sadd" },
  { ar: "الشرف", en: "Al-Sharaf" },
  { ar: "المنهل", en: "Al-Manhal" },
  { ar: "الأندلس", en: "Al-Andalus" },
  { ar: "النصب", en: "Al-Nasb" },
  { ar: "النزهة", en: "Al-Nuzha" },
  { ar: "الشفاء", en: "Al-Shifa" },
  { ar: "المفتاحة", en: "Al-Muftahah" },
  { ar: "الفيصلية", en: "Al-Faisaliyah" },
  { ar: "القرى", en: "Al-Qura" },
  { ar: "الوصايف", en: "Al-Wasaif" },
  { ar: "السلام", en: "Al-Salam" },
  { ar: "البحيرة", en: "Al-Bahira" },
  { ar: "التعاون", en: "Al-Taawun" },
  { ar: "الوادي", en: "Al-Wadi" },
  { ar: "الزهور", en: "Al-Zuhur" },
  { ar: "الروضة", en: "Al-Rawdah" },
  { ar: "الروابي", en: "Al-Rawabi" },
  { ar: "العقيق", en: "Al-Aqiq" },
  { ar: "الصفا", en: "Al-Safa" },
  { ar: "الصناعية", en: "Al-Sinaeiyah" },
  { ar: "المصيف", en: "Al-Masyaf" },
  { ar: "الشرفية", en: "Al-Sharafiyah" },
  { ar: "البسطة", en: "Al-Basta" },
];

export const ALL_SERVICE_PLACES: LocationPlace[] = [
  ...SERVICE_HUBS,
  ...ABHA_NEIGHBORHOODS,
];
