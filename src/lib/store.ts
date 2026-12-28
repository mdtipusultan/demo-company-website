export type QuoteStatus = "New" | "Contacted" | "Quoted" | "Closed";
export type CandidateStatus = "New" | "Shortlisted" | "Interviewed" | "Hired";

export interface QuoteLead {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  category: string;
  roleDetail: string;
  headcount: string;
  location: string;
  message: string;
  status: QuoteStatus;
  createdAt: string;
}

export interface CandidateApplication {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  category: string;
  trade: string;
  experienceYears: string;
  nationality: string;
  cvFileName: string;
  notes: string;
  status: CandidateStatus;
  createdAt: string;
}

const QUOTES_KEY = "echopowergy_quotes_v1";
const CANDIDATES_KEY = "echopowergy_candidates_v1";

const SEED_QUOTES: QuoteLead[] = [
  {
    id: "QT-2026-104",
    companyName: "Al Darwish Engineering",
    contactName: "Tariq Al-Mansoor",
    email: "t.mansoor@aldarwish-demo.qa",
    phone: "+974 5512 4489",
    category: "Skilled Workforce",
    roleDetail: "6G Welder (TIG/GTAW) & Pipe Fitter",
    headcount: "25",
    location: "Lusail Marina Site",
    message: "Immediate mobilization required for 6-month mechanical package.",
    status: "Quoted",
    createdAt: "2026-12-26",
  },
  {
    id: "QT-2026-103",
    companyName: "Arabian MEP Contracting",
    contactName: "Nasser Khalid",
    email: "procurement@arabianmep-demo.qa",
    phone: "+974 3349 8810",
    category: "Mechanical Systems",
    roleDetail: "HVAC Technicians & Electricians",
    headcount: "18",
    location: "West Bay, Doha",
    message: "Commercial tower fit-out phase starting January 2027.",
    status: "Contacted",
    createdAt: "2026-12-24",
  },
  {
    id: "QT-2026-102",
    companyName: "Pearl Grand Hospitality Group",
    contactName: "Elena Kovacs",
    email: "hr@pearlgrand-demo.qa",
    phone: "+974 6621 0934",
    category: "Hospitality Workforce",
    roleDetail: "Waiters, Baristas & Housekeeping",
    headcount: "32",
    location: "The Pearl-Qatar",
    message: "Event season & ongoing hotel lounge staffing request.",
    status: "New",
    createdAt: "2026-12-27",
  },
];

const SEED_CANDIDATES: CandidateApplication[] = [
  {
    id: "CV-2026-209",
    fullName: "Md. Rafiqul Islam",
    email: "rafiq.welder@example.com",
    phone: "+974 7701 3342",
    category: "Skilled Workforce",
    trade: "6G Welder (TIG/GTAW)",
    experienceYears: "8",
    nationality: "Bangladesh",
    cvFileName: "Rafiqul_Islam_6G_Welder_CV.pdf",
    notes: "Aramco & Qatargas experience, valid QID.",
    status: "Shortlisted",
    createdAt: "2026-12-26",
  },
  {
    id: "CV-2026-208",
    fullName: "Sanjay Kumar",
    email: "sanjay.hvac@example.com",
    phone: "+974 5042 9918",
    category: "Skilled Workforce",
    trade: "HVAC Technician",
    experienceYears: "6",
    nationality: "India",
    cvFileName: "Sanjay_Kumar_HVAC_2026.pdf",
    notes: "Chiller maintenance & ducting experience in Doha.",
    status: "Interviewed",
    createdAt: "2026-12-25",
  },
  {
    id: "CV-2026-207",
    fullName: "Amina Benali",
    email: "amina.hospitality@example.com",
    phone: "+974 3019 4421",
    category: "Hospitality Workforce",
    trade: "Front Desk Executive",
    experienceYears: "5",
    nationality: "Morocco",
    cvFileName: "Amina_Benali_Hospitality.pdf",
    notes: "Fluent in Arabic, English, and French.",
    status: "New",
    createdAt: "2026-12-28",
  },
];

export function loadQuotes(): QuoteLead[] {
  if (typeof window === "undefined") return SEED_QUOTES;
  try {
    const raw = window.localStorage.getItem(QUOTES_KEY);
    if (!raw) {
      window.localStorage.setItem(QUOTES_KEY, JSON.stringify(SEED_QUOTES));
      return SEED_QUOTES;
    }
    return JSON.parse(raw) as QuoteLead[];
  } catch {
    return SEED_QUOTES;
  }
}

export function saveQuotes(list: QuoteLead[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(QUOTES_KEY, JSON.stringify(list));
}

export function addQuote(entry: Omit<QuoteLead, "id" | "status" | "createdAt">): QuoteLead {
  const existing = loadQuotes();
  const nextNum = 105 + existing.length;
  const created: QuoteLead = {
    ...entry,
    id: `QT-2026-${nextNum}`,
    status: "New",
    createdAt: new Date().toISOString().slice(0, 10),
  };
  saveQuotes([created, ...existing]);
  return created;
}

export function loadCandidates(): CandidateApplication[] {
  if (typeof window === "undefined") return SEED_CANDIDATES;
  try {
    const raw = window.localStorage.getItem(CANDIDATES_KEY);
    if (!raw) {
      window.localStorage.setItem(CANDIDATES_KEY, JSON.stringify(SEED_CANDIDATES));
      return SEED_CANDIDATES;
    }
    return JSON.parse(raw) as CandidateApplication[];
  } catch {
    return SEED_CANDIDATES;
  }
}

export function saveCandidates(list: CandidateApplication[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CANDIDATES_KEY, JSON.stringify(list));
}

export function addCandidate(
  entry: Omit<CandidateApplication, "id" | "status" | "createdAt">
): CandidateApplication {
  const existing = loadCandidates();
  const nextNum = 210 + existing.length;
  const created: CandidateApplication = {
    ...entry,
    id: `CV-2026-${nextNum}`,
    status: "New",
    createdAt: new Date().toISOString().slice(0, 10),
  };
  saveCandidates([created, ...existing]);
  return created;
}
