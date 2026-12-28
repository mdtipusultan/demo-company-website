"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Briefcase,
  Users,
  Search,
  CheckCircle2,
  Clock,
  FileText,
  Trash2,
  Mail,
  Phone,
} from "lucide-react";
import {
  loadQuotes,
  saveQuotes,
  loadCandidates,
  saveCandidates,
  type QuoteLead,
  type QuoteStatus,
  type CandidateApplication,
  type CandidateStatus,
} from "@/lib/store";

const QUOTE_STATUSES: QuoteStatus[] = ["New", "Contacted", "Quoted", "Closed"];
const CV_STATUSES: CandidateStatus[] = ["New", "Shortlisted", "Interviewed", "Hired"];

function statusStyle(status: string) {
  switch (status) {
    case "New":
      return "bg-[#B86842]/15 text-[#9C4E2B] border-[#B86842]/40";
    case "Contacted":
    case "Interviewed":
      return "bg-[#C8A15A]/20 text-[#7D5E23] border-[#C8A15A]/50";
    case "Quoted":
    case "Shortlisted":
      return "bg-[#0B4B34]/12 text-[#0B4B34] border-[#0B4B34]/35";
    case "Closed":
    case "Hired":
      return "bg-[#052319] text-[#E2C890] border-[#C8A15A]/50";
    default:
      return "bg-stone-100 text-stone-700 border-stone-300";
  }
}

