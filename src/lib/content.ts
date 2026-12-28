export type Lang = "en" | "ar";

export interface ServiceItem {
  numeral: string;
  id: string;
  title: { en: string; ar: string };
  summary: { en: string; ar: string };
  details: { en: string[]; ar: string[] };
  icon: "building" | "cog" | "layers" | "compass" | "wrench" | "shield";
}

export interface ManpowerCategory {
  id: "skilled" | "hospitality" | "professional" | "unskilled";
  title: { en: string; ar: string };
  subtitle: { en: string; ar: string };
  badge: { en: string; ar: string };
  roles: { en: string[]; ar: string[] };
}

export interface ProcessStep {
  step: number;
  numeral: string;
  title: { en: string; ar: string };
  desc: { en: string; ar: string };
}

export interface ClientItem {
  name: string;
  sector: { en: string; ar: string };
  monogram: string;
  arSub?: string;
}

export const COMPANY_INFO = {
  brand: "ECHOPOWERGY",
  fullName: {
    en: "ECHOPOWERGY Trading, Contracting & Hospitality Services WLL",
    ar: "إيكوباورجي للتجارة والمقاولات وخدمات الضيافة ذ.م.م",
  },
  tagline: {
    en: "Efficient Contracting & Human Operations",
    ar: "مقاولات فعّالة وعمليات بشرية متميزة",
  },
  address: {
    en: "Office No 507, 5th Floor, Bin Dirham Plaza, B-Ring Road, Doha, Qatar",
    ar: "مكتب رقم ٥٠٧، الطابق الخامس، بن درهم بلازا، الطريق الدائري الثاني، الدوحة، قطر",
  },
  phones: ["+974 70006879", "+974 31159642"],
  whatsapp: "97470006879",
  email: "info@echopowergy.com",
  website: "www.echopowergy.com",
  pdfPath: "/ECHOPOWERGY-Profile-2026.pdf",
};

