"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  Lock,
  PlayCircle,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import { fetchAllCurriculumData, type LocalStore } from "@/lib/data-service";
import { formatCurrency } from "@/lib/utils";

const CLASS_CARDS = [
  {
    id: "class-8",
    title: "Class 8",
    badge: "Foundation",
    accent: "from-sky-500 to-indigo-600",
    softBg: "bg-sky-50 text-sky-700 border-sky-200",
    tagline: "Build rock-solid New NCERT basics & Olympiad thinking early.",
    highlights: ["Maths, Science & English", "5+ Mocks per Chapter", "SOF IMO / NSO / IEO Prep"],
  },
  {
    id: "class-9",
    title: "Class 9",
    badge: "Concept Core",
    accent: "from-indigo-600 to-violet-600",
    softBg: "bg-indigo-50 text-indigo-700 border-indigo-200",
    tagline: "Deep conceptual clarity bridging school exams and competitive math.",
    highlights: ["Formula & Derivation Notes", "HD Video Lectures", "IOQM & SilverZone Ready"],
  },
  {
    id: "class-10",
    title: "Class 10",
    badge: "Board + HOTS",
    accent: "from-emerald-600 to-teal-600",
    softBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
    tagline: "Score 95+ in CBSE Boards while mastering competency & PYQ drills.",
    highlights: ["Step-Marking Proof Guides", "Board-Style Case Studies", "AI Written-Answer Feedback"],
  },
];

const FEATURES = [
  {
    icon: BookOpen,
    title: "New NCERT Chapter Notes",
    desc: "Crisp Markdown summaries, formula tables, solved examples & downloadable PDF sheets.",
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    icon: PlayCircle,
    title: "HD Video Lectures",
    desc: "Curated YouTube/Vimeo explainers and direct admin-uploaded lectures right inside each chapter.",
    color: "bg-sky-50 text-sky-600",
  },
  {
    icon: ClipboardCheck,
    title: "Min. 5 Mock Tests / Series",
    desc: "Every chapter series includes at least 5 timed mock tests mixing MCQs, Short & Long answers.",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: Lock,
    title: "Free & Paid Test Support",
    desc: "Start immediately with free mocks and unlock premium HOTS or PYQ sets seamlessly.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: Sparkles,
    title: "Instant AI Answer Chat",
    desc: "Click 'Explain / Answer with AI' on any question for step-by-step solutions and follow-up doubts.",
    color: "bg-violet-50 text-violet-600",
  },
  {
    icon: Trophy,
    title: "5-Year Olympiad PYQs",
    desc: "Interactive timed papers from 2021–2025 for SOF IMO, NSO, IEO, SilverZone & IOQM/PRMO.",
    color: "bg-rose-50 text-rose-600",
  },
];