export default function AdminPortalPage() {
  const [tab, setTab] = useState<"quotes" | "candidates">("quotes");
  const [quotes, setQuotes] = useState<QuoteLead[]>([]);
  const [candidates, setCandidates] = useState<CandidateApplication[]>([]);
  const [search, setSearch] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setQuotes(loadQuotes());
    setCandidates(loadCandidates());
    setReady(true);
  }, []);

  const updateQuoteStatus = (id: string, status: QuoteStatus) => {
    const next = quotes.map((q) => (q.id === id ? { ...q, status } : q));
    setQuotes(next);
    saveQuotes(next);
  };

  const deleteQuote = (id: string) => {
    const next = quotes.filter((q) => q.id !== id);
    setQuotes(next);
    saveQuotes(next);
  };

  const updateCvStatus = (id: string, status: CandidateStatus) => {
    const next = candidates.map((c) => (c.id === id ? { ...c, status } : c));
    setCandidates(next);
    saveCandidates(next);
  };

  const deleteCv = (id: string) => {
    const next = candidates.filter((c) => c.id !== id);
    setCandidates(next);
    saveCandidates(next);
  };

  const filteredQuotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return quotes;
    return quotes.filter(
      (item) =>
        item.companyName.toLowerCase().includes(q) ||
        item.contactName.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.roleDetail.toLowerCase().includes(q)
    );
  }, [quotes, search]);

  const filteredCandidates = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return candidates;
    return candidates.filter(
      (item) =>
        item.fullName.toLowerCase().includes(q) ||
        item.trade.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.nationality.toLowerCase().includes(q)
    );
  }, [candidates, search]);

  const kpis = [
    { label: "Total Quote Leads", value: quotes.length, icon: Briefcase },
    { label: "New Inquiries", value: quotes.filter((q) => q.status === "New").length, icon: Clock },
    { label: "CV Applications", value: candidates.length, icon: Users },
    {
      label: "Shortlisted / Hired",
      value: candidates.filter((c) => c.status === "Shortlisted" || c.status === "Hired").length,
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1A231F]">
      {/* Header */}
      <header className="border-b border-[#C8A15A]/30 bg-[#052319] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <div>
            <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] text-[#C8A15A] uppercase">
              <span>ECHOPOWERGY</span>
              <span>•</span>
              <span>EXECUTIVE ADMIN PORTAL (DEMO)</span>
            </div>
            <h1 className="mt-1 font-serif-display text-2xl font-semibold text-white sm:text-3xl">
              Leads & Recruitment Management
            </h1>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm border border-[#C8A15A]/50 px-4 py-2 text-xs font-medium tracking-[0.12em] text-[#E2C890] uppercase transition hover:bg-[#C8A15A] hover:text-[#052319]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Website
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        {/* KPI Row */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi, idx) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="rounded-sm border border-[#DDD3BF] bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#526059] uppercase">
                  {kpi.label}
                </span>
                <kpi.icon className="h-4 w-4 text-[#C8A15A]" />
              </div>
              <div className="mt-3 font-serif-display text-4xl font-semibold text-[#052319]">
                {ready ? kpi.value : "—"}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Notice */}
        <div className="mt-6 rounded-sm border border-[#C8A15A]/40 bg-[#F2ECE0] px-5 py-3 text-xs text-[#42504A]">
          <strong className="text-[#052319]">Interactive Demo Mode:</strong> Any quote request or CV application submitted on the main website is saved to your browser&apos;s local storage and appears here live.
        </div>

        {/* Controls */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-b border-[#DDD3BF] pb-4 sm:flex-row sm:items-center">
          <div className="flex gap-2">
            <button
              onClick={() => setTab("quotes")}
              className={`rounded-sm px-5 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition ${
                tab === "quotes"
                  ? "bg-[#052319] text-[#E2C890]"
                  : "border border-[#DDD3BF] bg-white text-[#42504A] hover:border-[#0B4B34]"
              }`}
            >
              Quote Requests ({quotes.length})
            </button>
            <button
              onClick={() => setTab("candidates")}
              className={`rounded-sm px-5 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition ${
                tab === "candidates"
                  ? "bg-[#052319] text-[#E2C890]"
                  : "border border-[#DDD3BF] bg-white text-[#42504A] hover:border-[#0B4B34]"
              }`}
            >
              Candidate CVs ({candidates.length})
            </button>
          </div>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526059]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search records..."
              className="w-full rounded-sm border border-[#DDD3BF] bg-white py-2 pl-9 pr-4 text-sm outline-none focus:border-[#0B4B34] sm:w-64"
            />
          </div>
        </div>

        {/* Tables */}
        {tab === "quotes" ? (
          <div className="mt-6 space-y-4">
            {filteredQuotes.map((q) => (
              <div
                key={q.id}
                className="rounded-sm border border-[#DDD3BF] bg-white p-6 shadow-sm transition hover:border-[#C8A15A]"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#0B4B34]">{q.id}</span>
                      <span className={`rounded-sm border px-2.5 py-0.5 text-[11px] font-semibold ${statusStyle(q.status)}`}>
                        {q.status}
                      </span>
                      <span className="text-xs text-[#526059]">{q.createdAt}</span>
                    </div>
                    <h3 className="mt-2 font-serif-display text-2xl font-semibold text-[#052319]">
                      {q.companyName}
                    </h3>
                    <p className="text-sm font-medium text-[#B86842]">
                      {q.category} {q.roleDetail ? `— ${q.roleDetail}` : ""} • Headcount: {q.headcount} • {q.location}
                    </p>
                    {q.message && <p className="mt-2 text-sm text-[#42504A]">{q.message}</p>}
                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#526059]">
                      <span className="font-medium text-[#1A231F]">{q.contactName}</span>
                      <span className="inline-flex items-center gap-1">
                        <Mail className="h-3.5 w-3.5" /> {q.email}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Phone className="h-3.5 w-3.5" /> {q.phone}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={q.status}
                      onChange={(e) => updateQuoteStatus(q.id, e.target.value as QuoteStatus)}
                      className="rounded-sm border border-[#DDD3BF] bg-[#FAF8F3] px-3 py-2 text-xs font-semibold outline-none focus:border-[#0B4B34]"
                    >
                      {QUOTE_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => deleteQuote(q.id)}
                      className="rounded-sm border border-[#DDD3BF] p-2 text-[#9C4E2B] hover:bg-[#B86842]/10"
                      aria-label="Delete quote"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {filteredQuotes.length === 0 && (
              <p className="py-12 text-center text-sm text-[#526059]">No quote leads match your search.</p>
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {filteredCandidates.map((c) => (
              <div
                key={c.id}
                className="rounded-sm border border-[#DDD3BF] bg-white p-6 shadow-sm transition hover:border-[#C8A15A]"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#0B4B34]">{c.id}</span>
                      <span className={`rounded-sm border px-2.5 py-0.5 text-[11px] font-semibold ${statusStyle(c.status)}`}>
                        {c.status}
                      </span>
                      <span className="text-xs text-[#526059]">{c.createdAt}</span>
                    </div>
                    <h3 className="mt-2 font-serif-display text-2xl font-semibold text-[#052319]">
                      {c.fullName}
                    </h3>
                    <p className="text-sm font-medium text-[#B86842]">
                      {c.trade} • {c.category} • {c.experienceYears || "0"} yrs exp. • {c.nationality}
                    </p>
                    {c.notes && <p className="mt-2 text-sm text-[#42504A]">{c.notes}</p>}
                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#526059]">
                      <span className="inline-flex items-center gap-1 text-[#0B4B34] font-medium">
                        <FileText className="h-3.5 w-3.5" /> {c.cvFileName}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Mail className="h-3.5 w-3.5" /> {c.email}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Phone className="h-3.5 w-3.5" /> {c.phone}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={c.status}
                      onChange={(e) => updateCvStatus(c.id, e.target.value as CandidateStatus)}
                      className="rounded-sm border border-[#DDD3BF] bg-[#FAF8F3] px-3 py-2 text-xs font-semibold outline-none focus:border-[#0B4B34]"
                    >
                      {CV_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => deleteCv(c.id)}
                      className="rounded-sm border border-[#DDD3BF] p-2 text-[#9C4E2B] hover:bg-[#B86842]/10"
                      aria-label="Delete application"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {filteredCandidates.length === 0 && (
              <p className="py-12 text-center text-sm text-[#526059]">No candidate applications match your search.</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