export const UI_COPY = {
  nav: {
    about: { en: "Heritage", ar: "عن الشركة" },
    services: { en: "Services", ar: "الخدمات" },
    manpower: { en: "Manpower", ar: "القوى العاملة" },
    process: { en: "Process", ar: "آلية العمل" },
    clients: { en: "Clients", ar: "العملاء" },
    careers: { en: "Careers", ar: "الوظائف" },
    contact: { en: "Quote", ar: "طلب عرض" },
    admin: { en: "Portal", ar: "البوابة" },
  },
  hero: {
    eyebrow: { en: "EST. DOHA, STATE OF QATAR", ar: "الدوحة، دولة قطر" },
    headlineTop: { en: "Architectural Precision.", ar: "دقة معمارية راسخة." },
    headlineAccent: { en: "Human Excellence.", ar: "وكوادر بشرية متميزة." },
    subcopy: {
      en: "A distinguished Qatari partner in civil construction, mechanical contracting, interior fit-out, and rapidly mobilized skilled manpower across five core sectors.",
      ar: "شريك قطري موثوق في البناء المدني والمقاولات الميكانيكية والتشطيبات الداخلية وتوفير القوى العاملة الماهرة عبر خمسة قطاعات رئيسية.",
    },
    ctaPrimary: { en: "Request Manpower Quote", ar: "اطلب عرض قوى عاملة" },
    ctaSecondary: { en: "Download 2026 Profile", ar: "تحميل ملف الشركة ٢٠٢٦" },
    scrollHint: { en: "Scroll to Explore", ar: "تصفح المزيد" },
  },
  stats: [
    { value: 13, suffix: "+", label: { en: "Trusted Clients", ar: "عميل موثوق" } },
    { value: 5, suffix: "+", label: { en: "Sectors Covered", ar: "قطاعات رئيسية" } },
    { value: 100, suffix: "%", label: { en: "Qatar Based", ar: "مقرها في قطر" } },
    { value: 38, suffix: "+", label: { en: "Specialized Roles", ar: "تخصص ومهنة" } },
  ],
  about: {
    eyebrow: { en: "WHO WE ARE", ar: "من نحن" },
    title: { en: "Built on Trust, Executed with Discipline", ar: "ثقة راسخة وتنفيذ منضبط" },
    lead: {
      en: "ECHOPOWERGY Trading, Contracting & Hospitality Services WLL is a dynamic, client-focused organization headquartered in Doha, Qatar. We deliver dependable construction services and verified manpower tailored to the evolving demands of the Qatari market.",
      ar: "إيكوباورجي للتجارة والمقاولات وخدمات الضيافة ذ.م.م شركة ديناميكية تركز على العميل ومقرها الدوحة، قطر. نقدم خدمات بناء موثوقة وقوى عاملة مؤهلة تلبي الاحتياجات المتنامية للسوق القطري.",
    },
    visionTitle: { en: "Our Vision", ar: "رؤيتنا" },
    visionText: {
      en: "To become a leading and trusted service provider in Qatar, recognized for enduring excellence across construction, manpower supply, and hospitality services throughout the region.",
      ar: "أن نصبح مزود خدمات رائداً وموثوقاً في قطر، معروفين بالتميز المستدام في مجالات البناء وتوريد القوى العاملة وخدمات الضيافة في المنطقة.",
    },
    missionTitle: { en: "Our Mission", ar: "رسالتنا" },
    missionText: {
      en: "Deliver high-quality services with professionalism and integrity. Provide skilled, reliable manpower tailored to project demands, ensure timely execution, and cultivate long-term partnerships.",
      ar: "تقديم خدمات عالية الجودة باحترافية ونزاهة، وتوفير كوادر ماهرة وموثوقة وفق متطلبات المشاريع، مع الالتزام بالمواعيد وبناء شراكات طويلة الأمد.",
    },
    hseTitle: { en: "Health, Safety & Compliance", ar: "الصحة والسلامة والامتثال" },
    hsePoints: {
      en: [
        "Comprehensive safety training for every deployed worker",
        "Mandatory Personal Protective Equipment (PPE) compliance",
        "Full adherence to Qatar labor laws & regulatory standards",
        "Continuous on-site supervision & quality assurance",
      ],
      ar: [
        "تدريب شامل على السلامة لجميع العاملين قبل الانتشار",
        "الالتزام التام بمعدات الحماية الشخصية (PPE)",
        "الامتثال الكامل لقوانين العمل واللوائح القطرية",
        "إشراف ميداني مستمر وضمان جودة الأداء",
      ],
    },
    whyChooseTitle: { en: "Why Partners Choose Us", ar: "لماذا يختارنا الشركاء" },
    whyChoose: {
      en: [
        "Rapid manpower mobilization across Doha & Lusail",
        "Carefully screened, trade-tested, and trained workforce",
        "Competitive, transparent pricing with zero hidden fees",
        "Strong commitment to critical project deadlines",
        "Flexible short-term and long-term workforce contracts",
        "Hands-on management involvement & rapid coordination",
      ],
      ar: [
        "توفير سريع للقوى العاملة في الدوحة ولوسيل",
        "كوادر تم فحصها واختبارها وتدريبها بعناية",
        "أسعار تنافسية وشفافة بدون رسوم خفية",
        "التزام صارم بالمواعيد النهائية للمشاريع",
        "عقود مرنة قصيرة وطويلة الأجل للقوى العاملة",
        "متابعة إدارية مباشرة وتنسيق سريع مع العملاء",
      ],
    },
  },
  servicesSection: {
    eyebrow: { en: "CONTRACTING EXCELLENCE", ar: "التميز في المقاولات" },
    title: { en: "Our Core Services", ar: "خدماتنا الأساسية" },
    subtitle: {
      en: "Experienced across civil construction, mechanical systems, electrical works, plumbing, gypsum installations, fabrication, and facility operations.",
      ar: "خبرة واسعة في البناء المدني والأنظمة الميكانيكية والأعمال الكهربائية والسباكة وتركيب الجبس والتصنيع وتشغيل المرافق.",
    },
  },
  manpowerSection: {
    eyebrow: { en: "HUMAN OPERATIONS", ar: "العمليات البشرية" },
    title: { en: "Manpower Solutions", ar: "حلول القوى العاملة" },
    subtitle: {
      en: "Explore our verified roster of skilled technicians, hospitality professionals, corporate specialists, and dependable site support teams.",
      ar: "استعرض قائمتنا المعتمدة من الفنيين المهرة وكوادر الضيافة والمتخصصين وفرق الدعم الميداني.",
    },
    searchPlaceholder: { en: "Search a trade or role (e.g., 6G Welder, Barista, Engineer)...", ar: "ابحث عن مهنة أو تخصص..." },
    requestBtn: { en: "Request Category Quote", ar: "اطلب هذه الفئة" },
  },
  processSection: {
    eyebrow: { en: "HOW WE DELIVER", ar: "منهجية التنفيذ" },
    title: { en: "Our Eight-Step Process", ar: "خطوات عملنا الثماني" },
    subtitle: {
      en: "A disciplined, transparent execution framework from initial consultation through post-delivery support.",
      ar: "إطار عمل منضبط وشفاف بدءاً من الاستشارة الأولية وحتى الدعم المستمر بعد التسليم.",
    },
  },
  clientsSection: {
    eyebrow: { en: "TRUSTED BY LEADERS", ar: "شركاء النجاح" },
    title: { en: "Companies That Trust Us", ar: "شركات تضع ثقتها بنا" },
    subtitle: {
      en: "Proud to support Qatar's most respected enterprises across construction, MEP, engineering, and facilities management.",
      ar: "نفخر بدعم أبرز الشركات في دولة قطر في قطاعات البناء والأعمال الكهروميكانيكية والهندسة وإدارة المرافق.",
    },
  },
  careersSection: {
    eyebrow: { en: "JOIN OUR WORKFORCE", ar: "انضم إلى فريقنا" },
    title: { en: "Careers & Online CV Portal", ar: "الوظائف وبوابة السيرة الذاتية" },
    subtitle: {
      en: "Submit your profile to join ECHOPOWERGY's growing teams across Qatar's construction, MEP, corporate, and hospitality sectors.",
      ar: "قدّم سيرتك الذاتية للانضمام إلى فرق عمل إيكوباورجي المتنامية في قطاعات البناء والضيافة في قطر.",
    },
  },
  quoteSection: {
    eyebrow: { en: "DIRECT INQUIRY", ar: "تواصل مباشر" },
    title: { en: "Request a Tailored Quotation", ar: "اطلب عرض سعر مخصص" },
    subtitle: {
      en: "Share your project timeline, sector, or required manpower headcount. Our operations desk responds promptly.",
      ar: "شاركنا تفاصيل مشروعك أو عدد الكوادر المطلوبة وسيتواصل معك فريق العمليات لدينا بسرعة.",
    },
  },
};

