// All site content lives here. Rule: no invented farm data, figures or citations.
// Every claim-bearing item carries a verification status and its sources.

export type Status = "verified" | "pending" | "unverified" | "planned" | "historical" | "company" | "estimate" | "analysis" | "unavailable";

export const statusLabel: Record<Status, string> = {
  verified: "تأییدشده با منبع معتبر",
  historical: "گزارش تاریخی",
  company: "اعلام‌شده توسط شرکت",
  estimate: "برآورد",
  analysis: "تحلیل آبزی‌نگر",
  unavailable: "داده عمومی در دسترس نیست",
  pending: "در انتظار راستی‌آزمایی",
  unverified: "تأییدنشده",
  planned: "پروژهٔ برنامه‌ریزی‌شده",
};

export const statusHelp: Record<Status, string> = {
  verified: "منبع قابل بررسی و متناسب با ادعا موجود است؛ دامنه و دورهٔ داده را بررسی کنید.",
  historical: "اطلاعات مربوط به یک دورهٔ گذشته است و وضعیت قطعی فعلی را نشان نمی‌دهد.",
  company: "ادعای رسمی شرکت؛ مستقلاً تأیید نشده و اعتبار فعلی نیازمند بررسی است.",
  estimate: "مقدار تخمینی؛ روش و داده‌های ورودی باید ذکر شود.",
  analysis: "تفسیر تحریریه بر پایهٔ داده‌های موجود، نه دادهٔ خام قطعی.",
  unavailable: "داده عمومی معتبر در منابع بررسی‌شده یافت نشده؛ مقدار صفر جایگزین دادهٔ ناموجود نیست.",
  pending: "محتوا نوشته شده ولی هنوز با منابع اولیه تطبیق داده نشده است.",
  unverified: "هیچ منبع مستقلی برای این محتوا ثبت نشده است. به آن استناد نکنید.",
  planned: "این مورد هنوز اجرا نشده و تنها یک طرح پژوهشی است.",
};

export type Source = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  note: string;
};

// Real, public reference pages. Only their existence is asserted — no figures
// have been extracted from them into this site.
export const sources: Source[] = [
  {
    id: "fao-sofia",
    title: "The State of World Fisheries and Aquaculture (SOFIA)",
    publisher: "FAO — سازمان خواربار و کشاورزی ملل متحد",
    url: "https://www.fao.org/publications/home/fao-flagship-publications/the-state-of-world-fisheries-and-aquaculture",
    note: "مرجع عمومی آمار جهانی. هیچ عددی از آن در این سایت نقل نشده است.",
  },
  {
    id: "fao-vannamei",
    title: "Cultured Aquatic Species Information Programme — Penaeus vannamei",
    publisher: "FAO Fisheries & Aquaculture",
    url: "https://www.fao.org/fishery/en/culturedspecies/penaeus_vannamei",
    note: "برگهٔ اطلاعات گونه؛ برای تعاریف عمومی زیست‌شناختی.",
  },
  {
    id: "woah-aquatic",
    title: "Manual of Diagnostic Tests for Aquatic Animals",
    publisher: "WOAH — سازمان جهانی بهداشت حیوانات",
    url: "https://www.woah.org/en/what-we-do/standards/codes-and-manuals/aquatic-manual-online-access/",
    note: "مرجع استاندارد تشخیص بیماری‌های آبزیان.",
  },
  {
    id: "shilat",
    title: "وب‌سایت رسمی سازمان شیلات ایران",
    publisher: "سازمان شیلات ایران",
    url: "https://www.shilat.com",
    note: "منبع رسمی داخلی. داده‌ای از آن استخراج و راستی‌آزمایی نشده است.",
  },
];

export const sourceById = (id: string) => sources.find((s) => s.id === id);

export type Region = {
  slug: string;
  name: string;
  province: string;
  summary: string;
  status: Status;
  sourceIds: string[];
  openQuestions: string[];
};

