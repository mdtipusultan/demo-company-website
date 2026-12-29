"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Users,
  Calendar,
  ChevronDown,
  Quote,
  ArrowUpRight,
} from "lucide-react";
import {
  UI_COPY,
  PROJECTS,
  LEADERSHIP_TEAM,
  TESTIMONIALS,
  FAQS,
  NEWS_ITEMS,
  type Lang,
} from "@/lib/content";
import TiltCard3D from "./TiltCard3D";
import { ClassicalReveal, BrassDivider, CLASSICAL_EASE } from "./ClassicalMotion";

interface Props {
  lang: Lang;
  onQuoteClick: (category: string, roleDetail?: string) => void;
}

export default function CompetitorEdgeSections({ lang, onQuoteClick }: Props) {
  const [projFilter, setProjFilter] = useState<string>("all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filters = [
    { id: "all", label: { en: "All Sectors", ar: "جميع القطاعات" } },
    { id: "industrial", label: { en: "Industrial & MEP", ar: "الصناعة والكهروميكانيك" } },
    { id: "interior", label: { en: "Interior Fit-Out", ar: "التشطيبات الداخلية" } },
    { id: "hospitality", label: { en: "Hospitality", ar: "الضيافة" } },
    { id: "commercial", label: { en: "Commercial Civil", ar: "الإنشاءات التجارية" } },
  ];

  const visibleProjects = useMemo(() => {
    if (projFilter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.category === projFilter);
  }, [projFilter]);

  return (
    <>
      {/* ============================================================
          SELECTED PROJECTS / PORTFOLIO
         ============================================================ */}
      <section id="projects" className="bg-classical-grid py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ClassicalReveal className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-semibold tracking-[0.28em] text-[#B86842] uppercase">
              {UI_COPY.projectsSection.eyebrow[lang]}
            </span>
            <h2 className="mt-3 font-serif-display text-4xl font-semibold text-[#052319] sm:text-5xl">
              {UI_COPY.projectsSection.title[lang]}
            </h2>
            <BrassDivider className="mx-auto my-6 max-w-xs" />
            <p className="text-sm leading-relaxed text-[#42504A] sm:text-base">
              {UI_COPY.projectsSection.subtitle[lang]}
            </p>
          </ClassicalReveal>

          {/* Filter Pills */}
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {filters.map((f) => {
              const active = projFilter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setProjFilter(f.id)}
                  className={`relative rounded-sm px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition ${
                    active ? "text-[#FAF8F3]" : "border border-[#DDD3BF] bg-white text-[#42504A] hover:border-[#0B4B34]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-sm bg-[#052319]"
                    />
                  )}
                  <span className="relative z-10">{f.label[lang]}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={projFilter}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: CLASSICAL_EASE }}
              className="mt-12 grid gap-6 md:grid-cols-2"
            >
              {visibleProjects.map((proj) => (
                <TiltCard3D key={proj.id} intensity={6} className="rounded-sm">
                  <div className="group flex h-full flex-col justify-between rounded-sm border border-[#DDD3BF] bg-white p-8 shadow-sm transition hover:border-[#C8A15A]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="rounded-sm bg-[#F2ECE0] px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#0B4B34] uppercase">
                          {proj.categoryLabel[lang]}
                        </span>
                        <span className="font-serif-display text-2xl italic text-[#C8A15A]">
                          {proj.numeral}
                        </span>
                      </div>
                      <h3 className="mt-5 font-serif-display text-2xl font-semibold text-[#052319] sm:text-3xl">
                        {proj.title[lang]}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#42504A]">
                        {proj.scope[lang]}
                      </p>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFEAE0] pt-4 text-xs text-[#526059]">
                      <div className="flex flex-wrap items-center gap-4">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#B86842]" /> {proj.location[lang]}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-[#0B4B34]" /> {proj.workforce}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-[#C8A15A]" /> {proj.year}
                        </span>
                      </div>
                      <button
                        onClick={() => onQuoteClick(proj.categoryLabel.en, proj.title.en)}
                        className="inline-flex items-center gap-1 font-semibold text-[#0B4B34] hover:text-[#B86842]"
                      >
                        {lang === "en" ? "Similar Scope" : "طلب مماثل"}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </TiltCard3D>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ============================================================
          EXECUTIVE LEADERSHIP TEAM
         ============================================================ */}
      <section id="team" className="bg-emerald-grid bg-[#052319] py-24 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ClassicalReveal className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-semibold tracking-[0.28em] text-[#E2C890] uppercase">
              {UI_COPY.teamSection.eyebrow[lang]}
            </span>
            <h2 className="mt-3 font-serif-display text-4xl font-semibold text-white sm:text-5xl">
              {UI_COPY.teamSection.title[lang]}
            </h2>
            <BrassDivider className="mx-auto my-6 max-w-xs" />
            <p className="text-sm leading-relaxed text-[#D0DCD6] sm:text-base">
              {UI_COPY.teamSection.subtitle[lang]}
            </p>
          </ClassicalReveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {LEADERSHIP_TEAM.map((leader, idx) => (
              <ClassicalReveal key={leader.monogram} delay={idx * 0.08}>
                <TiltCard3D intensity={6} className="h-full rounded-sm">
                  <div className="flex h-full flex-col items-center rounded-sm border border-[#C8A15A]/30 bg-[#082E21]/90 p-8 text-center transition hover:border-[#E2C890]">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#C8A15A] bg-[#052319] font-serif-display text-2xl font-semibold tracking-wider text-[#F0CE84] shadow-lg">
                      {leader.monogram}
                    </div>
                    <h3 className="mt-5 font-serif-display text-2xl font-semibold text-white">
                      {leader.name[lang]}
                    </h3>
                    <p className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-[#E2C890] uppercase">
                      {leader.role[lang]}
                    </p>
                    <BrassDivider className="my-4 w-24" />
                    <p className="text-xs leading-relaxed text-[#C9D6D0]">
                      {leader.bio[lang]}
                    </p>
                  </div>
                </TiltCard3D>
              </ClassicalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          TESTIMONIALS
         ============================================================ */}
      <section className="bg-[#F2ECE0] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ClassicalReveal className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-semibold tracking-[0.28em] text-[#B86842] uppercase">
              {UI_COPY.testimonialsSection.eyebrow[lang]}
            </span>
            <h2 className="mt-3 font-serif-display text-4xl font-semibold text-[#052319] sm:text-5xl">
              {UI_COPY.testimonialsSection.title[lang]}
            </h2>
            <BrassDivider className="mx-auto my-6 max-w-xs" />
          </ClassicalReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, idx) => (
              <ClassicalReveal key={idx} delay={idx * 0.08}>
                <TiltCard3D intensity={5} className="h-full rounded-sm">
                  <div className="flex h-full flex-col justify-between rounded-sm border border-[#DDD3BF] bg-[#FAF8F3] p-8 shadow-sm">
                    <div>
                      <Quote className="h-7 w-7 text-[#C8A15A]/80" />
                      <p className="mt-4 font-serif-display text-lg italic leading-relaxed text-[#1A231F]">
                        “{t.quote[lang]}”
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[#E5DEC9] pt-4">
                      <div className="text-sm font-semibold text-[#052319]">
                        {t.author[lang]}
                      </div>
                      <div className="text-xs text-[#B86842]">
                        {t.role[lang]} • {t.company}
                      </div>
                    </div>
                  </div>
                </TiltCard3D>
              </ClassicalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          FAQ ACCORDION (COMMON INQUIRIES)
         ============================================================ */}
      <section id="faq" className="bg-classical-grid py-24 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <ClassicalReveal className="text-center">
            <span className="text-[11px] font-semibold tracking-[0.28em] text-[#B86842] uppercase">
              {UI_COPY.faqSection.eyebrow[lang]}
            </span>
            <h2 className="mt-3 font-serif-display text-4xl font-semibold text-[#052319] sm:text-5xl">
              {UI_COPY.faqSection.title[lang]}
            </h2>
            <BrassDivider className="mx-auto my-6 max-w-xs" />
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#42504A] sm:text-base">
              {UI_COPY.faqSection.subtitle[lang]}
            </p>
          </ClassicalReveal>

          <div className="mt-12 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`overflow-hidden rounded-sm border transition-colors ${
                    isOpen ? "border-[#C8A15A] bg-white shadow-md" : "border-[#DDD3BF] bg-white/85"
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start"
                  >
                    <span className="font-serif-display text-lg font-semibold text-[#052319] sm:text-xl">
                      {item.q[lang]}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#C8A15A] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: CLASSICAL_EASE }}
                      >
                        <div className="border-t border-[#EFEAE0] px-6 pb-5 pt-4 text-sm leading-relaxed text-[#42504A]">
                          {item.a[lang]}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          NEWS & BRIEFINGS
         ============================================================ */}
      <section className="bg-[#FAF8F3] border-t border-[#E5DEC9] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ClassicalReveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.28em] text-[#B86842] uppercase">
                {UI_COPY.newsSection.eyebrow[lang]}
              </span>
              <h2 className="mt-2 font-serif-display text-4xl font-semibold text-[#052319]">
                {UI_COPY.newsSection.title[lang]}
              </h2>
            </div>
            <BrassDivider className="hidden w-48 md:block" />
          </ClassicalReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {NEWS_ITEMS.map((news, idx) => (
              <ClassicalReveal key={idx} delay={idx * 0.07}>
                <TiltCard3D intensity={5} className="h-full rounded-sm">
                  <article className="flex h-full flex-col justify-between rounded-sm border border-[#DDD3BF] bg-white p-7 shadow-sm">
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.18em] uppercase">
                        <span className="text-[#B86842]">{news.tag[lang]}</span>
                        <span className="text-[#526059]">{news.date[lang]}</span>
                      </div>
                      <h3 className="mt-4 font-serif-display text-xl font-semibold leading-snug text-[#052319]">
                        {news.title[lang]}
                      </h3>
                      <p className="mt-3 text-xs leading-relaxed text-[#42504A]">
                        {news.excerpt[lang]}
                      </p>
                    </div>
                  </article>
                </TiltCard3D>
              </ClassicalReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