export const SERVICES: ServiceItem[] = [
  {
    numeral: "I",
    id: "civil-construction",
    title: { en: "Civil Construction", ar: "البناء المدني" },
    summary: {
      en: "Planning, design, and execution of construction projects including site preparation, foundation work, structural building, and management.",
      ar: "تخطيط وتصميم وتنفيذ مشاريع البناء بما يشمل تجهيز المواقع والأساسات والأعمال الإنشائية وإدارة المشاريع.",
    },
    details: {
      en: ["Site preparation & earthworks", "Reinforced concrete foundations", "Structural building & masonry", "Full-cycle site supervision"],
      ar: ["تجهيز المواقع وأعمال الحفر", "الأساسات الخرسانية المسلحة", "الأعمال الإنشائية والبناء", "الإشراف الميداني الكامل"],
    },
    icon: "building",
  },
  {
    numeral: "II",
    id: "mechanical-systems",
    title: { en: "Mechanical Systems", ar: "الأنظمة الميكانيكية" },
    summary: {
      en: "Design, installation, and maintenance of HVAC systems, industrial piping, and machinery ensuring operational efficiency and reliability.",
      ar: "تصميم وتركيب وصيانة أنظمة التكييف والتهوية وشبكات الأنابيب والمعدات لضمان الكفاءة والموثوقية التشغيلية.",
    },
    details: {
      en: ["HVAC ducting & chiller installation", "Industrial & utility piping", "Machinery commissioning", "Preventive mechanical servicing"],
      ar: ["تركيب مجاري التكييف والتبريد", "تمديدات الأنابيب الصناعية", "تشغيل وفحص المعدات", "الصيانة الوقائية الميكانيكية"],
    },
    icon: "cog",
  },
  {
    numeral: "III",
    id: "general-contracting",
    title: { en: "General Contracting", ar: "المقاولات العامة" },
    summary: {
      en: "End-to-end construction solutions, managing projects from initial planning to final handover with quality and timely delivery.",
      ar: "حلول بناء متكاملة من التخطيط وحتى التسليم النهائي مع تركيز صارم على الجودة والالتزام بالجدول الزمني.",
    },
    details: {
      en: ["Turnkey project execution", "Subcontractor coordination", "Procurement & material logistics", "QA/QC compliance & handover"],
      ar: ["تنفيذ المشاريع تسليم مفتاح", "تنسيق المقاولين الفرعيين", "المشتريات ولوجستيات المواد", "ضمان الجودة والتسليم"],
    },
    icon: "layers",
  },
  {
    numeral: "IV",
    id: "interior-fit-out",
    title: { en: "Interior Fit-Out", ar: "التشطيبات الداخلية" },
    summary: {
      en: "Customized interior fit-out solutions combining classical aesthetics and practicality to create modern, functional spaces.",
      ar: "حلول تشطيب داخلي مخصصة تجمع بين الجمال الكلاسيكي والعملية لابتكار مساحات عصرية وجذابة.",
    },
    details: {
      en: ["Gypsum partitions & ceiling works", "Architectural joinery & finishing", "MEP interior integration", "Corporate & hospitality interiors"],
      ar: ["قواطع الجبس وأعمال الأسقف", "أعمال النجارة والتشطيبات", "تكامل الأنظمة الكهروميكانيكية", "التصميم الداخلي للمكاتب والفنادق"],
    },
    icon: "compass",
  },
  {
    numeral: "V",
    id: "renovation-maintenance",
    title: { en: "Renovation & Maintenance", ar: "التجديد والصيانة" },
    summary: {
      en: "Efficient renovation and upkeep services that transform and preserve spaces, enhancing functionality, safety, and long-term value.",
      ar: "خدمات تجديد وصيانة فعّالة تحافظ على المنشآت وتعزز كفاءتها وسلامتها وقيمتها على المدى الطويل.",
    },
    details: {
      en: ["Structural & facade upgrades", "Painting, tiling & restoration", "Electrical & plumbing repairs", "Scheduled upkeep contracts"],
      ar: ["تحديث الواجهات والمنشآت", "أعمال الدهان والبلاط والترميم", "إصلاحات الكهرباء والسباكة", "عقود الصيانة الدورية"],
    },
    icon: "wrench",
  },
  {
    numeral: "VI",
    id: "facility-support",
    title: { en: "Facility Support", ar: "دعم المرافق" },
    summary: {
      en: "Comprehensive facility support including maintenance, operational assistance, and dedicated personnel to keep operations seamless.",
      ar: "دعم شامل للمرافق يشمل الصيانة والإدارة والمساعدة التشغيلية لضمان سير العمل بسلاسة.",
    },
    details: {
      en: ["Hard & soft FM staffing", "On-site technical response", "Housekeeping & janitorial teams", "24/7 operational continuity"],
      ar: ["توفير كوادر إدارة المرافق", "فرق استجابة فنية ميدانية", "فرق النظافة والضيافة", "استمرارية تشغيلية على مدار الساعة"],
    },
    icon: "shield",
  },
];