// Regional profiles, NOT individual farms. No farm names, capacities or
// production figures are published until field documentation exists.
export const regions: Region[] = [
  {
    slug: "bushehr",
    name: "سواحل استان بوشهر",
    province: "بوشهر",
    summary:
      "پروفایل منطقه‌ای برای مستندسازی آینده. هنوز هیچ بازدید میدانی یا دادهٔ مزرعه‌ای ثبت نشده است.",
    status: "unverified",
    sourceIds: ["shilat"],
    openQuestions: ["کدام مجتمع‌ها حاضر به همکاری در مستندسازی هستند؟", "دادهٔ رسمی تولید از چه مرجعی قابل دریافت است؟"],
  },
  {
    slug: "hormozgan",
    name: "سواحل استان هرمزگان",
    province: "هرمزگان",
    summary: "پروفایل منطقه‌ای خالی؛ در انتظار گردآوری منابع اولیه و بازدید میدانی.",
    status: "unverified",
    sourceIds: ["shilat"],
    openQuestions: ["وضعیت منابع آب و مجوزهای محیط‌زیستی منطقه چیست؟"],
  },
  {
    slug: "khuzestan",
    name: "جنوب استان خوزستان",
    province: "خوزستان",
    summary: "پروفایل منطقه‌ای خالی؛ هیچ ادعایی دربارهٔ ظرفیت یا تولید ثبت نشده است.",
    status: "unverified",
    sourceIds: ["shilat"],
    openQuestions: ["چه گزارش‌های مستقل علمی دربارهٔ این منطقه منتشر شده است؟"],
  },
  {
    slug: "sistan-baluchestan",
    name: "سواحل سیستان و بلوچستان",
    province: "سیستان و بلوچستان",
    summary: "پروفایل منطقه‌ای خالی؛ در فهرست اولویت‌های مستندسازی آینده.",
    status: "unverified",
    sourceIds: ["shilat"],
    openQuestions: ["دسترسی میدانی و مجوزهای تصویربرداری چگونه تأمین می‌شود؟"],
  },
];

export type Article = {
  slug: string;
  title: string;
  category: "روش‌شناسی" | "بهداشت آبزیان" | "منابع" | "تحلیل‌ها" | "تحلیل‌ها و مطالعات موردی";
  excerpt: string;
  status: Status;
  sourceIds: string[];
  body: string[];
  /** When set, the article lives on a dedicated page instead of /research/$slug. */
  href?: string;
};

export const articles: Article[] = [
  {
    slug: "ai-iot-india-shrimp-farms",
    title: "انقلاب هوش مصنوعی و اینترنت اشیاء در مزارع پرورش میگوی هند",
    category: "تحلیل‌ها و مطالعات موردی",
    excerpt: "مطالعه موردی تحول از استخرهای سنتی به مزارع هوشمند و داده‌محور در ایالت آندرا پرادش؛ همراه با اینفوگرافیک اختصاصی و متن کامل گزارش.",
    status: "pending",
    sourceIds: [],
    body: [],
    href: "/analysis/ai-iot-india-shrimp-farms",
  },
  {
    slug: "global-shrimp-farming-analysis",
    title: "چشم‌انداز جهانی پرورش میگو؛ از مزارع سنتی تا مزارع هوشمند و سیستم‌های فوق‌متراکم",
    category: "تحلیل‌ها",
    excerpt: "بررسی قطب‌های اصلی تولید، فناوری‌های نوین و اقتصاد سیستم‌های پرورش میگو؛ همراه با اینفوگرافیک مقایسه سیستم‌ها.",
    status: "analysis",
    sourceIds: [],
    body: [],
    href: "/analysis/global-shrimp-farming-analysis",
  },
  {
    slug: "why-verify-aquaculture-data",
    title: "چرا داده‌های آبزی‌پروری باید راستی‌آزمایی شوند",
    category: "روش‌شناسی",
    excerpt: "یادداشت سردبیری دربارهٔ تفاوت ادعا، برآورد و دادهٔ تأییدشده.",
    status: "pending",
    sourceIds: ["fao-sofia"],
    body: [
      "در گزارش‌های رسانه‌ای، اعداد تولید آبزی‌پروری اغلب بدون ذکر مرجع، سال یا روش اندازه‌گیری منتشر می‌شوند. آبزی‌نگر هیچ عددی را بدون این سه عنصر منتشر نمی‌کند.",
      "هر ادعا در این سایت یکی از چهار وضعیت را دارد: راستی‌آزمایی‌شده، در انتظار راستی‌آزمایی، تأییدنشده، یا برنامه‌ریزی‌شده. این برچسب بالای هر صفحه دیده می‌شود.",
      "این یادداشت خود هنوز توسط داور بیرونی بازبینی نشده است.",
    ],
  },
  {
    slug: "reading-fao-sofia",
    title: "راهنمای خواندن گزارش SOFIA فائو",
    category: "منابع",
    excerpt: "گزارش دوسالانهٔ فائو چه می‌گوید و چه نمی‌گوید؛ بدون نقل عدد.",
    status: "pending",
    sourceIds: ["fao-sofia"],
    body: [
      "گزارش «وضعیت شیلات و آبزی‌پروری جهان» مرجع پرکاربرد آمار جهانی است. آمار آن بر پایهٔ گزارش‌های رسمی کشورها گردآوری می‌شود.",
      "پیش از نقل هر رقم، نسخه و سال گزارش، جدول مرجع و تعریف دقیق شاخص را یادداشت کنید.",
      "آبزی‌نگر تا زمان تطبیق مستقیم با متن اصلی، هیچ رقمی از این گزارش را نقل نمی‌کند.",
    ],
  },
  {
    slug: "white-spot-disease-overview",
    title: "بیماری لکه سفید میگو: آنچه می‌دانیم و نمی‌دانیم",
    category: "بهداشت آبزیان",
    excerpt: "مروری کلی بر یک بیماری ویروسی مهم میگو و منابع استاندارد تشخیص آن.",
    status: "pending",
    sourceIds: ["woah-aquatic", "fao-vannamei"],
    body: [
      "بیماری لکه سفید (WSD) یک بیماری ویروسی در سخت‌پوستان است که در فهرست بیماری‌های قابل گزارش سازمان جهانی بهداشت حیوانات قرار دارد.",
      "روش‌های استاندارد تشخیص در کتابچهٔ تشخیص بیماری‌های آبزیان WOAH شرح داده شده است.",
      "این مقاله هیچ ادعایی دربارهٔ شیوع بیماری در مزارع ایران ندارد؛ چنین ادعایی نیازمند دادهٔ رسمی و تأییدشده است.",
    ],
  },
  {
    slug: "omarsa-research-plan",
    title: "طرح پژوهشی مستند «عمرسا»",
    category: "روش‌شناسی",
    excerpt: "معرفی یک پروژهٔ مستند برنامه‌ریزی‌شده که هنوز تولید نشده است.",
    status: "planned",
    sourceIds: [],
    body: [
      "«عمرسا» یک پروژهٔ مستند پژوهشی برنامه‌ریزی‌شده است. هیچ فیلم‌برداری، مصاحبه یا تدوینی هنوز انجام نشده است.",
      "جزئیات طرح در صفحهٔ اختصاصی عمرسا آمده است.",
    ],
  },
];

