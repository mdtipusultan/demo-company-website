"use client";

import React, { useEffect, useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  Cog,
  Layers,
  Compass,
  Wrench,
  ShieldCheck,
  Search,
  Download,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Globe,
  Menu,
  X,
  CheckCircle2,
  Upload,
  Send,
  MessageCircle,
  Sparkles,
  ChevronRight,
  Move3d,
} from "lucide-react";
import {
  COMPANY_INFO,
  UI_COPY,
  SERVICES,
  MANPOWER_CATEGORIES,
  PROCESS_STEPS,
  CLIENTS,
  type Lang,
  type ServiceItem,
} from "@/lib/content";
import TiltCard3D from "./TiltCard3D";
import CompetitorEdgeSections from "./CompetitorEdgeSections";
import { ClassicalReveal, BrassDivider, AnimatedCounter, ScrollProgressBrass, CLASSICAL_EASE } from "./ClassicalMotion";

const DohaSkyline3D = dynamic(() => import("./DohaSkyline3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-sm border border-[#C8A15A]/30 bg-[#06281c]">
      <span className="text-xs tracking-[0.2em] text-[#E2C890] uppercase">Loading 3D Skyline...</span>
    </div>
  ),
});

const AmbientMonolith3D = dynamic(() => import("./AmbientMonolith3D"), {
  ssr: false,
  loading: () => (
    <div className="h-[400px] w-full rounded-sm border border-[#C8A15A]/30 bg-[#052319]" />
  ),
});

function ServiceIcon({ icon, className }: { icon: ServiceItem["icon"]; className?: string }) {
  switch (icon) {
    case "building":
      return <Building2 className={className} />;
    case "cog":
      return <Cog className={className} />;
    case "layers":
      return <Layers className={className} />;
    case "compass":
      return <Compass className={className} />;
    case "wrench":
      return <Wrench className={className} />;
    case "shield":
      return <ShieldCheck className={className} />;
  }
}