// Cleaned list from PDF (removed duplicates: Plumber, HVAC Technician, Electrician)
export const MANPOWER_CATEGORIES: ManpowerCategory[] = [
  {
    id: "skilled",
    title: { en: "Skilled Workforce", ar: "العمالة الماهرة" },
    subtitle: {
      en: "Trade-tested technicians, welders, electricians, and foremen for demanding civil & MEP projects.",
      ar: "فنيون ولحامون وكهربائيون ومشرفون مجتازون للاختبارات الفنية لمشاريع البناء والأعمال الكهروميكانيكية.",
    },
    badge: { en: "24 Trades", ar: "٢٤ تخصصاً" },
    roles: {
      en: [
        "Electrician",
        "ELV Electrician",
        "Plumber",
        "Carpenter",
        "Shuttering Carpenter",
        "Finishing Carpenter",
        "Gypsum Carpenter",
        "Masons / Tiles Mason",
        "HVAC Technician",
        "A/C Technician",
        "General Welder",
        "6G Welder (TIG/GTAW)",
        "6G Welder (MIG/SMAW/Argon)",
        "Pipe Fitter",
        "Steel Fixer",
        "Structural Steel Fitter",
        "Structural Steel Fabricator",
        "Painter",
        "Spray Painter",
        "Insulator",
        "Rigger",
        "MEP Foreman",
        "Civil Foreman",
        "Charge Hand",
      ],
      ar: [
        "كهربائي",
        "كهربائي أنظمة التيار الخفيف",
        "سباك",
        "نجار",
        "نجار مسلح",
        "نجار تشطيبات",
        "فني جبس",
        "بناء / مبلط",
        "فني تكييف وتهوية",
        "فني تبريد وتكييف",
        "لحام عام",
        "لحام 6G (TIG/GTAW)",
        "لحام 6G (MIG/SMAW/Argon)",
        "فني تركيب أنابيب",
        "حداد تسليح",
        "فني هياكل حديدية",
        "مصنّع هياكل حديدية",
        "دهان",
        "دهان رش",
        "فني عزل",
        "فني رفع وتحميل (ريجر)",
        "فورمان كهروميكانيك",
        "فورمان مدني",
        "رئيس عمال",
      ],
    },
  },
  {
    id: "hospitality",
    title: { en: "Hospitality Workforce", ar: "كوادر الضيافة" },
    subtitle: {
      en: "Poised, service-oriented personnel trained for hotels, corporate lounges, restaurants, and events.",
      ar: "موظفون مدربون على أعلى مستويات الخدمة للفنادق والمطاعم والفعاليات والمكاتب التنفيذية.",
    },
    badge: { en: "11 Roles", ar: "١١ دوراً" },
    roles: {
      en: [
        "Waiters / Waitresses",
        "Housekeeping Staff",
        "Kitchen Assistants",
        "Baristas",
        "Front Office Staff",
        "Receptionist",
        "Front Desk Executive",
        "Bellboy",
        "Room Attendant",
        "Laundry Staff",
        "Steward",
      ],
      ar: [
        "نُدُل / مضيفون",
        "موظفو تدبير منزلي",
        "مساعدو مطبخ",
        "باريستا",
        "موظفو مكتب أمامي",
        "موظف استقبال",
        "مسؤول استقبال تنفيذي",
        "حامل حقائب",
        "خدمة غرف",
        "موظفو مغسلة",
        "مضيف خدمة طعام",
      ],
    },
  },
  {
    id: "professional",
    title: { en: "Professional Workforce", ar: "الكوادر المهنية والإدارية" },
    subtitle: {
      en: "Qualified site leadership, safety specialists, and administrative professionals supporting project governance.",
      ar: "قيادات ميدانية مؤهلة ومسؤولو سلامة وكوادر إدارية لدعم حوكمة المشاريع.",
    },
    badge: { en: "7 Roles", ar: "٧ أدوار" },
    roles: {
      en: [
        "Site Engineers",
        "Supervisors",
        "Safety Officers",
        "Administrative Staff",
        "HR Personnel",
        "Store Keeper",
        "Time Keeper",
      ],
      ar: [
        "مهندسو موقع",
        "مشرفون",
        "مسؤولو سلامة مهنية",
        "موظفون إداريون",
        "أخصائيو موارد بشرية",
        "أمين مستودع",
        "مراقب دوام",
      ],
    },
  },
  {
    id: "unskilled",
    title: { en: "General & Support", ar: "العمالة المساعدة والدعم" },
    subtitle: {
      en: "Reliable, disciplined general workforce ready for rapid deployment across construction and facilities.",
      ar: "عمالة عامة منضبطة وموثوقة جاهزة للانتشار السريع في مواقع البناء والمرافق.",
    },
    badge: { en: "3 Roles", ar: "٣ أدوار" },
    roles: {
      en: ["General Laborers", "Helpers", "Cleaners"],
      ar: ["عمال عامون", "مساعدون", "عمال نظافة"],
    },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    numeral: "01",
    title: { en: "Client Consultation", ar: "استشارة العميل" },
    desc: { en: "Understanding project scope, timeline, safety standards, and exact workforce requirements.", ar: "فهم نطاق المشروع والجدول الزمني ومعايير السلامة ومتطلبات القوى العاملة." },
  },
  {
    step: 2,
    numeral: "02",
    title: { en: "Strategic Planning", ar: "التخطيط الاستراتيجي" },
    desc: { en: "Structured resource allocation, scheduling, and transparent commercial planning.", ar: "توزيع الموارد وجدولة التنفيذ وإعداد خطة تجارية شفافة." },
  },
  {
    step: 3,
    numeral: "03",
    title: { en: "Sourcing & Verification", ar: "الاستقطاب والتحقق" },
    desc: { en: "Screening candidates, trade testing, documentation checks, and compliance verification.", ar: "فرز المرشحين واختبار المهارات والتأكد من الوثائق والامتثال." },
  },
  {
    step: 4,
    numeral: "04",
    title: { en: "Mobilization & Execution", ar: "التعبئة والتنفيذ" },
    desc: { en: "Rapid deployment, site induction, PPE issuance, and disciplined project execution.", ar: "الانتشار السريع وتجهيز معدات السلامة والبدء المنضبط في التنفيذ." },
  },
  {
    step: 5,
    numeral: "05",
    title: { en: "Supervision & QA", ar: "الإشراف وضمان الجودة" },
    desc: { en: "Dedicated foremen and safety officers maintaining peak workmanship and HSE standards.", ar: "مشرفون ومسؤولو سلامة لضمان أعلى معايير الجودة والسلامة." },
  },
  {
    step: 6,
    numeral: "06",
    title: { en: "Monitoring & Reporting", ar: "المتابعة والتقارير" },
    desc: { en: "Continuous progress tracking, clear client reporting, and swift issue resolution.", ar: "تتبع مستمر للإنجاز وتقارير دورية وحل سريع لأي تحديات." },
  },
  {
    step: 7,
    numeral: "07",
    title: { en: "Delivery & Support", ar: "التسليم والدعم" },
    desc: { en: "On-schedule handover backed by ongoing operational assistance and replacement guarantees.", ar: "التسليم في الموعد مع دعم تشغيلي مستمر وضمان الاستبدال." },
  },
  {
    step: 8,
    numeral: "08",
    title: { en: "Invoicing & Accounts", ar: "الفوترة والحسابات" },
    desc: { en: "Accurate timesheets, transparent billing, and smooth payment reconciliation.", ar: "كشوف حضور دقيقة وفوترة شفافة وإدارة سلسة للمدفوعات." },
  },
];