export const glossary: { term: string; latin?: string; def: string }[] = [
  { term: "آبزی‌پروری", latin: "Aquaculture", def: "پرورش جانداران آبزی مانند ماهی، میگو و جلبک تحت شرایط کنترل‌شده." },
  { term: "میگوی پاسفید غربی", latin: "Penaeus vannamei", def: "گونه‌ای از میگو که به‌طور گسترده در جهان پرورش داده می‌شود." },
  { term: "پست‌لارو", latin: "Post-larva", def: "مرحلهٔ رشد میگو پس از دگردیسی لاروی که برای ذخیره‌سازی استخر استفاده می‌شود." },
  { term: "ضریب تبدیل غذایی", latin: "FCR", def: "نسبت وزن غذای مصرف‌شده به افزایش وزن زیتوده." },
  { term: "امنیت زیستی", latin: "Biosecurity", def: "مجموعه اقداماتی برای جلوگیری از ورود و انتشار عوامل بیماری‌زا." },
  { term: "شوری", latin: "Salinity", def: "مقدار نمک‌های محلول در آب، معمولاً بر حسب قسمت در هزار." },
  { term: "اکسیژن محلول", latin: "Dissolved oxygen", def: "مقدار اکسیژن موجود در آب که برای تنفس آبزیان ضروری است." },
  { term: "راستی‌آزمایی", latin: "Verification", def: "تطبیق یک ادعا با منبع اولیه و مستقل پیش از انتشار." },
];

export const imageCredits = {
  hero: {
    kind: "ai" as const,
    text: "تصویر تولیدشده با هوش مصنوعی — نمایش واقعی هیچ مزرعه یا مکان مشخصی نیست.",
  },
};

export const homeSlides = [
  { title: "استخرها و زیرساخت‌های پرورش میگو", alt: "تصویر مفهومی هوش مصنوعی از استخرهای پرورش میگو، هواده‌ها و ایستگاه پمپاژ" },
  { title: "هوادهی و تجهیزات کنترل", alt: "تصویر مفهومی هوش مصنوعی از هواده‌های پارویی، تابلو کنترل و لوله‌های مزرعه میگو" },
  { title: "غذادهی خودکار و پایش کیفیت آب", alt: "تصویر مفهومی هوش مصنوعی از غذاده خورشیدی، حسگر کیفیت آب و استخر پرورش میگو" },
];