export default function EchoPowergySite() {
  const [lang, setLang] = useState<Lang>("en");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCat, setActiveCat] = useState<string>("skilled");
  const [roleSearch, setRoleSearch] = useState("");
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Quote Form State
  const [quoteForm, setQuoteForm] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    category: "Skilled Workforce",
    roleDetail: "",
    headcount: "10",
    location: "Doha, Qatar",
    message: "",
  });
  const [quoteDone, setQuoteDone] = useState<{ waUrl: string; mailUrl: string; company: string } | null>(null);

  // Careers CV Form State
  const [cvForm, setCvForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    category: "Skilled Workforce",
    trade: "",
    experienceYears: "",
    nationality: "",
    cvFileName: "",
    notes: "",
  });
  const [cvDone, setCvDone] = useState<{ waUrl: string; mailUrl: string; name: string } | null>(null);

  const isRTL = lang === "ar";

  useEffect(() => {
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [isRTL, lang]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentManpower = useMemo(
    () => MANPOWER_CATEGORIES.find((c) => c.id === activeCat) || MANPOWER_CATEGORIES[0],
    [activeCat]
  );

  const filteredRoles = useMemo(() => {
    const list = currentManpower.roles[lang];
    const q = roleSearch.trim().toLowerCase();
    if (!q) return list;
    return list.filter((r) => r.toLowerCase().includes(q));
  }, [currentManpower, lang, roleSearch]);

  const jumpToQuote = (category: string, roleDetail = "") => {
    setQuoteForm((prev) => ({ ...prev, category, roleDetail }));
    setQuoteDone(null);
    const el = document.getElementById("quote");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const summary = [
      `New Quotation Inquiry — ECHOPOWERGY`,
      `Company: ${quoteForm.companyName}`,
      `Contact: ${quoteForm.contactName}`,
      `Email: ${quoteForm.email}`,
      `Phone: ${quoteForm.phone}`,
      `Category: ${quoteForm.category}`,
      quoteForm.roleDetail ? `Role/Scope: ${quoteForm.roleDetail}` : "",
      `Headcount: ${quoteForm.headcount}`,
      `Location: ${quoteForm.location}`,
      quoteForm.message ? `Brief: ${quoteForm.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(summary)}`;
    const mailUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
      `Quotation Request — ${quoteForm.companyName}`
    )}&body=${encodeURIComponent(summary)}`;

    setQuoteDone({ waUrl, mailUrl, company: quoteForm.companyName });
  };

  const handleCvSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const summary = [
      `New Job Application — ECHOPOWERGY`,
      `Name: ${cvForm.fullName}`,
      `Email: ${cvForm.email}`,
      `Phone: ${cvForm.phone}`,
      `Category: ${cvForm.category}`,
      `Trade/Position: ${cvForm.trade}`,
      cvForm.experienceYears ? `Experience: ${cvForm.experienceYears} yrs` : "",
      cvForm.nationality ? `Nationality: ${cvForm.nationality}` : "",
      cvForm.cvFileName ? `Attached CV: ${cvForm.cvFileName}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(summary)}`;
    const mailUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
      `Job Application — ${cvForm.fullName} (${cvForm.trade})`
    )}&body=${encodeURIComponent(summary)}`;

    setCvDone({ waUrl, mailUrl, name: cvForm.fullName });
  };

  const navItems = [
    { href: "#about", label: UI_COPY.nav.about[lang] },
    { href: "#services", label: UI_COPY.nav.services[lang] },
    { href: "#manpower", label: UI_COPY.nav.manpower[lang] },
    { href: "#projects", label: UI_COPY.nav.projects[lang] },
    { href: "#team", label: UI_COPY.nav.team[lang] },
    { href: "#faq", label: UI_COPY.nav.faq[lang] },
    { href: "#careers", label: UI_COPY.nav.careers[lang] },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1A231F] relative">
      <ScrollProgressBrass />
      {/* ============================================================
          CLASSICAL NAVIGATION HEADER
         ============================================================ */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#052319]/95 backdrop-blur-md border-b border-[#C8A15A]/30 shadow-lg py-3"
            : "bg-gradient-to-b from-[#052319]/85 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Brand Emblem */}
          <a href="#top" className="group flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-sm border border-[#C8A15A]/60 bg-[#0B4B34]/70">
              <span className="font-serif-display text-lg font-bold tracking-wider text-[#E2C890]">
                EP
              </span>
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#B86842]" />
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-1 font-serif-display text-lg font-bold tracking-[0.14em] text-white sm:text-xl">
                ECHO<span className="text-[#E2C890]">POWERGY</span>
              </div>
              <div className="text-[9px] tracking-[0.22em] text-[#C8A15A]/90 uppercase">
                {lang === "en" ? "DOHA • QATAR" : "الدوحة • قطر"}
              </div>
            </div>
          </a>

          {/* Desktop Links */}
          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium tracking-[0.14em] text-[#E6ECE9]/85 uppercase transition-colors hover:text-[#E2C890]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="flex items-center gap-1.5 rounded-sm border border-[#C8A15A]/45 px-3 py-1.5 text-xs font-medium text-[#E2C890] transition hover:border-[#E2C890] hover:bg-[#C8A15A]/10"
              aria-label="Toggle Language"
            >
              <Globe className="h-3.5 w-3.5" />
              {lang === "en" ? "العربية" : "EN"}
            </button>
            <a
              href="#quote"
              className="rounded-sm bg-[#C8A15A] px-5 py-1.5 text-xs font-semibold tracking-[0.1em] text-[#052319] uppercase transition hover:bg-[#E2C890]"
            >
              {UI_COPY.nav.contact[lang]}
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="rounded-sm border border-[#C8A15A]/50 px-2.5 py-1 text-xs font-medium text-[#E2C890]"
            >
              {lang === "en" ? "AR" : "EN"}
            </button>
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="rounded-sm border border-white/20 p-1.5 text-white"
              aria-label="Menu"
            >
              {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-[#C8A15A]/25 bg-[#052319] lg:hidden"
            >
              <div className="flex flex-col gap-3 px-6 py-5">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenu(false)}
                    className="border-b border-white/10 pb-2 text-sm tracking-[0.1em] text-white/90 uppercase"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="mt-2 flex gap-3">
                  <a
                    href="#quote"
                    onClick={() => setMobileMenu(false)}
                    className="flex-1 rounded-sm bg-[#C8A15A] py-2.5 text-center text-xs font-semibold text-[#052319] uppercase"
                  >
                    {UI_COPY.nav.contact[lang]}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ============================================================
          HERO SECTION — SPLIT 3D INTERACTIVE DOHA SKYLINE DIORAMA
         ============================================================ */}
      <section
        id="top"
        className="bg-emerald-grid relative flex min-h-screen items-center overflow-hidden bg-[#052319] pt-24 pb-16"
      >
        {/* Subtle luminous ambient halos */}
        <div className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#C8A15A]/15 blur-[110px]" />
        <div className="pointer-events-none absolute bottom-0 left-10 h-80 w-80 rounded-full bg-[#0E6B49]/25 blur-[100px]" />
        <div className="pointer-events-none absolute inset-6 hidden border border-[#C8A15A]/15 lg:block" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Classical Copy */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: CLASSICAL_EASE }}
                className="mb-6 inline-flex items-center gap-3 border-b border-[#C8A15A]/55 pb-2"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#E2C890]" />
                <span className="text-[11px] font-medium tracking-[0.28em] text-[#E2C890] uppercase">
                  {UI_COPY.hero.eyebrow[lang]}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.1, ease: CLASSICAL_EASE }}
                className="font-serif-display text-5xl font-semibold leading-[1.06] tracking-tight text-white sm:text-6xl xl:text-[70px]"
              >
                {UI_COPY.hero.headlineTop[lang]}
                <span className="mt-1 block italic font-normal text-[#F0CE84]">
                  {UI_COPY.hero.headlineAccent[lang]}
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.22, ease: CLASSICAL_EASE }}
                className="mt-6 max-w-xl text-base leading-relaxed text-[#D8E2DD]/95 sm:text-lg"
              >
                {UI_COPY.hero.subcopy[lang]}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.34, ease: CLASSICAL_EASE }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#quote"
                  className="group inline-flex items-center gap-2 rounded-sm bg-[#C8A15A] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#052319] uppercase shadow-[0_12px_30px_-8px_rgba(200,161,90,0.55)] transition hover:bg-[#F0CE84]"
                >
                  {UI_COPY.hero.ctaPrimary[lang]}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={COMPANY_INFO.pdfPath}
                  download
                  className="inline-flex items-center gap-2 rounded-sm border border-[#C8A15A]/60 bg-[#052319]/60 px-6 py-3.5 text-xs font-medium tracking-[0.14em] text-[#F0CE84] uppercase backdrop-blur-sm transition hover:bg-[#C8A15A]/15"
                >
                  <Download className="h-4 w-4" />
                  {UI_COPY.hero.ctaSecondary[lang]}
                </a>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.55 }}
                className="mt-8 font-serif-display text-sm italic tracking-[0.12em] text-[#E2C890]/85"
              >
                “{COMPANY_INFO.tagline[lang]}”
              </motion.p>
            </div>

            {/* Right Interactive 3D Doha Skyline Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.0, delay: 0.18, ease: CLASSICAL_EASE }}
              className="lg:col-span-6"
            >
              <div className="relative h-[430px] w-full overflow-hidden rounded-sm border-2 border-[#C8A15A]/55 bg-[#06281c] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.75)] sm:h-[510px] lg:h-[545px]">
                {/* Double classical brass inner border */}
                <div className="pointer-events-none absolute inset-2.5 z-10 border border-[#C8A15A]/25" />

                {/* Top corner classical tag */}
                <div className="pointer-events-none absolute left-5 top-5 z-20 flex items-center gap-2 border border-[#C8A15A]/45 bg-[#052319]/80 px-3 py-1 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#45cf98] animate-pulse" />
                  <span className="text-[10px] font-medium tracking-[0.2em] text-[#F0CE84] uppercase">
                    {lang === "en" ? "DOHA WEST BAY • 3D MODEL" : "خليج الدوحة • نموذج ثلاثي الأبعاد"}
                  </span>
                </div>

                <DohaSkyline3D />

                {/* Bottom drag badge */}
                <div className="pointer-events-none absolute bottom-5 inset-x-0 z-20 flex justify-center">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A15A]/50 bg-[#052319]/85 px-4 py-1.5 text-[10px] font-medium tracking-[0.2em] text-[#F0CE84] uppercase backdrop-blur-md">
                    <Move3d className="h-3.5 w-3.5" />
                    {lang === "en" ? "Drag to Rotate 360°" : "اسحب للتدوير ٣٦٠°"}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Floating Classical KPI Bar */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.5, ease: CLASSICAL_EASE }}
            className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-[#C8A15A]/35 bg-[#C8A15A]/25 backdrop-blur-md sm:grid-cols-4"
          >
            {UI_COPY.stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-[#052319]/90 px-6 py-5 text-center transition hover:bg-[#093525]"
              >
                <div className="font-serif-display text-3xl font-semibold text-[#F0CE84] sm:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-1 text-[11px] font-medium tracking-[0.18em] text-[#DCE6E1]/85 uppercase">
                  {stat.label[lang]}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================
          HERITAGE / ABOUT US + 3D MONOLITH
         ============================================================ */}
      <section id="about" className="bg-classical-grid relative py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <ClassicalReveal>
                <span className="text-[11px] font-semibold tracking-[0.26em] text-[#B86842] uppercase">
                  {UI_COPY.about.eyebrow[lang]}
                </span>
                <h2 className="mt-3 font-serif-display text-4xl font-semibold leading-tight text-[#052319] sm:text-5xl">
                  {UI_COPY.about.title[lang]}
                </h2>
                <BrassDivider className="my-6 max-w-xs" />
                <p className="text-base leading-relaxed text-[#42504A] sm:text-lg">
                  {UI_COPY.about.lead[lang]}
                </p>
              </ClassicalReveal>

              {/* Vision & Mission Double-Framed Classical Cards */}
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                <ClassicalReveal delay={0.1}>
                  <TiltCard3D intensity={5} className="h-full rounded-sm">
                    <div className="h-full rounded-sm border border-[#DDD3BF] bg-white p-7 shadow-sm">
                      <div className="mb-3 text-[10px] font-semibold tracking-[0.24em] text-[#C8A15A] uppercase">
                        I • {UI_COPY.about.visionTitle[lang]}
                      </div>
                      <p className="text-sm leading-relaxed text-[#42504A]">
                        {UI_COPY.about.visionText[lang]}
                      </p>
                    </div>
                  </TiltCard3D>
                </ClassicalReveal>

                <ClassicalReveal delay={0.18}>
                  <TiltCard3D intensity={5} className="h-full rounded-sm">
                    <div className="h-full rounded-sm border border-[#DDD3BF] bg-white p-7 shadow-sm">
                      <div className="mb-3 text-[10px] font-semibold tracking-[0.24em] text-[#B86842] uppercase">
                        II • {UI_COPY.about.missionTitle[lang]}
                      </div>
                      <p className="text-sm leading-relaxed text-[#42504A]">
                        {UI_COPY.about.missionText[lang]}
                      </p>
                    </div>
                  </TiltCard3D>
                </ClassicalReveal>
              </div>
            </div>

            {/* Right 3D Architectural Monolith */}
            <div className="lg:col-span-5">
              <ClassicalReveal delay={0.15}>
                <AmbientMonolith3D />
                <div className="mt-6 rounded-sm border border-[#DDD3BF] bg-[#052319] p-6 text-white shadow-lg">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#E2C890] uppercase">
                    <ShieldCheck className="h-4 w-4 text-[#C8A15A]" />
                    {UI_COPY.about.hseTitle[lang]}
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#D8E2DD]">
                    {UI_COPY.about.hsePoints[lang].map((pt, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8A15A]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ClassicalReveal>
            </div>
          </div>

          {/* Why Choose Us Classical Strip */}
          <ClassicalReveal delay={0.1} className="mt-20 border-t border-[#DDD3BF] pt-14">
            <h3 className="text-center font-serif-display text-3xl font-semibold text-[#052319]">
              {UI_COPY.about.whyChooseTitle[lang]}
            </h3>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {UI_COPY.about.whyChoose[lang].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 rounded-sm border border-[#DDD3BF]/80 bg-white/80 p-5 transition hover:border-[#C8A15A]"
                >
                  <span className="font-serif-display text-xl font-semibold text-[#C8A15A]">
                    0{idx + 1}
                  </span>
                  <p className="text-sm font-medium leading-relaxed text-[#25312C]">{item}</p>
                </div>
              ))}
            </div>
          </ClassicalReveal>
        </div>
      </section>

      {/* ============================================================
          CORE CONTRACTING SERVICES — 3D TILT CARDS
         ============================================================ */}
      <section
        id="services"
        className="bg-emerald-grid relative overflow-hidden bg-[#052319] py-24 text-white sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ClassicalReveal className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-semibold tracking-[0.28em] text-[#E2C890] uppercase">
              {UI_COPY.servicesSection.eyebrow[lang]}
            </span>
            <h2 className="mt-3 font-serif-display text-4xl font-semibold text-white sm:text-5xl">
              {UI_COPY.servicesSection.title[lang]}
            </h2>
            <BrassDivider className="mx-auto my-6 max-w-xs" />
            <p className="text-sm leading-relaxed text-[#D0DCD6] sm:text-base">
              {UI_COPY.servicesSection.subtitle[lang]}
            </p>
          </ClassicalReveal>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((srv, idx) => (
              <ClassicalReveal key={srv.id} delay={idx * 0.06}>
                <TiltCard3D intensity={7} className="h-full rounded-sm">
                  <button
                    type="button"
                    onClick={() => setSelectedService(srv)}
                    className="group flex h-full w-full flex-col justify-between rounded-sm border border-[#C8A15A]/30 bg-[#082E21]/90 p-8 text-start transition-all hover:border-[#E2C890]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-serif-display text-3xl font-semibold italic text-[#C8A15A]">
                          {srv.numeral}
                        </span>
                        <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#C8A15A]/40 bg-[#052319] text-[#E2C890] transition group-hover:bg-[#C8A15A] group-hover:text-[#052319]">
                          <ServiceIcon icon={srv.icon} className="h-5 w-5" />
                        </div>
                      </div>
                      <h3 className="mt-6 font-serif-display text-2xl font-semibold text-white">
                        {srv.title[lang]}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#C9D6D0]">
                        {srv.summary[lang]}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center gap-1.5 border-t border-white/10 pt-4 text-xs font-medium tracking-[0.16em] text-[#E2C890] uppercase">
                      <span>{lang === "en" ? "Explore Scope" : "استعرض النطاق"}</span>
                      <ChevronRight className={`h-3.5 w-3.5 transition-transform group-hover:translate-x-1 ${isRTL ? "rotate-180" : ""}`} />
                    </div>
                  </button>
                </TiltCard3D>
              </ClassicalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#052319]/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.3, ease: CLASSICAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-sm border border-[#C8A15A]/60 bg-[#FAF8F3] p-8 shadow-2xl"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute right-4 top-4 rounded-sm border border-[#DDD3BF] p-1.5 text-[#1A231F] hover:border-[#0B4B34]"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="font-serif-display text-sm tracking-[0.25em] text-[#B86842] uppercase">
                {selectedService.numeral} • {lang === "en" ? "SERVICE SCOPE" : "نطاق الخدمة"}
              </div>
              <h3 className="mt-2 font-serif-display text-3xl font-semibold text-[#052319]">
                {selectedService.title[lang]}
              </h3>
              <BrassDivider className="my-4" />
              <p className="text-sm leading-relaxed text-[#42504A]">
                {selectedService.summary[lang]}
              </p>
              <ul className="mt-5 space-y-2.5">
                {selectedService.details[lang].map((d, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-sm font-medium text-[#1A231F]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0B4B34]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => {
                  const title = selectedService.title.en;
                  setSelectedService(null);
                  jumpToQuote(title);
                }}
                className="mt-7 w-full rounded-sm bg-[#052319] py-3 text-xs font-semibold tracking-[0.16em] text-[#E2C890] uppercase transition hover:bg-[#0B4B34]"
              >
                {lang === "en" ? "Request Quotation for This Service" : "اطلب عرض سعر لهذه الخدمة"}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============================================================
          MANPOWER SOLUTIONS EXPLORER
         ============================================================ */}
      <section id="manpower" className="bg-classical-grid py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ClassicalReveal className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-semibold tracking-[0.28em] text-[#B86842] uppercase">
              {UI_COPY.manpowerSection.eyebrow[lang]}
            </span>
            <h2 className="mt-3 font-serif-display text-4xl font-semibold text-[#052319] sm:text-5xl">
              {UI_COPY.manpowerSection.title[lang]}
            </h2>
            <BrassDivider className="mx-auto my-6 max-w-xs" />
            <p className="text-sm leading-relaxed text-[#42504A] sm:text-base">
              {UI_COPY.manpowerSection.subtitle[lang]}
            </p>
          </ClassicalReveal>

          {/* Animated Classical Category Tabs */}
          <div className="mt-12 flex flex-wrap justify-center gap-2 border-b border-[#DDD3BF] pb-4">
            {MANPOWER_CATEGORIES.map((cat) => {
              const active = cat.id === activeCat;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCat(cat.id);
                    setRoleSearch("");
                  }}
                  className={`relative rounded-sm px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase transition ${
                    active ? "text-[#FAF8F3]" : "text-[#42504A] hover:text-[#052319]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="manpowerTabPill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-sm bg-[#052319]"
                    />
                  )}
                  <span className="relative z-10">{cat.title[lang]}</span>
                </button>
              );
            })}
          </div>

          {/* Search & Category Banner */}
          <div className="mt-8 rounded-sm border border-[#DDD3BF] bg-white p-6 shadow-sm sm:p-10">
            <div className="flex flex-col justify-between gap-6 border-b border-[#EFEAE0] pb-6 md:flex-row md:items-center">
              <div>
                <div className="inline-block rounded-sm bg-[#F2ECE0] px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#0B4B34] uppercase">
                  {currentManpower.badge[lang]}
                </div>
                <h3 className="mt-2 font-serif-display text-3xl font-semibold text-[#052319]">
                  {currentManpower.title[lang]}
                </h3>
                <p className="mt-1 max-w-xl text-sm text-[#526059]">
                  {currentManpower.subtitle[lang]}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526059]" />
                  <input
                    type="text"
                    value={roleSearch}
                    onChange={(e) => setRoleSearch(e.target.value)}
                    placeholder={UI_COPY.manpowerSection.searchPlaceholder[lang]}
                    className="w-full rounded-sm border border-[#DDD3BF] bg-[#FAF8F3] py-2.5 pl-9 pr-4 text-sm text-[#1A231F] outline-none transition focus:border-[#0B4B34] sm:w-64"
                  />
                </div>
                <button
                  onClick={() => jumpToQuote(currentManpower.title.en)}
                  className="rounded-sm bg-[#C8A15A] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#052319] uppercase transition hover:bg-[#E2C890]"
                >
                  {UI_COPY.manpowerSection.requestBtn[lang]}
                </button>
              </div>
            </div>

            {/* Role Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCat + roleSearch}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mt-7 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
              >
                {filteredRoles.map((role) => (
                  <button
                    key={role}
                    onClick={() => jumpToQuote(currentManpower.title.en, role)}
                    className="group flex items-center justify-between rounded-sm border border-[#E5DEC9] bg-[#FAF8F3] px-4 py-3 text-start text-sm font-medium text-[#1A231F] transition hover:border-[#0B4B34] hover:bg-[#052319] hover:text-[#E2C890]"
                  >
                    <span>{role}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-40 transition group-hover:opacity-100" />
                  </button>
                ))}
                {filteredRoles.length === 0 && (
                  <p className="col-span-full py-8 text-center text-sm text-[#526059]">
                    {lang === "en" ? "No matching roles found." : "لم يتم العثور على تخصصات مطابقة."}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ============================================================
          8-STEP CLASSICAL PROCESS TIMELINE
         ============================================================ */}
      <section id="process" className="bg-emerald-grid bg-[#052319] py-24 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ClassicalReveal className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-semibold tracking-[0.28em] text-[#E2C890] uppercase">
              {UI_COPY.processSection.eyebrow[lang]}
            </span>
            <h2 className="mt-3 font-serif-display text-4xl font-semibold text-white sm:text-5xl">
              {UI_COPY.processSection.title[lang]}
            </h2>
            <BrassDivider className="mx-auto my-6 max-w-xs" />
            <p className="text-sm leading-relaxed text-[#D0DCD6] sm:text-base">
              {UI_COPY.processSection.subtitle[lang]}
            </p>
          </ClassicalReveal>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((st, idx) => (
              <ClassicalReveal key={st.step} delay={idx * 0.05}>
                <TiltCard3D intensity={5} className="h-full rounded-sm">
                  <div className="relative h-full rounded-sm border border-[#C8A15A]/25 bg-[#082E21]/85 p-6 transition hover:border-[#C8A15A]">
                    <div className="flex items-center justify-between">
                      <span className="font-serif-display text-4xl font-semibold text-[#C8A15A]/90">
                        {st.numeral}
                      </span>
                      <span className="h-[1px] w-10 bg-[#C8A15A]/50" />
                    </div>
                    <h3 className="mt-5 font-serif-display text-xl font-semibold text-white">
                      {st.title[lang]}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#C9D6D0]">
                      {st.desc[lang]}
                    </p>
                  </div>
                </TiltCard3D>
              </ClassicalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          TRUSTED CLIENTS HALL
         ============================================================ */}
      <section id="clients" className="bg-[#F2ECE0] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ClassicalReveal className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-semibold tracking-[0.28em] text-[#B86842] uppercase">
              {UI_COPY.clientsSection.eyebrow[lang]}
            </span>
            <h2 className="mt-3 font-serif-display text-4xl font-semibold text-[#052319] sm:text-5xl">
              {UI_COPY.clientsSection.title[lang]}
            </h2>
            <BrassDivider className="mx-auto my-6 max-w-xs" />
            <p className="text-sm leading-relaxed text-[#42504A] sm:text-base">
              {UI_COPY.clientsSection.subtitle[lang]}
            </p>
          </ClassicalReveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CLIENTS.map((client, idx) => (
              <ClassicalReveal key={client.name} delay={idx * 0.04}>
                <TiltCard3D intensity={5} className="rounded-sm">
                  <div className="flex items-center gap-4 rounded-sm border border-[#DDD3BF] bg-[#FAF8F3] p-6 shadow-sm transition hover:border-[#C8A15A]">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm border border-[#C8A15A]/50 bg-[#052319] font-serif-display text-xl font-semibold tracking-wider text-[#E2C890]">
                      {client.monogram}
                    </div>
                    <div>
                      <h3 className="font-serif-display text-lg font-semibold leading-snug text-[#052319]">
                        {client.name}
                      </h3>
                      <p className="text-[11px] font-medium tracking-[0.14em] text-[#B86842] uppercase">
                        {client.sector[lang]}
                      </p>
                    </div>
                  </div>
                </TiltCard3D>
              </ClassicalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          COMPETITOR-EDGE SECTIONS: PROJECTS, TEAM, TESTIMONIALS, FAQ, NEWS
         ============================================================ */}
      <CompetitorEdgeSections lang={lang} onQuoteClick={jumpToQuote} />

      {/* ============================================================
          CAREERS & ONLINE CV PORTAL (PREMIUM)
         ============================================================ */}
      <section id="careers" className="bg-classical-grid py-24 sm:py-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <ClassicalReveal className="text-center">
            <span className="text-[11px] font-semibold tracking-[0.28em] text-[#B86842] uppercase">
              {UI_COPY.careersSection.eyebrow[lang]}
            </span>
            <h2 className="mt-3 font-serif-display text-4xl font-semibold text-[#052319] sm:text-5xl">
              {UI_COPY.careersSection.title[lang]}
            </h2>
            <BrassDivider className="mx-auto my-6 max-w-xs" />
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#42504A] sm:text-base">
              {UI_COPY.careersSection.subtitle[lang]}
            </p>
          </ClassicalReveal>

          <ClassicalReveal delay={0.1}>
            <div className="mt-12 rounded-sm border border-[#DDD3BF] bg-white p-7 shadow-lg sm:p-10">
              {cvDone ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#0B4B34]" />
                  <h3 className="mt-4 font-serif-display text-3xl font-semibold text-[#052319]">
                    {lang === "en" ? "Application Ready to Send" : "طلبك جاهز للإرسال"}
                  </h3>
                  <p className="mt-2 text-sm text-[#526059]">
                    {lang === "en"
                      ? `Thank you, ${cvDone.name}. Send your application directly to our HR desk via WhatsApp or Email below.`
                      : `شكراً لك ${cvDone.name}. أرسل طلبك مباشرة إلى قسم الموارد البشرية عبر واتساب أو البريد الإلكتروني.`}
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={cvDone.waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm bg-[#0B4B34] px-5 py-2.5 text-xs font-semibold uppercase text-[#E2C890] hover:bg-[#052319]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {lang === "en" ? "Send via WhatsApp" : "إرسال عبر واتساب"}
                    </a>
                    <a
                      href={cvDone.mailUrl}
                      className="inline-flex items-center gap-2 rounded-sm bg-[#C8A15A] px-5 py-2.5 text-xs font-semibold uppercase text-[#052319] hover:bg-[#E2C890]"
                    >
                      <Mail className="h-4 w-4" />
                      {lang === "en" ? "Send via Email" : "إرسال عبر البريد"}
                    </a>
                    <button
                      onClick={() => setCvDone(null)}
                      className="rounded-sm border border-[#DDD3BF] px-5 py-2.5 text-xs font-semibold uppercase text-[#42504A]"
                    >
                      {lang === "en" ? "Edit / New" : "تعديل"}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCvSubmit} className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-[#42504A] uppercase">
                      {lang === "en" ? "Full Name *" : "الاسم الكامل *"}
                    </label>
                    <input
                      required
                      type="text"
                      value={cvForm.fullName}
                      onChange={(e) => setCvForm({ ...cvForm, fullName: e.target.value })}
                      className="w-full rounded-sm border border-[#DDD3BF] bg-[#FAF8F3] px-4 py-2.5 text-sm outline-none focus:border-[#0B4B34]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-[#42504A] uppercase">
                      {lang === "en" ? "Email Address *" : "البريد الإلكتروني *"}
                    </label>
                    <input
                      required
                      type="email"
                      value={cvForm.email}
                      onChange={(e) => setCvForm({ ...cvForm, email: e.target.value })}
                      className="w-full rounded-sm border border-[#DDD3BF] bg-[#FAF8F3] px-4 py-2.5 text-sm outline-none focus:border-[#0B4B34]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-[#42504A] uppercase">
                      {lang === "en" ? "Phone / WhatsApp *" : "رقم الهاتف / واتساب *"}
                    </label>
                    <input
                      required
                      type="tel"
                      value={cvForm.phone}
                      onChange={(e) => setCvForm({ ...cvForm, phone: e.target.value })}
                      className="w-full rounded-sm border border-[#DDD3BF] bg-[#FAF8F3] px-4 py-2.5 text-sm outline-none focus:border-[#0B4B34]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-[#42504A] uppercase">
                      {lang === "en" ? "Workforce Category" : "فئة العمل"}
                    </label>
                    <select
                      value={cvForm.category}
                      onChange={(e) => setCvForm({ ...cvForm, category: e.target.value })}
                      className="w-full rounded-sm border border-[#DDD3BF] bg-[#FAF8F3] px-4 py-2.5 text-sm outline-none focus:border-[#0B4B34]"
                    >
                      {MANPOWER_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.title.en}>
                          {c.title[lang]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-[#42504A] uppercase">
                      {lang === "en" ? "Specific Trade / Position *" : "المهنة / الوظيفة *"}
                    </label>
                    <input
                      required
                      type="text"
                      placeholder={lang === "en" ? "e.g., 6G Welder, Barista, Safety Officer" : "مثال: لحام 6G، باريستا، مسؤول سلامة"}
                      value={cvForm.trade}
                      onChange={(e) => setCvForm({ ...cvForm, trade: e.target.value })}
                      className="w-full rounded-sm border border-[#DDD3BF] bg-[#FAF8F3] px-4 py-2.5 text-sm outline-none focus:border-[#0B4B34]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-[#42504A] uppercase">
                        {lang === "en" ? "Experience (Yrs)" : "سنوات الخبرة"}
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={cvForm.experienceYears}
                        onChange={(e) => setCvForm({ ...cvForm, experienceYears: e.target.value })}
                        className="w-full rounded-sm border border-[#DDD3BF] bg-[#FAF8F3] px-4 py-2.5 text-sm outline-none focus:border-[#0B4B34]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-[#42504A] uppercase">
                        {lang === "en" ? "Nationality" : "الجنسية"}
                      </label>
                      <input
                        type="text"
                        value={cvForm.nationality}
                        onChange={(e) => setCvForm({ ...cvForm, nationality: e.target.value })}
                        className="w-full rounded-sm border border-[#DDD3BF] bg-[#FAF8F3] px-4 py-2.5 text-sm outline-none focus:border-[#0B4B34]"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-[#42504A] uppercase">
                      {lang === "en" ? "Upload CV / Resume (PDF, DOC)" : "إرفاق السيرة الذاتية (PDF, DOC)"}
                    </label>
                    <label className="flex cursor-pointer items-center justify-center gap-3 rounded-sm border border-dashed border-[#C8A15A] bg-[#FAF8F3] px-4 py-5 text-sm text-[#42504A] transition hover:bg-[#F2ECE0]">
                      <Upload className="h-5 w-5 text-[#B86842]" />
                      <span>
                        {cvForm.cvFileName ||
                          (lang === "en"
                            ? "Click to attach your CV file"
                            : "اضغط لإرفاق ملف السيرة الذاتية")}
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) setCvForm({ ...cvForm, cvFileName: file.name });
                        }}
                      />
                    </label>
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#052319] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#E2C890] uppercase transition hover:bg-[#0B4B34]"
                    >
                      <Upload className="h-4 w-4" />
                      {lang === "en" ? "Submit Candidate Application" : "إرسال طلب التوظيف"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </ClassicalReveal>
        </div>
      </section>

      {/* ============================================================
          REQUEST QUOTE & CONTACT
         ============================================================ */}
      <section id="quote" className="bg-emerald-grid bg-[#052319] py-24 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <ClassicalReveal>
                <span className="text-[11px] font-semibold tracking-[0.28em] text-[#E2C890] uppercase">
                  {UI_COPY.quoteSection.eyebrow[lang]}
                </span>
                <h2 className="mt-3 font-serif-display text-4xl font-semibold text-white sm:text-5xl">
                  {UI_COPY.quoteSection.title[lang]}
                </h2>
                <BrassDivider className="my-6 max-w-xs" />
                <p className="text-sm leading-relaxed text-[#D0DCD6]">
                  {UI_COPY.quoteSection.subtitle[lang]}
                </p>

                <div className="mt-10 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#C8A15A]/45 bg-[#082E21] text-[#E2C890]">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[10px] tracking-[0.2em] text-[#C8A15A] uppercase">
                        {lang === "en" ? "Head Office" : "المقر الرئيسي"}
                      </div>
                      <p className="mt-1 text-sm text-[#DCE6E1]">{COMPANY_INFO.address[lang]}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#C8A15A]/45 bg-[#082E21] text-[#E2C890]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[10px] tracking-[0.2em] text-[#C8A15A] uppercase">
                        {lang === "en" ? "Direct Lines" : "أرقام التواصل"}
                      </div>
                      <div className="mt-1 flex flex-col text-sm text-[#DCE6E1]">
                        {COMPANY_INFO.phones.map((p) => (
                          <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-[#E2C890]">
                            {p}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#C8A15A]/45 bg-[#082E21] text-[#E2C890]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[10px] tracking-[0.2em] text-[#C8A15A] uppercase">
                        {lang === "en" ? "Email Desk" : "البريد الإلكتروني"}
                      </div>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="mt-1 block text-sm text-[#DCE6E1] hover:text-[#E2C890]"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Embedded Doha Map */}
                <div className="mt-8 overflow-hidden rounded-sm border border-[#C8A15A]/35 shadow-lg">
                  <iframe
                    title="ECHOPOWERGY Doha Office Location"
                    src="https://maps.google.com/maps?q=Bin%20Dirham%20Plaza,%20B-Ring%20Road,%20Doha,%20Qatar&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    className="h-44 w-full grayscale-[25%] contrast-[1.05]"
                    loading="lazy"
                  />
                </div>
              </ClassicalReveal>
            </div>

            {/* Right Quote Form */}
            <div className="lg:col-span-7">
              <ClassicalReveal delay={0.12}>
                <div className="rounded-sm border border-[#C8A15A]/35 bg-[#FAF8F3] p-7 text-[#1A231F] shadow-2xl sm:p-10">
                  {quoteDone ? (
                    <div className="py-12 text-center">
                      <CheckCircle2 className="mx-auto h-12 w-12 text-[#0B4B34]" />
                      <h3 className="mt-4 font-serif-display text-3xl font-semibold text-[#052319]">
                        {lang === "en" ? "Quotation Ready to Send" : "طلب عرض السعر جاهز للإرسال"}
                      </h3>
                      <p className="mt-2 text-sm text-[#526059]">
                        {lang === "en"
                          ? `Your inquiry for ${quoteDone.company} is prepared. Forward it instantly via WhatsApp or Email.`
                          : `تم تجهيز طلب ${quoteDone.company}. أرسله الآن مباشرة عبر واتساب أو البريد الإلكتروني.`}
                      </p>
                      <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <a
                          href={quoteDone.waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-sm bg-[#0B4B34] px-5 py-2.5 text-xs font-semibold uppercase text-[#E2C890] hover:bg-[#052319]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          {lang === "en" ? "Send via WhatsApp" : "إرسال عبر واتساب"}
                        </a>
                        <a
                          href={quoteDone.mailUrl}
                          className="inline-flex items-center gap-2 rounded-sm bg-[#C8A15A] px-5 py-2.5 text-xs font-semibold uppercase text-[#052319] hover:bg-[#E2C890]"
                        >
                          <Mail className="h-4 w-4" />
                          {lang === "en" ? "Send via Email" : "إرسال عبر البريد"}
                        </a>
                        <button
                          onClick={() => setQuoteDone(null)}
                          className="rounded-sm border border-[#DDD3BF] px-5 py-2.5 text-xs font-semibold uppercase text-[#42504A]"
                        >
                          {lang === "en" ? "New Inquiry" : "طلب جديد"}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleQuoteSubmit} className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[10px] font-semibold tracking-[0.16em] text-[#42504A] uppercase">
                          {lang === "en" ? "Company Name *" : "اسم الشركة *"}
                        </label>
                        <input
                          required
                          type="text"
                          value={quoteForm.companyName}
                          onChange={(e) => setQuoteForm({ ...quoteForm, companyName: e.target.value })}
                          className="w-full rounded-sm border border-[#DDD3BF] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#0B4B34]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[10px] font-semibold tracking-[0.16em] text-[#42504A] uppercase">
                          {lang === "en" ? "Contact Person *" : "الشخص المسؤول *"}
                        </label>
                        <input
                          required
                          type="text"
                          value={quoteForm.contactName}
                          onChange={(e) => setQuoteForm({ ...quoteForm, contactName: e.target.value })}
                          className="w-full rounded-sm border border-[#DDD3BF] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#0B4B34]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[10px] font-semibold tracking-[0.16em] text-[#42504A] uppercase">
                          {lang === "en" ? "Business Email *" : "البريد الإلكتروني *"}
                        </label>
                        <input
                          required
                          type="email"
                          value={quoteForm.email}
                          onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                          className="w-full rounded-sm border border-[#DDD3BF] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#0B4B34]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[10px] font-semibold tracking-[0.16em] text-[#42504A] uppercase">
                          {lang === "en" ? "Phone / WhatsApp *" : "الهاتف / واتساب *"}
                        </label>
                        <input
                          required
                          type="tel"
                          value={quoteForm.phone}
                          onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                          className="w-full rounded-sm border border-[#DDD3BF] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#0B4B34]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[10px] font-semibold tracking-[0.16em] text-[#42504A] uppercase">
                          {lang === "en" ? "Service / Workforce Category" : "الفئة أو الخدمة"}
                        </label>
                        <select
                          value={quoteForm.category}
                          onChange={(e) => setQuoteForm({ ...quoteForm, category: e.target.value })}
                          className="w-full rounded-sm border border-[#DDD3BF] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#0B4B34]"
                        >
                          {MANPOWER_CATEGORIES.map((c) => (
                            <option key={c.id} value={c.title.en}>
                              {c.title[lang]}
                            </option>
                          ))}
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.title.en}>
                              {s.title[lang]}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="mb-1 block text-[10px] font-semibold tracking-[0.16em] text-[#42504A] uppercase">
                            {lang === "en" ? "Headcount" : "العدد المطلوب"}
                          </label>
                          <input
                            type="number"
                            min="1"
                            value={quoteForm.headcount}
                            onChange={(e) => setQuoteForm({ ...quoteForm, headcount: e.target.value })}
                            className="w-full rounded-sm border border-[#DDD3BF] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#0B4B34]"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[10px] font-semibold tracking-[0.16em] text-[#42504A] uppercase">
                            {lang === "en" ? "Location" : "الموقع"}
                          </label>
                          <input
                            type="text"
                            value={quoteForm.location}
                            onChange={(e) => setQuoteForm({ ...quoteForm, location: e.target.value })}
                            className="w-full rounded-sm border border-[#DDD3BF] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#0B4B34]"
                          />
                        </div>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-[10px] font-semibold tracking-[0.16em] text-[#42504A] uppercase">
                          {lang === "en" ? "Specific Trade / Scope Detail" : "التخصص أو تفاصيل العمل"}
                        </label>
                        <input
                          type="text"
                          placeholder={lang === "en" ? "e.g., 6G Welders, HVAC Technicians, Fit-out" : "مثال: لحام 6G، فني تكييف"}
                          value={quoteForm.roleDetail}
                          onChange={(e) => setQuoteForm({ ...quoteForm, roleDetail: e.target.value })}
                          className="w-full rounded-sm border border-[#DDD3BF] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#0B4B34]"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-[10px] font-semibold tracking-[0.16em] text-[#42504A] uppercase">
                          {lang === "en" ? "Project Brief / Timeline" : "نبذة عن المشروع"}
                        </label>
                        <textarea
                          rows={3}
                          value={quoteForm.message}
                          onChange={(e) => setQuoteForm({ ...quoteForm, message: e.target.value })}
                          className="w-full rounded-sm border border-[#DDD3BF] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#0B4B34]"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <button
                          type="submit"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#C8A15A] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#052319] uppercase transition hover:bg-[#E2C890]"
                        >
                          <Send className="h-4 w-4" />
                          {lang === "en" ? "Send Official Inquiry" : "إرسال طلب عرض السعر"}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </ClassicalReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CLASSICAL FOOTER
         ============================================================ */}
      <footer className="border-t border-[#C8A15A]/25 bg-[#041B13] py-12 text-[#C8D4CE]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 text-center sm:flex-row sm:px-8 sm:text-start">
          <div>
            <div className="font-serif-display text-xl font-bold tracking-[0.16em] text-white">
              ECHO<span className="text-[#E2C890]">POWERGY</span>
            </div>
            <p className="mt-1 text-xs text-[#9AB0A6]">
              © 2026 {COMPANY_INFO.fullName[lang]}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs">
            <a href={COMPANY_INFO.pdfPath} download className="hover:text-[#E2C890]">
              PDF Profile 2026
            </a>
            <a href={`tel:${COMPANY_INFO.phones[0].replace(/\s/g, "")}`} className="hover:text-[#E2C890]">
              {COMPANY_INFO.phones[0]}
            </a>
            <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-[#E2C890]">
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge */}
      <a
        href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
          "Hello ECHOPOWERGY, I would like to request a quotation for manpower/contracting services."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Concierge"
        className="animate-slow-float fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-[#E2C890]/60 bg-[#0B4B34] text-[#E2C890] shadow-2xl transition hover:scale-105 hover:bg-[#C8A15A] hover:text-[#052319]"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