export default function HomePage() {
  const [data, setData] = useState<LocalStore | null>(null);

  useEffect(() => {
    fetchAllCurriculumData().then(setData);
  }, []);

  const totalChapters = data?.chapters.length ?? 17;
  const totalTests = data?.tests.length ?? 26;
  const featuredTests = (data?.tests ?? []).slice(0, 4);

  return (
    <div className="space-y-16 sm:space-y-20 pb-8">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/80 via-white to-slate-50 border-b border-slate-200/70">
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(#c7d2fe 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-indigo-200 text-indigo-700 text-xs sm:text-sm font-semibold shadow-sm">
              <Sparkles className="h-4 w-4 text-amber-500" />
              Aligned with New NCERT Curriculum & 2021–2025 Olympiads
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Master{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">
                New NCERT & Olympiads
              </span>{" "}
              for Classes 8, 9 & 10
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Smart chapter notes, HD video lectures, minimum 5 mock tests per series,
              5-year Olympiad PYQs, and instant AI step-by-step answers — all in one
              distraction-free platform built for Indian students.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href="/class/class-10"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5"
              >
                Start Learning Free
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/board-pyq"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base shadow-md shadow-emerald-200 transition-colors"
              >
                <ClipboardCheck className="h-4 w-4" />
                Class 10 Board PYQs
              </Link>
              <Link
                href="/olympiads"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-amber-50 border border-slate-200 hover:border-amber-300 text-slate-800 font-bold text-sm sm:text-base transition-colors"
              >
                <Trophy className="h-4 w-4 text-amber-500" />
                Olympiad PYQs
              </Link>
            </div>

            {/* Trust Stats */}
            <div className="pt-8 grid grid-cols-3 gap-4 max-w-lg mx-auto">
              <div className="rounded-2xl bg-white/80 backdrop-blur border border-slate-200/80 py-3 px-2">
                <p className="text-xl sm:text-2xl font-extrabold text-slate-900">{totalChapters}+</p>
                <p className="text-[11px] sm:text-xs font-medium text-slate-500">NCERT Chapters</p>
              </div>
              <div className="rounded-2xl bg-white/80 backdrop-blur border border-slate-200/80 py-3 px-2">
                <p className="text-xl sm:text-2xl font-extrabold text-indigo-600">{totalTests}+</p>
                <p className="text-[11px] sm:text-xs font-medium text-slate-500">Mocks & PYQs</p>
              </div>
              <div className="rounded-2xl bg-white/80 backdrop-blur border border-slate-200/80 py-3 px-2">
                <p className="text-xl sm:text-2xl font-extrabold text-emerald-600">24×7</p>
                <p className="text-[11px] sm:text-xs font-medium text-slate-500">AI Doubt Tutor</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE CLASS CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
              Choose Your Class
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              New NCERT Syllabus Explorer
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            Sequential chapters with Notes, Video Lectures & 5+ Mock Tests
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLASS_CARDS.map((card) => {
            const subjectIds = (data?.subjects ?? [])
              .filter((s) => s.class_id === card.id)
              .map((s) => s.id);
            const chCount = (data?.chapters ?? []).filter((c) =>
              subjectIds.includes(c.subject_id)
            ).length;
            const testCount = (data?.tests ?? []).filter(
              (t) => t.class_id === card.id
            ).length;

            return (
              <Link
                key={card.id}
                href={`/class/${card.id}`}
                className="group relative flex flex-col rounded-3xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-5">
                  <div
                    className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${card.accent} text-white flex items-center justify-center font-display text-2xl font-extrabold shadow-md`}
                  >
                    {card.title.replace("Class ", "")}
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold border ${card.softBg}`}
                  >
                    {card.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-slate-900 group-hover:text-indigo-700 transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{card.tagline}</p>

                <ul className="mt-5 space-y-2 text-sm text-slate-700 flex-1">
                  {card.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>
                    {chCount || 5} Chapters • {testCount || 6} Tests
                  </span>
                  <span className="inline-flex items-center gap-1 text-indigo-600 font-bold group-hover:translate-x-1 transition-transform">
                    Open Class <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* OLYMPIAD HIGHLIGHT BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 text-white p-8 sm:p-12 shadow-xl">
          <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl pointer-events-none" />
          <div className="absolute -left-12 -bottom-12 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/30 text-amber-200 text-xs font-bold">
                <Award className="h-4 w-4" />
                Indian & International Olympiads • 2021–2025
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                5-Year PYQ Test Series for India&apos;s & World&apos;s Top Olympiads
              </h2>
              <p className="text-indigo-100/90 text-sm sm:text-base max-w-2xl leading-relaxed">
                Practice past papers from <strong>SOF IMO, NSO, IEO, SilverZone, IOQM</strong>{" "}
                plus global contests like <strong>AMC 8/10, IMO Global, SASMO, Kangaroo Math, IJSO</strong>{" "}
                & <strong>IPhO/IChO Jr</strong> — with instant AI step-by-step solutions.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "SOF IMO",
                  "SOF NSO",
                  "IOQM",
                  "AMC 8/10",
                  "IMO Global",
                  "SASMO",
                  "Kangaroo Math",
                  "IJSO",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg bg-white/10 border border-white/15 text-xs font-semibold text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-3">
                <Link
                  href="/olympiads?scope=indian"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm transition-colors"
                >
                  Indian Olympiads
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/olympiads?scope=international"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white font-extrabold text-sm transition-colors"
                >
                  International Olympiads
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {[
                { year: "2025", label: "Latest Set", status: "Free" },
                { year: "2024", label: "Full PYQ", status: "Free" },
                { year: "2023", label: "Solved + AI", status: "Pro" },
                { year: "2021–22", label: "Archive Pack", status: "Pro" },
              ].map((item) => (
                <div
                  key={item.year}
                  className="rounded-2xl bg-white/10 backdrop-blur border border-white/15 p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-extrabold text-white">{item.year}</span>
                    <span
                      className={
                        item.status === "Free"
                          ? "px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-400/20 text-emerald-200"
                          : "px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400/25 text-amber-200"
                      }
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs text-indigo-100/80">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE HIGHLIGHTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
            Everything Students Need
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Designed for Real Scores, Not Distractions
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="rounded-2xl bg-white border border-slate-200 p-6 hover:border-indigo-200 hover:shadow-md transition-all"
              >
                <div
                  className={`h-11 w-11 rounded-xl ${feat.color} flex items-center justify-center mb-4`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{feat.title}</h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FEATURED MOCK TESTS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-1">
              Jump Straight In
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Try a Live Chapter Mock Test
            </h2>
          </div>
          <Link
            href="/chapter/ch-10-math-1"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-700"
          >
            View all 5 mock tests <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {featuredTests.map((t) => (
            <Link
              key={t.id}
              href={`/test/${t.id}`}
              className="group flex items-center justify-between gap-4 rounded-2xl bg-white border border-slate-200 p-5 hover:border-indigo-300 hover:shadow-md transition-all"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="h-11 w-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={
                        t.is_paid
                          ? "px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800"
                          : "px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800"
                      }
                    >
                      {t.is_paid ? `Paid • ${formatCurrency(t.price)}` : "Free"}
                    </span>
                    <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {t.duration_minutes} mins
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-bold text-slate-900 truncate group-hover:text-indigo-700">
                    {t.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {t.total_marks} Marks • MCQ + Short + Long • AI Solutions
                  </p>
                </div>
              </div>
              <Zap className="h-5 w-5 text-slate-300 group-hover:text-indigo-600 shrink-0 transition-colors" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