export const brand = { name: "آبزی‌نگر", tagline: "مشاهده، مستندسازی، تحلیل", description: "رصد و تحلیل مزارع جهان بر پایه منابع قابل بررسی" };
export const recordKinds = { farm: "مزرعه", organization: "شرکت و سازمان", source: "منبع", technology: "فناوری", analysis: "تحلیل", documentary: "مستند", media: "رسانه" } as const;
export type RecordKind = keyof typeof recordKinds;
export type Fact = { label: string; value: string | null; numericValue?: number | null; unit?: string; year?: number | null; status: Status; sourceId?: string; limitation: string };
export type Certificate = { standard: string; issuer: string; status: Status; issuedAt: string | null; expiresAt: string | null; evidenceUrl: string; notes: string };
export type AtlasRecord = { id: string; kind: RecordKind; slug: string; title: string; body: string; country: string; organizationId: string | null; status: Status; sourceIds: string[]; publication: "draft" | "published" | "archived"; reviewedAt: string | null; href?: string; metadata: { url?: string; publisher?: string; sourceType?: string; publishedAt?: string; facts?: Fact[]; certificates?: Certificate[]; species?: string; system?: string; mediaLicense?: string; mediaOwner?: string; mediaKind?: string; method?: string; limitations?: string; } };
export const atlasIds = {
 ifc: "10000000-0000-4000-8000-000000000001", company: "10000000-0000-4000-8000-000000000002", sustainability: "10000000-0000-4000-8000-000000000003", asc: "10000000-0000-4000-8000-000000000004", mirror: "10000000-0000-4000-8000-000000000005", omarsa: "20000000-0000-4000-8000-000000000001",
};
const base = { publication: "published" as const, reviewedAt: "2026-10-24T00:00:00Z", country: "", organizationId: null, status: "unverified" as Status, sourceIds: [] as string[], body: "" };
export const missingMetrics = ["تعداد استخرها", "مساحت متوسط استخر", "تراکم ذخیره‌سازی", "تعداد دوره‌های سالانه", "طول دوره پرورش", "نرخ بقا", "ضریب تبدیل خوراک (FCR)", "تولید سالانه مزرعه", "عملکرد به ازای هکتار", "مصرف خوراک", "هزینه تولید هر کیلوگرم", "مصرف برق و سوخت", "ظرفیت هوادهی", "مشخصات تجهیزات", "شاخص‌های کیفیت آب", "مجوزها و گواهی‌های جاری"];
export const areaReports = [
 { subject: "Cachugran", value: 1261, year: "۲۰۲۱", scope: "مزرعه", sourceId: atlasIds.ifc },
 { subject: "Puna", value: 1564, year: "۲۰۲۱", scope: "مزرعه", sourceId: atlasIds.ifc },
 { subject: "Chongón", value: 923, year: "۲۰۲۱", scope: "مزرعه", sourceId: atlasIds.ifc },
 { subject: "جمع اعلام‌شدهٔ سه مزرعه", value: 3748.91, year: "۲۰۲۱", scope: "گروه", sourceId: atlasIds.ifc },
 { subject: "مساحت تقریبی اعلام‌شدهٔ گروه", value: 5700, year: "سال مرجع مشخص نیست", scope: "گروه؛ ادعای شرکت", sourceId: atlasIds.company },
];
export const baselineRecords: AtlasRecord[] = [
 { ...base, id: atlasIds.ifc, kind: "source", slug: "ifc-omarsa-2021", title: "IFC — گزارش پروژه OMARSA در سال ۲۰۲۱", status: "historical", body: "پیوند ارائه‌شده به گزارش IFC مورخ ۷ اکتبر ۲۰۲۱. متن مستقیم این پیوند در بررسی حاضر برای تطبیق ارقام قابل بازیابی نبود؛ ارقام در نسخهٔ بازنشرشدهٔ سند پروژه دیده شد. اصل سند و تاریخ انتشار نیازمند تطبیق نهایی است.", metadata: { url: "https://disclosures.ifc.org/project-detail/ESRS/44456/rse-covid-omarsa", publisher: "IFC", sourceType: "گزارش نهادی تاریخی", publishedAt: "2021-10-07" } },
 { ...base, id: atlasIds.company, kind: "source", slug: "omarsa-about", title: "معرفی رسمی OMARSA", status: "company", body: "شرکت مساحت کل سه مزرعهٔ خود را حدود ۵٬۷۰۰ هکتار تولیدی اعلام کرده است. سال مرجع عدد مشخص نیست؛ این دادهٔ سطح گروه است، نه Cachugran.", metadata: { url: "https://www.omarsasa.com/about-us/", publisher: "OMARSA", sourceType: "وب‌سایت شرکت" } },
 { ...base, id: atlasIds.sustainability, kind: "source", slug: "omarsa-sustainability", title: "پایداری و گواهی‌های اعلامی OMARSA", status: "company", body: "گواهی‌ها و استانداردهای اعلام‌شده توسط شرکت. دامنهٔ انتساب هر استاندارد به هر مزرعه و اعتبار جاری باید با مدرک صادرکننده تطبیق یابد.", metadata: { url: "https://www.omarsasa.com/sustainable-production/", publisher: "OMARSA", sourceType: "وب‌سایت شرکت" } },
 { ...base, id: atlasIds.asc, kind: "source", slug: "asc-farm-search", title: "پایگاه جست‌وجوی مزارع ASC", body: "مرجع بررسی مستقل دامنه و اعتبار گواهی؛ در بررسی حاضر رکورد خوانای تأییدکنندهٔ وضعیت فعلی Cachugran بازیابی نشد. این نتیجه به معنای فقدان یا انقضای گواهی نیست.", metadata: { url: "https://asc-aqua.org/find-a-farm/", publisher: "ASC", sourceType: "پایگاه صادرکننده" } },
 { ...base, id: atlasIds.mirror, kind: "source", slug: "ifc-project-mirror", title: "نسخهٔ بازنشرشدهٔ شرح پروژه IFC 44456", status: "historical", body: "نسخهٔ میزبانی‌شده در Early Warning System: Cachugran 1,261 ha، Puna 1,564 ha، Chongon 923 ha؛ جمع اعلام‌شده 3.748,91 ha. مجموع اعداد گرد‌شدهٔ سه مزرعه ۳٬۷۴۸ است؛ تفاوت جزئی با جمع اعلامی بدون توضیح حفظ شده است.", metadata: { url: "https://ewsdata.rightsindevelopment.org/temp/tmpEK9kDI/IFC-44456.pdf", publisher: "Early Warning System / سند پروژه IFC", sourceType: "بازنشر سند نهادی" } },
 { ...base, id: atlasIds.omarsa, kind: "organization", slug: "omarsa", title: "Omarsa", country: "اکوادور", status: "company", sourceIds: [atlasIds.company, atlasIds.sustainability, atlasIds.ifc], href: "/companies/omarsa", body: "بررسی جامع یکی از مجموعه‌های بزرگ پرورش و فرآوری میگوی اکوادور؛ شامل تاریخچه، مزارع، زیرساخت‌ها، فناوری تولید، فرآوری و پروژه‌های توسعه. اطلاعات سطح شرکت از اطلاعات اختصاصی مزارع جدا نگه داشته می‌شود؛ هیچ همکاری با آبزی‌نگر ادعا نشده است.", metadata: { url: "https://www.omarsasa.com/about-us/", limitations: "پرونده جامع شرکت در صفحهٔ اختصاصی Omarsa منتشر شده است." } },
 { ...base, id: "40000000-0000-4000-8000-000000000001", kind: "analysis", slug: "omarsa-area-comparison", title: "تفاوت ارقام گزارش‌شدهٔ مساحت در منابع و دوره‌های زمانی مختلف", country: "اکوادور", organizationId: atlasIds.omarsa, status: "analysis", sourceIds: [atlasIds.ifc, atlasIds.mirror, atlasIds.company], body: "ارقام سه مزرعه در پروندهٔ ۲۰۲۱ با مساحت تقریبی گروه در وب‌سایت شرکت قابل جایگزینی نیستند. سطح گزارش، دورهٔ زمانی و میزان گرد کردن متفاوت است؛ علت اختلاف تا زمانی که منبع معتبر توضیح نداده نامشخص باقی می‌ماند.", metadata: { method: "مقایسهٔ دامنه، سال مرجع و متن منابع؛ بدون محاسبهٔ عملکرد یا تعمیم مساحت گروه به مزرعه.", limitations: "نسخهٔ مستقیم گزارش و سال مرجع رقم وب‌سایت شرکت نیازمند بررسی است." } },
 { ...base, id: "50000000-0000-4000-8000-000000000001", kind: "documentary", slug: "omarsa-planned", title: "مستند پژوهشی عمرسا", country: "اکوادور", organizationId: atlasIds.omarsa, status: "planned", sourceIds: [atlasIds.ifc, atlasIds.company], reviewedAt: null, body: "طرح پژوهشی برنامه‌ریزی‌شده؛ هیچ فیلم‌برداری، مصاحبه، تدوین یا انتشار انجام نشده است. مجموعه Omarsa در اکوادور موضوع پیشنهادی پژوهش است، نه مزرعهٔ بازدیدشده.", metadata: { mediaLicense: "هیچ رسانهٔ واقعی دارای مجوز ثبت نشده", method: "تعریف پرسش، بررسی منابع، اخذ رضایت و مجوز، سپس پژوهش میدانی و تدوین.", limitations: "تاریخ انتشار، بودجه و تیم تولید تعیین نشده‌اند." } },
];
export const technologyTopics = ["غذادهی هوشمند", "سامانه‌های آکوستیک تغذیه", "هوادهی هوشمند", "حسگرهای کیفیت آب", "پایش از راه دور", "هوش مصنوعی در مدیریت مزرعه", "پرورش متراکم و کم‌تبادل آب", "تجهیزات اندازه‌گیری و کنترل"];
export const normalizePersian = (s: string) => s.replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[\u200c\u200d]/g, " ").trim().toLowerCase();
export function filterAtlas(records: AtlasRecord[], filters: { q?: string; country?: string; status?: string; organization?: string; species?: string; system?: string }) {
 const q = normalizePersian(filters.q ?? "");
 return records.filter((r) => (!q || normalizePersian(r.title + " " + r.body + " " + r.country).includes(q)) && (!filters.country || r.country === filters.country) && (!filters.status || r.status === filters.status) && (!filters.organization || r.organizationId === filters.organization) && (!filters.species || r.metadata.species === filters.species) && (!filters.system || r.metadata.system === filters.system));
}
export function mergeAtlas(overrides: AtlasRecord[]) { const merged = new Map(baselineRecords.map(r => [r.id, r])); for (const r of overrides) merged.set(r.id, r); return [...merged.values()].filter(r => r.publication === "published"); }
export function validatePublication(record: AtlasRecord) {
 if (record.publication !== "published") return;
 if (record.status === "verified" && (!record.reviewedAt || !record.sourceIds.length)) throw new Error("انتشار دادهٔ تأییدشده به منبع و تاریخ بررسی نیاز دارد.");
 for (const fact of record.metadata.facts ?? []) {
 if (fact.status === "verified" && (!fact.sourceId || !record.reviewedAt)) throw new Error("هر دادهٔ تأییدشده باید منبع و تاریخ بررسی داشته باشد.");
 if (fact.status === "historical" && !fact.year && fact.numericValue != null) throw new Error("عدد تاریخی باید سال مرجع داشته باشد.");
 }
 if (record.metadata.mediaLicense === "مجاز" && (!record.metadata.url || !record.metadata.mediaOwner)) throw new Error("رسانهٔ مجاز باید صاحب حق و پیوند مدرک مجوز داشته باشد.");
}