export const CLIENTS: ClientItem[] = [
  { name: "QD-SBG Construction W.L.L.", sector: { en: "Civil Construction", ar: "البناء المدني" }, monogram: "QD", arSub: "كيو دي – إس بي جي" },
  { name: "Shelter Group", sector: { en: "Contracting & Logistics", ar: "المقاولات واللوجستيات" }, monogram: "SG" },
  { name: "Al Darwish Engineering", sector: { en: "Engineering & Infra", ar: "الهندسة والبنية التحتية" }, monogram: "DE", arSub: "الدرويش للهندسة" },
  { name: "Arabian MEP Contracting", sector: { en: "MEP Engineering", ar: "أعمال كهروميكانيكية" }, monogram: "AM", arSub: "العربية إم إي بي" },
  { name: "Petroserv Limited", sector: { en: "Oil, Gas & Civil", ar: "النفط والغاز والإنشاءات" }, monogram: "PS" },
  { name: "JCC Joint Construction", sector: { en: "General Contracting", ar: "المقاولات العامة" }, monogram: "JC", arSub: "جوينت للإنشاءات" },
  { name: "CTC Qatar", sector: { en: "Industrial & Trade", ar: "الصناعة والتجارة" }, monogram: "CT" },
  { name: "Lusail International", sector: { en: "Development & Support", ar: "التطوير والمشاريع" }, monogram: "LI" },
  { name: "Qatar Building Company", sector: { en: "Construction Group", ar: "البناء القطرية" }, monogram: "QB", arSub: "شركة البناء القطرية" },
];