// Exact OOXML text and table cells from the supplied India case study.
export type IndiaReportBlock = { type: "paragraph"; text: string; style: string } | { type: "table"; rows: string[][] };
export const indiaArticleMeta = {
  "title": "انقلاب هوش مصنوعی و اینترنت اشیاء در مزارع پرورش میگوی هند",
  "subtitle": "مطالعه موردی تحول از استخرهای سنتی به مزارع هوشمند و داده‌محور در ایالت آندرا پرادش",
  "category": "تحلیل‌ها و مطالعات موردی",
  "specialty": "فناوری‌های نوین آبزی‌پروری",
  "country": "هند",
  "publishedAt": "2026-11-11",
  "seoTitle": "هوش مصنوعی و اینترنت اشیاء در مزارع پرورش میگوی هند",
  "seoDescription": "بررسی تجربه مزارع پرورش میگو در ایالت آندرا پرادش هند در استفاده از هوش مصنوعی، اینترنت اشیاء، غذادهی هوشمند، پایش کیفیت آب و مدیریت هوشمند مزارع.",
  "keywords": [
    "هوش مصنوعی",
    "اینترنت اشیاء",
    "غذادهی هوشمند",
    "پایش کیفیت آب",
    "اتوماسیون مزارع میگو",
    "مدیریت داده‌محور"
  ],
  "evidenceNote": "یادداشت تحریریه آبزی‌نگر: متن و ارقام گزارش ارسالی بدون تغییر منتقل شده‌اند. منابع گزارش پیوند مستقیم، صفحه مرجع یا روش اندازه‌گیری ارائه نمی‌کنند؛ ادعاهای عملکردی، تولید، صادرات، تأمین مالی و کاهش ریسک مستقلاً راستی‌آزمایی نشده‌اند و نباید دادهٔ قطعی یا تضمین عملکرد تلقی شوند.",
  "imageCredit": "تصویر مفهومی تولیدشده با هوش مصنوعی؛ عکس واقعی هیچ مزرعهٔ مشخصی در هند نیست.",
  "infographicCredit": "اینفوگرافیک ارسالی کاربر؛ فایل اصلی بدون تغییر. نشان Gemini Notebook در تصویر وجود دارد؛ مجوز بازنشر عمومی و انطباق همهٔ ارقام آن با گزارش مستقلاً بررسی نشده است.",
  "infographicTitle": "خلاصه تصویری | فناوری‌های هوشمند در مزارع پرورش میگوی هند"
};
export const indiaReportBlocks: IndiaReportBlock[] = [
  {
    "type": "paragraph",
    "style": "",
    "text": "مطالعه موردی: انقلاب هوش مصنوعی و اینترنت اشیاء در مزارع میگوی هندوستان"
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "تحلیل جامع فناوری‌های هوشمند، مدل‌های مالی نوآورانه و ارتقای بهره‌وری در قطب آکواکالچر آندرا پرادش"
  },
  {
    "type": "table",
    "rows": [
      [
        "خلاصه مدیریتی: ایالت آندرا پرادش هندوستان با تولید سالانه بالای ۱ میلیون تن میگو، به عنوان آزمایشگاه زنده فناوری‌های هوشمند شیلاتی در جهان شناخته می‌شود. ورود استارتاپ‌های پیشرو نظیر AquaExchange و Eruvaka Technologies و پیاده‌سازی سنسورهای صوتی آکوستیک، پایشگرهای اکسیژن و پلتفرم‌های ابری مالی، نرخ بقا را از ۵۵٪ به ۸۵٪ ارتقا داده و ضریب تبدیل خوراک (FCR) را به زیر ۱.۳ رسانده است."
      ]
    ]
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "۱. جایگاه استراتژیک هندوستان در تجارت جهانی میگو"
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "هندوستان در کنار اکوادور، یکی از دو قطب اصلی و دارنده کمترین هزینه تمام‌شده تولید میگو در جهان است. طبق گزارش‌های سازمان خواربار و کشاورزی ملل متحد (FAO) و انجمن جهانی غذاهای دریایی (GSA)، تولید سالانه میگوی پرورشی هند به ۱.۰۵ تا ۱.۱۸ میلیون تن می‌رسد که ارزش صادراتی آن بیش از ۵.۱۶ میلیارد دلار برآورد می‌شود. ایالت آندرا پرادش (Andhra Pradesh) قلب تپنده این صنعت است؛ داده‌های پایش ماهواره‌ای استارتاپ فضایی GalaxEye Blue نشان می‌دهد که بیش از ۷۱ درصد از کل استخرهای میگوی فعال هند در این ایالت متمرکز شده‌اند."
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "۲. تنگناها و چالش‌های ساختاری مزارع سنتی پیش از هوشمندسازی"
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "پیش از نفوذ فناوری‌های اینترنت اشیاء، مزارع پرورش میگو در هند با چالش‌های عملیاتی و ریسک‌های زیستی سنگینی مواجه بودند که سودآوری مزرعه‌داران را تهدید می‌کرد:"
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "• نرخ بقای پایین و آسیب‌پذیری زیستی: میانگین نرخ بقای میگو در مزارع سنتی بین ۵۵ تا ۶۰ درصد متغیر بود و بیماری‌های ویروسی مانند لکه سفید (WSSV) خسارات سنگینی به بار می‌آوردند."
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "• ریسک قطعی برق و خفگی ناگهانی استخر: اتکای کامل استخرهای متراکم به هوادهی مکانیکی سبب می‌شد قطعی ناگهانی برق یا افت اکسیژن محلول (DO) در طول شب، ظرف چند ساعت به تلفات دسته‌جمعی زیست‌توده منجر شود."
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "• پرت خوراک و افزایش FCR: خوراک ۴۰ تا ۶۵ درصد از کل هزینه‌های جاری مزرعه را تشکیل می‌دهد. تغذیه سنتی بدون آگاهی از میزان اشتهای واقعی میگو، بخش زیادی از غذا را فاسد کرده و به لجن سمی کف استخر تبدیل می‌کرد."
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "۳. معماری ابزارها و اکوسیستم‌های هوشمند پیاده‌سازی‌شده"
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "الف) اکوسیستم AquaExchange (پوشش بیش از ۷۰,۰۰۰ جریب)"
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "استارتاپ AquaExchange با ایجاد یک اکوسیستم جامع سخت‌افزاری و نرم‌افزاری، مدیریت مزارع را متحول کرده است:"
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "▫ دستگاه PowerMon: سیستم پایش ۲۴ ساعته جریان برق و عملکرد هواده‌ها با ارسال هشدارهای آنلاین تلفنی و پیامکی به محض قطعی برق یا خرابی موتور."
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "▫ فیدرهای هوشمند AquaBot: دستگاه‌های غذادهی خودکار با قابلیت تنظیم یکنواخت دوز غذا بر اساس تراکم و شرایط محیطی استخر."
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "▫ پایشگرهای WaterMon و Patholense: سنسورهای پرتابل کیفیت آب و میکروسکوپ مجهز به هوش مصنوعی برای تشخیص زودهنگام پاتوژن‌های باکتریایی."
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "▫ شمارشگر هوشمند لارو (Shrimp Counter): پردازش تصویر پردازنده‌های گوشی هوشمند جهت تعیین تراکم دقیق ذخیره‌سازی لارو (PL)."
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "ب) فناوری‌های صوتی و ابری Eruvaka Technologies"
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "شرکت Eruvaka با بهره‌گیری از هیدروفون‌ها و هوش مصنوعی صوتی، شاخص‌های تغذیه‌ای را بهبود بخشیده است:"
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "▫ سیستم تغذیه صوتی ShrimpTalk: شنود صدای تغذیه میگو در زیر آب توسط سنسورهای آکوستیک و تنظیم دقیق زمان و حجم توزیع خوراک تنها به هنگام اشتهای میگو."
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "▫ سامانه‌های ابری PondGuard و PondMother: پایش پیوسته اکسیژن محلول، دما و pH و اعمال خودکار دستور روشن شدن هواده‌ها به محض کاهش اکسیژن."
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "۴. نتایج مقایسه‌ای وضعیت مزارع قبل و بعد از هوشمندسازی"
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "جدول زیر دستاوردهای ملموس فنی، بیولوژیکی و مالی حاصل از پیاده‌سازی اینترنت اشیاء در مزارع هندوستان را خلاصه می‌کند:"
  },
  {
    "type": "table",
    "rows": [
      [
        "شاخص ارزیابی",
        "وضعیت پیش از هوشمندسازی",
        "وضعیت پس از پیاده‌سازی IoT و AI",
        "تکنولوژی و سازوکار اصلی"
      ],
      [
        "نرخ بقا (Survival Rate)",
        "۵۵٪ تا ۶۰٪ (میانگین سنتی)",
        "ارتقا به حدود ۸۵٪",
        "پایش اکسیژن آنلاین و حذف خفگی با PowerMon و PondGuard"
      ],
      [
        "ضریب تبدیل خوراک (FCR)",
        "بالاتر از ۱.۵ تا ۱.۸ (پرت بالا)",
        "کاهش چشمگیر به زیر ۱.۳",
        "سیستم تغذیه صوتی ShrimpTalk و فیدرهای هوشمند AquaBot"
      ],
      [
        "مدیریت قطعی برق",
        "تلفات سنگین در قطع شبانه",
        "ریسک به صفر نزدیک شده",
        "هشدار آنی تلفنی و سنسور پایش جریان برقی سیستم هوادهی"
      ],
      [
        "تسهیلات مالی و وام",
        "دشوار به دلیل ریسک بالا",
        "اعطای وام بانکی با داده‌ها",
        "مدل مالی IoT-Fintech با مشارکت بانک‌های NABARD و APGB"
      ]
    ]
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "۵. مدل نوآورانه پیوند داده‌های IoT با خدمات مالی (Fintech Integration)"
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "یکی از بزرگ‌ترین دستاوردهای تجربه هند، حل مشکل سرمایه در گردش مزرعه‌داران است. بانک‌های رسمی نظیر NABARD و APGB به دلیل ریسک بالای تلفات، از اعطای وام به پرورش‌دهندگان سنتی خودداری می‌کردند. با ورود پلتفرم AquaExchange و ثبت آنلاین پارامترهای کیفیت آب، کارکرد هواده‌ها و نرخ رشد، شفافیت کاملی از عملکرد مزرعه ایجاد شد. بانک‌ها با اتکا به این داده‌های دیجیتال موثق، اعطای وام‌های تجهیزاتی و خرید خوراک را برای مزرعه‌داران هوشمند امکان‌پذیر ساختند."
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "۶. درس‌های کاربردی برای توسعه خدمات مشاوره و رسانه آبزی‌نگر"
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "تحلیل این مطالعه موردی سه درس کلیدی برای فعالان، مشاوران و سرمایه‌گذاران صنعت پرورش میگو ارائه می‌دهد:"
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "• سادگی رابط کاربری: فناوری برای کشاورز سنتی نباید پیچیده باشد؛ داشبوردهای گرافیکی و هشدارهای ساده موبایلی کلید پذیرش عمومی هستند."
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "• توجیه اقتصادی شفاف: کاهش ۰.۲ واحدی FCR در استخری که خوراک سهم ۵۰ درصدی دارد، تمامی هزینه‌های خرید تجهیزات IoT را در اولین دوره برداشت جبران می‌کند."
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "• کاهش ریسک سرمایه‌گذاری: داده‌محوری شدن مزرعه، جذب سرمایه‌گذار و دریافت خدمات بیمه‌ای و بانکی را تسهیل می‌نماید."
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "مراجع و منابع استنادشده"
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "Way2World & Eruvaka / AquaExchange (2026): From Shrimp Pond to Smart Farm: AI and IoT Change Andhra's Aquaculture."
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "Aquaculture Magazine (2025): Global Scenario of Shrimp Industry: Present Status and Future Prospects."
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "FAO Knowledge Repository: Global Shrimp Trade Flows & Production Statistics."
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "Global Seafood Alliance (GSA): Annual Farmed Shrimp Production Survey."
  },
  {
    "type": "paragraph",
    "style": "",
    "text": "Shrimp Insights Intelligence Portal: Farm-gate Prices & Technology Adoption Reports."
  }
];
